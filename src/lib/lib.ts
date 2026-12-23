import { FOOD_DATABASE, ADDONS_CATALOG } from "./data/nutrition-db";
export const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
export const LIMIT=5;
export const dayKey=t=>new Date(t).toLocaleDateString("sv");
export const stamp=d=>new Date(d+"T"+new Date().toTimeString().slice(0,8)).getTime();
export const calc=p=>{const bmr=Math.round(10*p.w+6.25*p.h-5*p.a+(p.g==="m"?5:-161)),tdee=Math.round(bmr*p.k),kcal=Math.max(1200,tdee+p.t),pro=Math.round(p.w*1.2),fat=Math.round(kcal*.25/9);return{bmr,tdee,kcal,pro,fat,carb:Math.max(0,Math.round((kcal-pro*4-fat*9)/4)),bmi:+(p.w/((p.h/100)**2)).toFixed(1)}};
export const bmiLabel=b=>b<18.5?"Kurang":b<25?"Normal":b<30?"Berlebih":"Obesitas";
export const streakOf=log=>{const ds=new Set(log.map(x=>dayKey(x.t)));let n=0,t=Date.now();if(!ds.has(dayKey(t)))t-=864e5;while(ds.has(dayKey(t))){n++;t-=864e5}return n};
export const totals=(log,d)=>{const l=log.filter(x=>dayKey(x.t)===d),s=k=>l.reduce((a,x)=>a+(+x[k]||0),0);return{l,k:s("k"),p:s("p"),c:s("c"),f:s("f")}};
export const badges=(log,water)=>{const sc=log.filter(x=>x.src==="foto").length,st=streakOf(log);return[["Langkah Pertama","Scan 1 makanan dengan foto",sc>=1],["Rajin Mencatat","Catat 10 makanan",log.length>=10],["3 Hari Beruntun","Streak 3 hari",st>=3],["Seminggu Penuh","Streak 7 hari",st>=7],["Hidrasi","Minum 2.000 ml dalam sehari",Object.values(water).some(v=>v>=2000)]]};
const deviceId=()=>{let id=load("gw_device",null);if(!id){id=crypto.randomUUID();localStorage.setItem("gw_device",JSON.stringify(id))}return id};
export async function call(body){
  let ctx="";const p=load("gw_prof",null);if(p?.w)ctx=`Profil pengguna: ${p.g==="m"?"laki-laki":"perempuan"}, ${p.a} tahun, ${p.w} kg, ${p.h} cm, target ${calc(p).kcal} kkal/hari.`;
  const r=await fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...body,ctx,device:deviceId()})});
  const t=await r.text();let j;try{j=JSON.parse(t)}catch{throw new Error(`Server membalas tidak valid (${r.status}). Pastikan /api/ai berjalan.`)}
  if(!r.ok){if(/429|rate|limit/i.test(j.error||""))throw new Error("Batas AI per menit tercapai. Tunggu sekitar 1 menit lalu coba lagi.");throw new Error(j.error||"Gagal")}return j;
}
export const imgTo=(f,max,q)=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>{const s=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*s;c.height=i.height*s;c.getContext("2d").drawImage(i,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",q))};i.onerror=()=>rej(new Error("Format foto tidak didukung, coba JPG atau PNG"));i.src=URL.createObjectURL(f)});
const sm=(cs,k)=>cs.reduce((s,x)=>s+(+x[k]||0),0),r1=n=>Math.round(n*10)/10;
export const FOODS=[...FOOD_DATABASE.map(f=>({id:f.id,name:f.name,sub:f.subtitle,emoji:"🍽️",k:Math.round(sm(f.components,"calories")),p:r1(sm(f.components,"protein")),c:r1(sm(f.components,"carbs")),f:r1(sm(f.components,"fat"))})),...Object.values(ADDONS_CATALOG).map(a=>({id:a.id,name:a.name,sub:`${a.grams||100} g`,emoji:a.emoji||"🍽️",k:Math.round(a.calories),p:a.protein,c:a.carbs,f:a.fat}))].filter(x=>Number.isFinite(x.k));
