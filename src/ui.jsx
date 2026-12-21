import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, ClipboardList, Camera, BarChart3, Sparkles } from "lucide-react";
export const Pill=({icon:I,c="bg-lilac",children})=><span className={`pill ${c}`}>{I&&<I size={14}/>}{children}</span>;
export const Card=({c="bg-white",className="",children})=><div className={`nb p-5 ${c} ${className}`}>{children}</div>;
export const Tile=({c,v,l})=><div className={`nb flex flex-col items-center justify-center py-4 ${c}`}><b className="text-3xl">{v}</b><span className="text-[11px] font-bold uppercase tracking-wide">{l}</span></div>;
export const Prog=({v,max,color="bg-pri"})=><div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-white"><div className={`h-full ${color}`} style={{width:`${Math.min(100,max?v/max*100:0)}%`}}/></div>;
export const Err=({e})=>e?<p className="nbs mt-3 bg-rose p-3 text-sm font-semibold">{e}</p>:null;
export const Macro=({p,c,f,t})=><div className="grid grid-cols-3 gap-2">{[["Protein",p,t?.pro,"bg-mint"],["Karbo",c,t?.carb,"bg-peach"],["Lemak",f,t?.fat,"bg-rose"]].map(([n,v,m,col])=><div key={n} className={`nbs p-2 text-center ${col}`}><b className="text-lg">{Math.round(v||0)}g</b><div className="text-[10px] font-bold uppercase">{n}{m?` / ${m}g`:""}</div></div>)}</div>;
export function Nav(){const it=[["/",Home,"Beranda"],["/history",ClipboardList,"Riwayat"],["/foto",Camera,"Foto"],["/stats",BarChart3,"Statistik"],["/asisten",Sparkles,"Asisten"]];
return <nav className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-white"><div className="mx-auto flex max-w-xl items-end justify-around px-2 pb-2 pt-2">{it.map(([to,I,l])=>to==="/foto"?<NavLink key={to} to={to} className="-mt-9 flex flex-col items-center text-[10px] font-bold uppercase"><span className="nb mb-1 grid h-16 w-16 place-items-center rounded-full bg-pri text-white"><I size={28}/></span>{l}</NavLink>:<NavLink key={to} to={to} end={to==="/"} className={({isActive})=>`flex w-16 flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[10px] font-bold uppercase ${isActive?"nbs bg-sky":""}`}><I size={22}/>{l}</NavLink>)}</div></nav>}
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
