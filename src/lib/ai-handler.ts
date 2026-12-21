import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Multi-key Groq: GROQ_API_KEY, GROQ_API_KEY_2, ... atau GROQ_API_KEYS="a,b,c"
const KEYS = (): string[] =>
  [
    process.env.GROQ_API_KEY,
    process.env.GROQ_API_KEY_2,
    process.env.GROQ_API_KEY_3,
    ...(process.env.GROQ_API_KEYS || "").split(","),
  ]
    .map((k) => (k || "").trim())
    .filter((k, i, a) => k && a.indexOf(k) === i);

const KEY = () => KEYS()[0] || "";
const cool = new Map<string, number>(); // key → boleh dipakai lagi setelah (ms)
const SWITCH = [401, 403, 429, 498, 503];

const SYS =
  "Kamu adalah ahli gizi Indonesia. Jawab dalam bahasa Indonesia yang hangat dan ringkas. Kenali makanan lokal (nasi, tempe, plecing kangkung, ayam taliwang, soto, singang, sepat, dan sejenisnya). Beri angka perkiraan, akui ketidakpastian, dan sarankan ke dokter untuk kondisi medis.";

const TEXT_MODEL = () => process.env.GROQ_MODEL || "qwen/qwen3.8-27b";
const VISION_MODEL = () => process.env.GROQ_VISION_MODEL || "qwen/qwen3.8-27b";

const SCHEMA =
  '{"menu":"nama hidangan singkat","deskripsi":"1 kalimat","makanan":[{"nama":"","porsi":"","kalori":0,"protein_g":0,"karbo_g":0,"lemak_g":0}],"total_kalori":0,"skor":1-10,"catatan":"","saran":""}';

type AiContent = string | Array<{ type: string; text?: string; image_url?: { url: string } }>;

