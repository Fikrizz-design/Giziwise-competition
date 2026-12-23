import { createClient } from "@supabase/supabase-js";
// Daftar API key: GROQ_API_KEY, GROQ_API_KEY_2, ... atau GROQ_API_KEYS="a,b,c". Dipakai berurutan, pindah otomatis saat limit.
const KEYS=()=>[process.env.GROQ_API_KEY,process.env.GROQ_API_KEY_2,process.env.GROQ_API_KEY_3,...(process.env.GROQ_API_KEYS||"").split(",")].map(k=>(k||"").trim()).filter((k,i,a)=>k&&a.indexOf(k)===i);
const KEY=()=>KEYS()[0]||"";
const cool=new Map(); // key -> waktu (ms) sampai boleh dipakai lagi
const SWITCH=[401,403,429,498,503];
const SYS="Kamu adalah ahli gizi Indonesia. Jawab dalam bahasa Indonesia yang hangat dan ringkas. contoh makanan lokal khas ntb Kenali makanan lokal (nasi, tempe, plecing kangkung, ayam taliwang, soto, singang, sepat). Beri angka perkiraan, akui ketidakpastian, dan sarankan ke dokter untuk kondisi medis.";
const TEXT_MODEL=()=>process.env.GROQ_MODEL||"qwen/qwen3.8-27b",VISION_MODEL=()=>process.env.GROQ_VISION_MODEL||"qwen/qwen3.8-27b";
const SCHEMA='{"menu":"nama hidangan singkat","deskripsi":"1 kalimat","makanan":[{"nama":"","porsi":"","kalori":0,"protein_g":0,"karbo_g":0,"lemak_g":0}],"total_kalori":0,"skor":1-10,"catatan":"","saran":""}';
async function ai(content,json,model,ctx="",max=600){
  const body=JSON.stringify({model,messages:[{role:"system",content:SYS+(ctx?" "+ctx:"")},{role:"user",content}],temperature:0.4,max_completion_tokens:max,...(model.startsWith("qwen/")?{reasoning_effort:"none"}:{}),...(json?{response_format:{type:"json_object"}}:{})});
  const now=Date.now(),all=KEYS(),ready=all.filter(k=>(cool.get(k)||0)<=now),wait=all.filter(k=>!ready.includes(k)).sort((a,b)=>cool.get(a)-cool.get(b));
  let last=null;
  for(const k of [...ready,...wait]){ // key yang siap dulu (urut), lalu yang masih cooldown sebagai usaha terakhir
    const r=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${k}`},body});
    if(r.ok){cool.delete(k);const d=await r.json();const t=(d.choices?.[0]?.message?.content||"").replace(/<think>[\s\S]*?<\/think>/g,"").trim();
      if(!t)throw new Error("AI tidak memberi jawaban. Coba lagi.");return t}
    const e=await r.json().catch(()=>null);last={status:r.status,msg:e?.error?.message||"tidak diketahui"};
    console.error(`Groq error (key ...${k.slice(-4)})`,r.status,last.msg);
    if(!SWITCH.includes(r.status))break; // error lain (mis. 400) tidak akan membaik dengan key lain
    const ra=+r.headers.get("retry-after");cool.set(k,Date.now()+Math.min(3600e3,Math.max(30e3,(ra||60)*1000)));
  }
  throw new Error(`Layanan AI error ${last?.status||500}: ${last?.msg||"tidak diketahui"}`);
}
const parse=t=>JSON.parse(t.replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"").trim());
export default async function handler(req:any,res:any){
  if(req.method!=="POST")return res.status(405).json({error:"Gunakan method POST"});
  try{
    const b=typeof req.body==="string"?JSON.parse(req.body):req.body||{};
    const U=process.env.SUPABASE_URL,K=process.env.SUPABASE_SERVICE_KEY,db=U&&K?createClient(U,K):null,ctx=b.ctx||"";
    if(b.mode==="history"){if(!db)return res.status(200).json({rows:[]});const{data}=await db.from("meals").select("*").eq("device_id",b.device).order("created_at",{ascending:false}).limit(14);return res.status(200).json({rows:data??[]})}
    if(b.mode==="status")return res.status(200).json({keys:KEYS().length});
    if(!KEY())return res.status(500).json({error:"GROQ_API_KEY belum diisi di .env.local / env Vercel (cadangan: GROQ_API_KEY_2)"});
    if(b.mode==="photo"){
      const j=parse(await ai([{type:"text",text:`Analisis makanan di foto. Balas JSON: ${SCHEMA}. Jika bukan makanan, makanan=[] dan jelaskan di catatan.`},{type:"image_url",image_url:{url:`data:${b.mime||"image/jpeg"};base64,${b.image}`}}],true,VISION_MODEL(),ctx));
      if(db&&j.makanan?.length){const{error}=await db.from("meals").insert({device_id:b.device,kalori:j.total_kalori,skor:j.skor,ringkasan:j.makanan.map(m=>m.nama).join(", ")});if(error)console.error("Supabase insert",error)}
      return res.status(200).json(j);
    }
    if(b.mode==="food"){
      const j=parse(await ai(`Perkirakan gizi dari deskripsi makanan ini: "${String(b.text).slice(0,300)}". Jika porsi tidak disebut, asumsikan 1 porsi standar. Balas JSON: ${SCHEMA}`,true,TEXT_MODEL(),ctx));
      if(db&&j.makanan?.length){const{error}=await db.from("meals").insert({device_id:b.device,kalori:j.total_kalori,skor:j.skor,ringkasan:j.makanan.map((m:any)=>m.nama).join(", ")});if(error)console.error(error.message)}
      return res.status(200).json(j);
    }
    if(b.mode==="plan"){
      return res.status(200).json(parse(await ai(`Buat rencana makan SEHARI penuh (pagi, siang, malam, camilan). Budget Rp${b.budget}/hari untuk ${b.people} orang. Tujuan: ${b.goal}. Pakai bahan murah dan mudah di pasar Indonesia. Balas JSON: {"hari":[{"hari":"Hari ini","menu":[{"waktu":"Pagi","menu":"","biaya":0}],"total":0}],"tips":""}. Ringkas: nama menu maksimal 4 kata, tips maksimal 2 kalimat.`,true,TEXT_MODEL(),ctx,450)));
    }
    if(b.mode==="chat"){
      const h=(b.history||[]).slice(-4).map(m=>`${m.r==="u"?"Pengguna":"Ahli gizi"}: ${String(m.t).slice(0,300)}`).join("\n");
      return res.status(200).json({reply:await ai(`Jawab maksimal 4 kalimat pendek.\n${h}\nPengguna: ${String(b.text).slice(0,300)}\nAhli gizi:`,false,TEXT_MODEL(),ctx,300)});
    }
    return res.status(400).json({error:"mode tidak dikenal"});
  }catch(e){console.error(e);return res.status(500).json({error:e.message||"Gagal"})}
}
