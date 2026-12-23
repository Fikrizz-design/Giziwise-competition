import { sb } from "@/lib/supabase";

export const runtime = "nodejs";
export const maxDuration = 30;
// key dipakai berurutan, pindah otomatis saat limit
const KEYS=():string[]=>[process.env.GROQ_API_KEY,process.env.GROQ_API_KEY_2,process.env.GROQ_API_KEY_3,...(process.env.GROQ_API_KEYS||"").split(",")].map(k=>(k||"").trim()).filter((k,i,a)=>k&&a.indexOf(k)===i);
const KEY=()=>KEYS()[0]||"";
const J=(d:any,status=200)=>Response.json(d,{status});
const cool = new Map<string, number>();
const SWITCH=[401,403,429,498,503];
const SYS="Kamu adalah ahli gizi Indonesia. Jawab dalam bahasa Indonesia yang hangat dan ringkas. contoh makanan lokal khas ntb Kenali makanan lokal (nasi, tempe, ayam taliwang, soto, sepat). Aturan nama: ikan berkuah kuning disebut \'Singang\' atau \'Ikan kuah kuning\', jangan \'Singang kangkung\'. Kangkung rebus dengan sambal kacang disebut \'Plecing kangkung\'. Beri angka perkiraan, akui ketidakpastian, dan sarankan ke dokter untuk kondisi medis.";
const TEXT_MODEL=()=>process.env.GROQ_MODEL||"qwen/qwen3.8-27b",VISION_MODEL=()=>process.env.GROQ_VISION_MODEL||"qwen/qwen3.8-27b";
const SCHEMA='{"menu":"nama hidangan singkat","deskripsi":"1 kalimat","makanan":[{"nama":"","porsi":"","kalori":0,"protein_g":0,"karbo_g":0,"lemak_g":0}],"total_kalori":0,"skor":1-10,"catatan":"","saran":""}';
async function ai(content: any, json: boolean, model: string, ctx = "", max = 600): Promise<string> {
  const body=JSON.stringify({model,messages:[{role:"system",content:SYS+(ctx?" "+ctx:"")},{role:"user",content}],temperature:0.4,max_completion_tokens:max,...(model.startsWith("qwen/")?{reasoning_effort:"none"}:{}),...(json?{response_format:{type:"json_object"}}:{})});
  const now=Date.now(),all=KEYS(),ready=all.filter(k=>(cool.get(k)||0)<=now),wait=all.filter(k=>!ready.includes(k)).sort((a,b)=>(cool.get(a) as number)-(cool.get(b) as number));
  let last: any = null;
  for(const k of [...ready,...wait]){
    const r=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${k}`},body});
    if(r.ok){cool.delete(k);const d=await r.json();const t=(d.choices?.[0]?.message?.content||"").replace(/<think>[\s\S]*?<\/think>/g,"").trim();
      if(!t)throw new Error("AI tidak memberi jawaban. Coba lagi.");return t}
    const e=await r.json().catch(()=>null);last={status:r.status,msg:e?.error?.message||"tidak diketahui"};
    console.error(`Groq error (key ...${k.slice(-4)})`,r.status,last.msg);
    if(!SWITCH.includes(r.status))break;
    const ra=+r.headers.get("retry-after");cool.set(k,Date.now()+Math.min(3600e3,Math.max(30e3,(ra||60)*1000)));
  }
  throw new Error(`Layanan AI error ${last?.status||500}: ${last?.msg||"tidak diketahui"}`);
}
const parse=(t:string)=>JSON.parse(t.replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"").trim());

export async function POST(req: Request) {
  try {
    const b: any = await req.json().catch(() => ({}));
    const ctx = b.ctx || "";
    if (!KEY()) return J({ error: "GROQ_API_KEY belum diisi di env server" }, 500);
    if (b.mode === "photo") {
      const j = parse(await ai([{ type: "text", text: `Analisis makanan di foto. Balas JSON: ${SCHEMA}. Jika bukan makanan, makanan=[] dan jelaskan di catatan.` }, { type: "image_url", image_url: { url: `data:${b.mime || "image/jpeg"};base64,${b.image}` } }], true, VISION_MODEL(), ctx));
      if (j.makanan?.length && /^[a-z0-9-]{8,40}$/i.test(b.device || "")) { const { error } = await sb().rpc("add_meal", { p_device: b.device, p_kalori: Math.round(+j.total_kalori || 0), p_skor: Math.round(+j.skor || 0), p_ringkasan: j.makanan.map((m: any) => m.nama).join(", ").slice(0, 300) }); if (error) console.error("Supabase meal", error) }
      return J(j);
    }
    if (b.mode === "food") return J(parse(await ai(`Perkirakan gizi dari deskripsi makanan ini: "${String(b.text).slice(0, 300)}". Jika porsi tidak disebut, asumsikan 1 porsi standar. Balas JSON: ${SCHEMA}`, true, TEXT_MODEL(), ctx)));
    if (b.mode === "plan") {
      const bud = Math.max(5000, +b.budget || 30000), ask = (extra = "") => ai(`Buat rencana makan SEHARI penuh (pagi, siang, malam, camilan). Budget TOTAL Rp${bud}/hari untuk ${b.people} orang, jadi jumlah biaya semua menu TIDAK BOLEH melebihi Rp${bud}. Tujuan: ${String(b.goal).slice(0, 100)}. Pakai bahan murah dan mudah di pasar Indonesia. ${extra}Balas JSON: {"hari":[{"hari":"Hari ini","menu":[{"waktu":"Pagi","menu":"","biaya":0}],"total":0}],"tips":""}. Ringkas: nama menu maksimal 4 kata, tips maksimal 2 kalimat.`, true, TEXT_MODEL(), ctx, 450);
      const sum = (p: any) => (p.hari?.[0]?.menu || []).reduce((s: number, m: any) => s + (+m.biaya || 0), 0);
      let p = parse(await ask());
      if (sum(p) > bud) { const q = parse(await ask(`Rencana sebelumnya Rp${sum(p)} melebihi budget. Turunkan biaya sampai maksimal Rp${bud}. `)); if (sum(q) <= sum(p)) p = q }
      if (p.hari?.[0]) p.hari[0].total = sum(p);
      return J(p);
    }
    if (b.mode === "swap") return J(parse(await ai(`Menu: "${String(b.text).slice(0, 200)}". Beri 3 pengganti yang lebih sehat, mengenyangkan, murah, dan mudah didapat di Indonesia. Balas JSON: {"asli_kalori":0,"saran":[{"menu":"","kalori":0,"alasan":"maksimal 1 kalimat"}],"tips":"maksimal 1 kalimat"}`, true, TEXT_MODEL(), ctx, 450)));
    if (b.mode === "chat") {
      const h = (b.history || []).slice(-4).map((m: any) => `${m.r === "u" ? "Pengguna" : "Ahli gizi"}: ${String(m.t).slice(0, 300)}`).join("\n");
      return J({ reply: await ai(`Jawab maksimal 4 kalimat pendek.\n${h}\nPengguna: ${String(b.text).slice(0, 300)}\nAhli gizi:`, false, TEXT_MODEL(), ctx, 300) });
    }
    return J({ error: "mode tidak dikenal" }, 400);
  } catch (e: any) { console.error(e); return J({ error: e.message || "Gagal" }, 500) }
}
