import { useState, useEffect, useRef, useId } from "react";
import { NavLink } from "react-router-dom";
import { Home, ClipboardList, Camera, BarChart3, Sparkles } from "lucide-react";
export const Pill=({icon:I,c="bg-lilac",a="",children})=><span className={`pill ${c} ${a}`}>{I&&<I size={14}/>}{children}</span>;
export const Card=({c="bg-card",className="",style,children})=><div style={style} className={`nb p-5 ${c} ${className}`}>{children}</div>;
export const Tile=({c,v,l})=><div className={`nbs flex flex-col items-center justify-center py-4 ${c}`}><b className="hd text-3xl font-extrabold leading-none"><Count v={v}/></b><span className="mt-1 text-[11px] font-bold uppercase tracking-wide">{l}</span></div>;
export const Prog=({v,max,color="bg-pri"})=>{const w=Math.min(100,max?v/max*100:0);return <div className="h-4 overflow-hidden rounded-full border-2 border-line bg-card">{w>0&&<div className={`grow h-full rounded-full border-r-2 border-line ${color}`} style={{width:`${w}%`}}/>}</div>};
export const Err=({e})=>e?<p className="nbs anim-pop mt-3 bg-rose p-3 text-sm font-semibold">{e}</p>:null;
export const Macro=({p,c,f,t})=><div className="grid grid-cols-3 gap-2">{[["Protein",p,t?.pro,"bg-mint"],["Karbo",c,t?.carb,"bg-peach"],["Lemak",f,t?.fat,"bg-rose"]].map(([n,v,m,col])=><div key={n} className={`nbs p-2 text-center ${col}`}><b className="text-lg">{Math.round(v||0)}g</b><div className="text-[10px] font-bold uppercase">{n}{m?` / ${m}g`:""}</div></div>)}</div>;
export function Nav(){const it=[["/",Home,"Beranda"],["/history",ClipboardList,"Riwayat"],["/foto",Camera,"Foto"],["/stats",BarChart3,"Statistik"],["/asisten",Sparkles,"Asisten"]];
return <nav className="fixed inset-x-0 bottom-0 z-20 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))]"><div className="nb mx-auto flex max-w-xl items-end justify-around bg-card px-2 py-2">{it.map(([to,I,l])=>to==="/foto"?<NavLink key={to} to={to} className="-mt-9 flex flex-col items-center text-[10px] font-extrabold uppercase"><span className="relative mb-1 block"><span className="fab-ring absolute inset-0 rounded-full bg-acc"/><span className="nb relative grid h-16 w-16 place-items-center rounded-full bg-acc transition-transform duration-200 active:scale-90"><I size={28}/></span></span>{l}</NavLink>:<NavLink key={to} to={to} end={to==="/"} className={({isActive})=>`flex w-16 flex-col items-center gap-0.5 rounded-2xl border-2 px-2 py-1.5 text-[10px] font-extrabold uppercase transition-colors duration-200 ${isActive?"border-line bg-lemon":"border-transparent"}`}>{({isActive})=><><I size={22} className={isActive?"nav-pop":""}/>{l}</>}</NavLink>)}</div></nav>}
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

export function Count({v}){const[n,setN]=useState(typeof v==="number"?0:v),from=useRef(0);useEffect(()=>{if(typeof v!=="number")return;const a=from.current;let raf,t0;const go=t=>{if(t0===undefined)t0=t;const p=Math.min(1,(t-t0)/750),x=Math.round(a+(v-a)*(1-Math.pow(1-p,3)));from.current=x;setN(x);if(p<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go);return()=>cancelAnimationFrame(raf)},[v]);return typeof v==="number"?n:v}
export const Loading=({text})=><div className="nbs anim-pop flex items-center justify-center gap-3 bg-card p-4 font-bold"><span className="flex gap-1">{[0,1,2].map(i=><i key={i} className="dot h-2.5 w-2.5 rounded-full bg-pri"/>)}</span>{text}</div>;

export function FireStreak({n=0,size=56,lite=false}){
  const uid=useId().replace(/[^a-zA-Z0-9]/g,""),on=n>0,hot=n>=7;
  const sp=lite||!on?[]:(hot?[[-16,1.9,0],[-6,2.3,.5],[6,2,1.1],[14,2.6,.3],[0,2.2,1.5],[-11,2.5,.9]]:[[-10,2.2,0],[2,2.5,.7],[11,2,1.3]]);
  return <span className={`fire${on?"":" off"}${hot?" hot":""}`} style={{width:size,height:size*1.16}} role="img" aria-label={on?`Streak ${n} hari`:"Streak belum menyala"}>
    {!lite&&on&&<i className="gl"/>}
    <svg viewBox="0 0 64 74" width={size} height={size*1.16} aria-hidden="true">
      <defs>
        <linearGradient id={uid+"o"} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={hot?"#E11D2E":"#FF4D17"}/><stop offset="1" stopColor={hot?"#FF5A1F":"#FF9A1F"}/></linearGradient>
        <linearGradient id={uid+"m"} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FF8A00"/><stop offset="1" stopColor="#FFD43B"/></linearGradient>
        <linearGradient id={uid+"i"} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFD43B"/><stop offset="1" stopColor="#FFFBE0"/></linearGradient>
      </defs>
      <path className="f-o" fill={`url(#${uid}o)`} d="M32 2C34.5 14 51 23 51 44C51 60.5 42.5 72 32 72C21.5 72 13 60.5 13 44C13 34 18.5 28.5 22 21.5C23 28.5 26.5 32 29.5 32.5C26.5 22 28 10.5 32 2Z"/>
      <path className="f-m" fill={`url(#${uid}m)`} d="M32 26C34 36 43 40.5 43 53C43 63.5 38 70.5 32 70.5C26 70.5 21 63.5 21 53C21 45.5 26 42 28 35C30 38 31 38 32 26Z"/>
      <path className="f-i" fill={`url(#${uid}i)`} d="M32 46C34 52.5 38 55 38 61.5C38 67 35.5 70 32 70C28.5 70 26 67 26 61.5C26 55 30 52.5 32 46Z"/>
    </svg>
    {sp.map(([x,d,dl],i)=><i key={i} className="em" style={{"--x":x+"px","--d":d+"s",animationDelay:dl+"s"}}/>)}
  </span>}

export function Splash({msg,dur=1900,onDone}){
  const[out,setOut]=useState(false);
  useEffect(()=>{document.getElementById("boot")?.remove();const a=setTimeout(()=>setOut(true),dur),b=setTimeout(()=>onDone?.(),dur+700);return()=>{clearTimeout(a);clearTimeout(b)}},[]);
  return <div className={`splash ${out?"out":""}`} style={{"--sd":Math.max(600,dur-1100)+"ms"}} role="status" aria-label="Memuat GiziWise">
    <i className="bl b1"/><i className="bl b2"/><i className="bl b3"/><i className="bl b4"/>
    <div className="sp-c">
      <div className="sp-card"><div className="fl"><img src="/logo.png" alt="GiziWise"/></div><span className="sp-tag">AI</span></div>
      <h1 className="sp-t"><span>Gizi</span><span className="w">Wise</span></h1>
      {msg?<div className="sp-msg">{msg}</div>:<div className="sp-pills"><span className="p1">jaga pola makan mu</span><span className="p2">mari bersama kita hidup sehat</span></div>}
      <div className="sp-bar"><i/></div>
    </div></div>}
