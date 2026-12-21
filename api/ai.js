import { createClient } from "@supabase/supabase-js";

const SYS = "Kamu ahli gizi Indonesia. Jawab dalam bahasa Indonesia yang hangat dan ringkas. Kenali makanan lokal (nasi, tempe, plecing kangkung, ayam taliwang, soto). Beri angka perkiraan, akui ketidakpastian, dan sarankan ke dokter untuk kondisi medis.";

async function ai(parts, json) {
  const KEY = process.env.GEMINI_API_KEY;
  const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYS }] },
      contents: [{ role: "user", parts }],
      generationConfig: json ? { responseMimeType: "application/json" } : {},
    }),
  });
  if (!r.ok) {
    const e = await r.json().catch(() => null);
    console.error("Gemini error", r.status, e);
    throw new Error(`Layanan AI error ${r.status}: ${e?.error?.message || "tidak diketahui"}`);
  }
  const d = await r.json();
  const t = (d.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
  if (!t) throw new Error("AI tidak memberi jawaban (mungkin diblokir filter). Coba lagi.");
  return t;
}

const parse = (t) => JSON.parse(t.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim());

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Gunakan method POST" });
  try {
    const b = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const U = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const K = process.env.SUPABASE_SERVICE_KEY;
    const db = U && K ? createClient(U, K) : null;

    if (b.mode === "history") {
      if (!db) return res.status(200).json({ rows: [] });
      const { data } = await db.from("meals").select("*").eq("device_id", b.device).order("created_at", { ascending: false }).limit(14);
      return res.status(200).json({ rows: data ?? [] });
    }

    if (!process.env.GEMINI_API_KEY) return res.status(500).json({ error: "GEMINI_API_KEY belum diisi di .env.local / env Vercel" });

    if (b.mode === "photo") {
      const t = await ai([
        { text: 'Analisis makanan di foto. Balas JSON: {"makanan":[{"nama":"","porsi":"","kalori":0,"protein_g":0,"karbo_g":0,"lemak_g":0}],"total_kalori":0,"skor":1-10,"catatan":"","saran":""}. Jika bukan makanan, makanan=[] dan jelaskan di catatan.' },
        { inline_data: { mime_type: b.mime || "image/jpeg", data: b.image } },
      ], true);
      const j = parse(t);
      if (db && j.makanan?.length) {
        const { error } = await db.from("meals").insert({ device_id: b.device, kalori: j.total_kalori, skor: j.skor, ringkasan: j.makanan.map((m) => m.nama).join(", ") });
        if (error) console.error("Supabase insert", error);
      }
      return res.status(200).json(j);
    }

    if (b.mode === "plan") {
      const t = await ai([{ text: `Buat rencana makan 7 hari. Budget Rp${b.budget}/hari untuk ${b.people} orang. Tujuan: ${b.goal}. Pakai bahan murah dan mudah di pasar Indonesia. Balas JSON: {"hari":[{"hari":"Senin","menu":[{"waktu":"Pagi","menu":"","biaya":0}],"total":0}],"tips":""}` }], true);
      return res.status(200).json(parse(t));
    }

    if (b.mode === "chat") {
      const h = (b.history || []).map((m) => `${m.r === "u" ? "Pengguna" : "Ahli gizi"}: ${m.t}`).join("\n");
      const reply = await ai([{ text: `${h}\nPengguna: ${b.text}\nAhli gizi:` }], false);
      return res.status(200).json({ reply });
    }

    return res.status(400).json({ error: "mode tidak dikenal" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message || "Gagal" });
  }
}
