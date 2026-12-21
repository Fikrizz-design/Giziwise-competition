import { Route, Routes, useLocation } from "react-router-dom";
import { useApp } from "./store.jsx";
import { useState, useEffect, useLayoutEffect } from "react";
import { Nav, Card, Pill, ProfileForm, Splash } from "./ui.jsx";
import Pengaturan from "./pages/Pengaturan.jsx";
import Home from "./pages/Home.jsx";
import Foto from "./pages/Foto.jsx";
import Riwayat from "./pages/Riwayat.jsx";
import Stats from "./pages/Stats.jsx";
import Asisten from "./pages/Asisten.jsx";
import Kontak from "./pages/Kontak.jsx";
import Tentang from "./pages/Tentang.jsx";
function Welcome({onStart}){const{setProf}=useApp();return(<div className="mx-auto max-w-xl px-4 py-8"><div className="page space-y-5">
<div className="nb relative overflow-hidden bg-lemon p-6"><img src="/logo.png" alt="GiziWise" className="h-20 w-20 object-contain"/><h1 className="mt-3 text-5xl font-extrabold leading-[1.02]">Kenali isi piringmu, capai targetmu.</h1>
<p className="mt-3 font-bold text-ink/80">Foto makanan, hitung kalori dan makro, pantau streak harian. Isi profil dulu supaya targetmu dihitung pas.</p></div>
<div className="grid grid-cols-3 gap-2 text-center text-xs font-extrabold uppercase">{[["Scan foto","bg-sky","-rotate-2"],["Target harian","bg-lilac","rotate-1"],["Progres tersimpan","bg-peach","-rotate-1"]].map(([t,c,r])=><div key={t} className={`nbs p-3 ${c} ${r}`}>{t}</div>)}</div>
<Card><h2 className="mb-4 text-xl font-extrabold">Set profil</h2><ProfileForm label="Simpan dan mulai" onSave={p=>{setProf(p);onStart(p)}}/></Card>
<p className="text-center text-xs font-semibold text-ink/60">Data tersimpan di perangkat ini.</p></div></div>)}
export default function App(){const{prof,toast}=useApp();const loc=useLocation();const[sp,setSp]=useState({k:0,msg:"",dur:1900});
useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]);
const[ready,setReady]=useState(false);
useLayoutEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const els=[...document.querySelectorAll(".page>*")];els.forEach(e=>e.style.opacity=0);if(!ready)return;
const up=(e,d)=>e.animate([{opacity:0,transform:"translateY(26px) scale(.97)"},{opacity:1,transform:"none"}],{duration:700,delay:d,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"});
const io=new IntersectionObserver(es=>es.filter(x=>x.isIntersecting).forEach(({target:t},i)=>{io.unobserve(t);t.style.opacity="";up(t,i*110);if(t.classList.contains("nb"))[...t.children].forEach((c,j)=>up(c,i*110+140+j*80))}));
els.forEach(e=>io.observe(e));return()=>{io.disconnect();els.forEach(e=>e.style.opacity="")}},[loc.pathname,prof?.name,ready]);
const splash=<Splash key={sp.k} msg={sp.msg} dur={sp.dur} onOut={()=>setReady(true)} onDone={()=>setSp(x=>({...x,off:true}))}/>;
if(!prof?.name)return <>{!sp.off&&splash}<Welcome onStart={p=>setSp({k:sp.k+1,msg:"Halo, "+p.name+"!",dur:1700})}/></>;
return(<>{!sp.off&&splash}<main className="mx-auto max-w-xl px-4 pb-40 pt-5">{toast&&<div key={toast.k} className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center"><div className="pill anim-pop bg-mint">{toast.m}</div></div>}<div key={loc.pathname} className="route"><Routes><Route path="/" element={<Home/>}/><Route path="/foto" element={<Foto/>}/><Route path="/history" element={<Riwayat/>}/><Route path="/stats" element={<Stats/>}/><Route path="/asisten" element={<Asisten/>}/><Route path="/kontak" element={<Kontak/>}/><Route path="/tentang" element={<Tentang/>}/><Route path="/pengaturan" element={<Pengaturan/>}/><Route path="*" element={<Home/>}/></Routes></div></main><Nav/></>)}
