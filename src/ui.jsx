import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Home, ClipboardList, Camera, BarChart3, Sparkles } from "lucide-react";
export const Pill=({icon:I,c="bg-lilac",a="",children})=><span className={`pill ${c} ${a}`}>{I&&<I size={14}/>}{children}</span>;
export const Card=({c="bg-card",className="",style,children})=><div style={style} className={`nb p-5 ${c} ${className}`}>{children}</div>;
export const Tile=({c,v,l})=><div className={`nb flex flex-col items-center justify-center py-4 ${c}`}><b className="text-3xl"><Count v={v}/></b><span className="text-[11px] font-bold uppercase tracking-wide">{l}</span></div>;
export const Prog=({v,max,color="bg-pri"})=><div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-card"><div className={`grow h-full ${color}`} style={{width:`${Math.min(100,max?v/max*100:0)}%`}}/></div>;
export const Err=({e})=>e?<p className="nbs anim-pop mt-3 bg-rose p-3 text-sm font-semibold">{e}</p>:null;
export const Macro=({p,c,f,t})=><div className="grid grid-cols-3 gap-2">{[["Protein",p,t?.pro,"bg-mint"],["Karbo",c,t?.carb,"bg-peach"],["Lemak",f,t?.fat,"bg-rose"]].map(([n,v,m,col])=><div key={n} className={`nbs p-2 text-center ${col}`}><b className="text-lg">{Math.round(v||0)}g</b><div className="text-[10px] font-bold uppercase">{n}{m?` / ${m}g`:""}</div></div>)}</div>;
export function Nav(){const it=[["/",Home,"Beranda"],["/history",ClipboardList,"Riwayat"],["/foto",Camera,"Foto"],["/stats",BarChart3,"Statistik"],["/asisten",Sparkles,"Asisten"]];
return <nav className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-card"><div className="mx-auto flex max-w-xl items-end justify-around px-2 pb-2 pt-2">{it.map(([to,I,l])=>to==="/foto"?<NavLink key={to} to={to} className="-mt-9 flex flex-col items-center text-[10px] font-bold uppercase"><span className="relative mb-1"><span className="absolute inset-0 animate-ping rounded-full border-2 border-pri opacity-30"/><span className="nb relative grid h-16 w-16 place-items-center rounded-full bg-pri text-white active:scale-90"><I size={28}/></span></span>{l}</NavLink>:<NavLink key={to} to={to} end={to==="/"} className={({isActive})=>`flex w-16 flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[10px] font-bold uppercase ${isActive?"nbs bg-sky":""}`}>{({isActive})=><><I size={22} className={isActive?"anim-bob":""}/>{l}</>}</NavLink>)}</div></nav>}
export function ProfileForm({init,onSave,label}){
  const[f,setF]=useState({name:"",g:"m",a:25,w:60,h:165,k:1.375,t:0,...init});
  const s=k=>e=>setF({...f,[k]:["name","g"].includes(k)?e.target.value:+e.target.value});
  const ok=f.name.trim()&&f.a>0&&f.w>0&&f.h>0;
  return <div className="space-y-3"><label className="block"><span className="lbl">Nama</span><input className="inp" value={f.name} onChange={s("name")} placeholder="Nama panggilan"/></label>
  <div className="grid grid-cols-2 gap-3"><label><span className="lbl">Usia</span><input className="inp" type="number" value={f.a} onChange={s("a")}/></label>
  <label><span className="lbl">Gender</span><select className="inp" value={f.g} onChange={s("g")}><option value="m">Pria</option><option value="f">Wanita</option></select></label>
  <label><span className="lbl">Berat (kg)</span><input className="inp" type="number" value={f.w} onChange={s("w")}/></label>
  <label><span className="lbl">Tinggi (cm)</span><input className="inp" type="number" value={f.h} onChange={s("h")}/></label></div>
  <label className="block"><span className="lbl">Aktivitas</span><select className="inp" value={f.k} onChange={s("k")}><option value={1.2}>Jarang bergerak</option><option value={1.375}>Ringan (1-3x/minggu)</option><option value={1.55}>Sedang (3-5x/minggu)</option><option value={1.725}>Berat (6-7x/minggu)</option></select></label>
  <label className="block"><span className="lbl">Tujuan</span><select className="inp" value={f.t} onChange={s("t")}><option value={-500}>Turunkan berat badan</option><option value={0}>Stabilkan berat badan</option><option value={300}>Naikkan berat badan</option></select></label>
  <button className="btn w-full" disabled={!ok} onClick={()=>onSave({...f,name:f.name.trim()})}>{label}</button></div>;
}

export function Count({v}){const[n,setN]=useState(0);useEffect(()=>{if(typeof v!=="number")return;let raf,t0;const go=t=>{if(t0===undefined)t0=t;const p=Math.min(1,(t-t0)/700);setN(Math.round(v*(1-Math.pow(1-p,3))));if(p<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go);return()=>cancelAnimationFrame(raf)},[v]);return typeof v==="number"?n:v}
export const Loading=({text})=><div className="nbs anim-pop flex items-center justify-center gap-3 bg-card p-4 font-bold"><span className="flex gap-1">{[0,1,2].map(i=><i key={i} className="dot h-2.5 w-2.5 rounded-full bg-pri"/>)}</span>{text}</div>;

export function FireStreak({n=0,size=56,lite=false}){
  const on=n>0,hot=n>=7,sp=lite||!on?[]:(hot?[-14,-6,4,12,-2,9]:[-8,2,10]);
  return <span className={`fire ${on?"":"off"}`} style={{width:size,height:size*1.1}} aria-label={on?`Streak ${n} hari`:"Streak belum menyala"}>
    {!lite&&<i className="gl" style={hot?{background:"radial-gradient(circle,#ef4444 0%,#ef444400 68%)"}:undefined}/>}
    <svg viewBox="0 0 64 80" width={size} height={size*1.1} aria-hidden="true">
      <defs><linearGradient id={`fo${size}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={hot?"#dc2626":"#f97316"}/><stop offset="1" stopColor={hot?"#f97316":"#fb923c"}/></linearGradient></defs>
      <path d="M32 3C35 17 53 26 53 48 53 65 43 77 32 77 21 77 11 65 11 48 11 38 17 32 22 25 22 33 26 38 29 38 27 26 28 14 32 3Z" fill={`url(#fo${size})`} stroke="rgb(var(--c-ink))" strokeWidth="3" strokeLinejoin="round"/>
      <path className="in" d="M32 27C34 38 44 42 44 55 44 65 38 72 32 72 26 72 20 65 20 55 20 47 26 43 28 36 30 40 31 40 32 27Z" fill="#fbbf24"/>
      <path className="in" style={{animationDelay:".25s"}} d="M32 47C34 54 38 56 38 62 38 68 35 71 32 71 29 71 26 68 26 62 26 56 30 54 32 47Z" fill="#fef3c7"/>
    </svg>
    {sp.map((x,i)=><i key={i} className="sp" style={{"--x":x+"px",animationDelay:i*.35+"s"}}/>)}
  </span>}

export function Splash({msg,dur=1700,onDone}){
  const[out,setOut]=useState(false);
  useEffect(()=>{document.getElementById("boot")?.remove();const a=setTimeout(()=>setOut(true),dur),b=setTimeout(()=>onDone?.(),dur+450);return()=>{clearTimeout(a);clearTimeout(b)}},[]);
  return <div className={`splash ${out?"out":""}`} style={{"--sd":(dur-900)/1000+"s"}} role="status" aria-label="Memuat GiziWise">
    <div className="relative h-36 w-36"><i className="rg"/><i className="rg"/><img src="/logo.png" alt="GiziWise" className="lg relative h-36 w-36 object-contain"/></div>
    <div><h1 className="text-4xl font-extrabold" style={{color:"#5B9A47"}}>GiziWise</h1><p className="mt-1 font-bold text-ink/70">{msg||"jaga pola makan mu"}</p>{!msg&&<p className="mt-0.5 text-sm font-bold italic" style={{color:"#6DB33F"}}>mari bersama kita hidup sehat</p>}</div>
    <div className="bar"><i/></div></div>}
