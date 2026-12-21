import { createClient } from "@supabase/supabase-js";
const KEY=()=>process.env.GROQ_API_KEY||"";
const SYS="Kamu ahli gizi Indonesia. Jawab dalam bahasa Indonesia yang hangat dan ringkas. Kenali makanan lokal (nasi, tempe, plecing kangkung, ayam taliwang, soto). Beri angka perkiraan, akui ketidakpastian, dan sarankan ke dokter untuk kondisi medis.";
const TEXT_MODEL=()=>process.env.GROQ_MODEL||"qwen/qwen3.8-27b",VISION_MODEL=()=>process.env.GROQ_VISION_MODEL||"qwen/qwen3.8-27b";
const SCHEMA='{"menu":"nama hidangan singkat","deskripsi":"1 kalimat","makanan":[{"nama":"","porsi":"","kalori":0,"protein_g":0,"karbo_g":0,"lemak_g":0}],"total_kalori":0,"skor":1-10,"catatan":"","saran":""}';
async function ai(content,json,model,ctx=""){
  const r=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${KEY()}`},
  body:JSON.stringify({model,messages:[{role:"system",content:SYS+(ctx?" "+ctx:"")},{role:"user",content}],temperature:0.4,...(json?{response_format:{type:"json_object"}}:{})})});
  if(!r.ok){const e=await r.json().catch(()=>null);console.error("Groq error",r.status,e);throw new Error(`Layanan AI error ${r.status}: ${e?.error?.message||"tidak diketahui"}`)}
  const d=await r.json();const t=(d.choices?.[0]?.message?.content||"").replace(/<think>[\s\S]*?<\/think>/g,"").trim();
  if(!t)throw new Error("AI tidak memberi jawaban. Coba lagi.");return t;
}
const parse=t=>JSON.parse(t.replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"").trim());
export default async function handler(req,res){
  if(req.method!=="POST")return res.status(405).json({error:"Gunakan method POST"});
  try{
    const b=typeof req.body==="string"?JSON.parse(req.body):req.body||{};
    const U=process.env.SUPABASE_URL,K=process.env.SUPABASE_SERVICE_KEY,db=U&&K?createClient(U,K):null,ctx=b.ctx||"";
    if(b.mode==="history"){if(!db)return res.status(200).json({rows:[]});const{data}=await db.from("meals").select("*").eq("device_id",b.device).order("created_at",{ascending:false}).limit(14);return res.status(200).json({rows:data??[]})}
    if(!KEY())return res.status(500).json({error:"GROQ_API_KEY belum diisi di .env.local / env Vercel"});
    if(b.mode==="photo"){
      const j=parse(await ai([{type:"text",text:`Analisis makanan di foto. Balas JSON: ${SCHEMA}. Jika bukan makanan, makanan=[] dan jelaskan di catatan.`},{type:"image_url",image_url:{url:`data:${b.mime||"image/jpeg"};base64,${b.image}`}}],true,VISION_MODEL(),ctx));
      if(db&&j.makanan?.length){const{error}=await db.from("meals").insert({device_id:b.device,kalori:j.total_kalori,skor:j.skor,ringkasan:j.makanan.map(m=>m.nama).join(", ")});if(error)console.error("Supabase insert",error)}
      return res.status(200).json(j);
    }
    if(b.mode==="food"){
      return res.status(200).json(parse(await ai(`Perkirakan gizi dari deskripsi makanan ini: "${String(b.text).slice(0,300)}". Jika porsi tidak disebut, asumsikan 1 porsi standar. Balas JSON: ${SCHEMA}`,true,TEXT_MODEL(),ctx)));
    }
    if(b.mode==="plan"){
      return res.status(200).json(parse(await ai(`Buat rencana makan 7 hari. Budget Rp${b.budget}/hari untuk ${b.people} orang. Tujuan: ${b.goal}. Pakai bahan murah dan mudah di pasar Indonesia. Balas JSON: {"hari":[{"hari":"Senin","menu":[{"waktu":"Pagi","menu":"","biaya":0}],"total":0}],"tips":""}`,true,TEXT_MODEL(),ctx)));
    }
    if(b.mode==="chat"){
      const h=(b.history||[]).map(m=>`${m.r==="u"?"Pengguna":"Ahli gizi"}: ${m.t}`).join("\n");
      return res.status(200).json({reply:await ai(`${h}\nPengguna: ${b.text}\nAhli gizi:`,false,TEXT_MODEL(),ctx)});
    }
    return res.status(400).json({error:"mode tidak dikenal"});
  }catch(e){console.error(e);return res.status(500).json({error:e.message||"Gagal"})}
}