async function ai(
  content: AiContent,
  json: boolean,
  model: string,
  ctx = "",
  max = 600
): Promise<string> {
  const body = JSON.stringify({
    model,
    messages: [
      { role: "system", content: SYS + (ctx ? " " + ctx : "") },
      { role: "user", content },
    ],
    temperature: 0.4,
    max_completion_tokens: max,
    ...(model.startsWith("qwen/") ? { reasoning_effort: "none" } : {}),
    ...(json ? { response_format: { type: "json_object" } } : {}),
  });

  const now = Date.now();
  const all = KEYS();
  const ready = all.filter((k) => (cool.get(k) || 0) <= now);
  const wait = all.filter((k) => !ready.includes(k)).sort((a, b) => (cool.get(a)! - cool.get(b)!));

  let last: { status: number; msg: string } | null = null;

  for (const k of [...ready, ...wait]) {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${k}`,
      },
      body,
    });

    if (r.ok) {
      cool.delete(k);
      const d = await r.json();
      const t = (d.choices?.[0]?.message?.content || "")
        .replace(/<think>[\s\S]*?<\/think>/g, "")
        .trim();
      if (!t) throw new Error("AI tidak memberi jawaban. Coba lagi.");
      return t;
    }

    const e = await r.json().catch(() => null);
    last = { status: r.status, msg: e?.error?.message || "tidak diketahui" };
    console.error(`Groq error (key ...${k.slice(-4)})`, r.status, last.msg);

    if (!SWITCH.includes(r.status)) break;

    const ra = Number(r.headers.get("retry-after"));
    cool.set(k, Date.now() + Math.min(3600e3, Math.max(30e3, (ra || 60) * 1000)));
  }

  throw new Error(`Layanan AI error ${last?.status || 500}: ${last?.msg || "tidak diketahui"}`);
}

const parse = (t: string) =>
  JSON.parse(t.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim());

function getDb(): SupabaseClient | null {
  const U = process.env.SUPABASE_URL;
  const K = process.env.SUPABASE_SERVICE_KEY;
  if (!U || !K) return null;
  return createClient(U, K, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function saveMeal(
  db: SupabaseClient,
  device: string,
  j: { total_kalori?: number; skor?: number; makanan?: { nama?: string }[] }
) {
  if (!j.makanan?.length) return;
  const { error } = await db.from("meals").insert({
    device_id: device || "anon",
    kalori: j.total_kalori ?? null,
    skor: j.skor ?? null,
    ringkasan: j.makanan.map((m) => m.nama || "").filter(Boolean).join(", "),
  });
  if (error) console.error("Supabase insert meals:", error.message);
}

type ResLike = {
  status: (c: number) => ResLike;
  json: (d: unknown) => ResLike;
  setHeader: () => ResLike;
};

export default async function handler(req: { method?: string; body?: unknown; headers?: Record<string, string> }, res: ResLike) {
  if (req.method !== "POST") return res.status(405).json({ error: "Gunakan method POST" });

  try {
    const b =
      typeof req.body === "string"
        ? JSON.parse(req.body || "{}")
        : (req.body as Record<string, any>) || {};
    const db = getDb();
    const ctx = b.ctx || "";
    const device = String(b.device || "anon");

    if (b.mode === "history") {
      if (!db) return res.status(200).json({ rows: [], supabase: false });
      const { data, error } = await db
        .from("meals")
        .select("*")
        .eq("device_id", device)
        .order("created_at", { ascending: false })
        .limit(14);
      if (error) {
        console.error("Supabase history:", error.message);
        return res.status(200).json({ rows: [], supabase: true, error: error.message });
      }
      return res.status(200).json({ rows: data ?? [], supabase: true });
    }

    if (b.mode === "status") {
      return res.status(200).json({
        keys: KEYS().length,
        supabase: !!db,
      });
    }

    if (!KEY()) {
      return res.status(500).json({
        error: "GROQ_API_KEY belum diisi di .env.local / Environment Variables Vercel",
      });
    }

    if (b.mode === "photo") {
      const j = parse(
        await ai(
          [
            {
              type: "text",
              text: `Analisis makanan di foto. Balas JSON: ${SCHEMA}. Jika bukan makanan, makanan=[] dan jelaskan di catatan.`,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${b.mime || "image/jpeg"};base64,${b.image}`,
              },
            },
          ],
          true,
          VISION_MODEL(),
          ctx
        )
      );
      if (db) await saveMeal(db, device, j);
      return res.status(200).json(j);
    }

    if (b.mode === "food") {
      const j = parse(
        await ai(
          `Perkirakan gizi dari deskripsi makanan ini: "${String(b.text).slice(0, 300)}". Jika porsi tidak disebut, asumsikan 1 porsi standar. Balas JSON: ${SCHEMA}`,
          true,
          TEXT_MODEL(),
          ctx
        )
      );
      if (db) await saveMeal(db, device, j);
      return res.status(200).json(j);
    }

    if (b.mode === "plan") {
      return res.status(200).json(
        parse(
          await ai(
            `Buat rencana makan SEHARI penuh (pagi, siang, malam, camilan). Budget Rp${b.budget}/hari untuk ${b.people} orang. Tujuan: ${b.goal}. Pakai bahan murah dan mudah di pasar Indonesia. Balas JSON: {"hari":[{"hari":"Hari ini","menu":[{"waktu":"Pagi","menu":"","biaya":0}],"total":0}],"tips":""}. Ringkas: nama menu maksimal 4 kata, tips maksimal 2 kalimat.`,
            true,
            TEXT_MODEL(),
            ctx,
            450
          )
        )
      );
    }

    if (b.mode === "chat") {
      const h = (b.history || [])
        .slice(-4)
        .map(
          (m: { r?: string; t?: string }) =>
            `${m.r === "u" ? "Pengguna" : "Ahli gizi"}: ${String(m.t).slice(0, 300)}`
        )
        .join("\n");
      return res.status(200).json({
        reply: await ai(
          `Jawab maksimal 4 kalimat pendek.\n${h}\nPengguna: ${String(b.text).slice(0, 300)}\nAhli gizi:`,
          false,
          TEXT_MODEL(),
          ctx,
          300
        ),
      });
    }

    return res.status(400).json({ error: "mode tidak dikenal" });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Gagal";
    console.error(e);
    return res.status(500).json({ error: msg });
  }
}
