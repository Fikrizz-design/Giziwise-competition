"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

import { Sun, Moon, Monitor, Download, Upload, Trash2, Smartphone, Droplets, KeyRound, User, Info, CheckCircle2 } from "lucide-react";
import { useApp } from "../components/store";
import { call, calc, bmiLabel } from "../lib/lib";
import { Card, Pill, ProfileForm } from "../components/ui";

function useInstall(){
  const[,f]=useState(0);
  useEffect(()=>{const h=()=>f(x=>x+1);window.addEventListener("gw-bip",h);return()=>window.removeEventListener("gw-bip",h)},[]);
  const standalone=matchMedia("(display-mode: standalone)").matches||!!navigator.standalone;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const go=async()=>{const e=window.__bip;if(!e)return;e.prompt();try{await e.userChoice}catch{}window.__bip=null;f(x=>x+1)};
  return{standalone,ios,can:!!window.__bip,go};
}
const Seg=({v,set,opts}:any)=><div className="nb grid gap-1 bg-card p-1" style={{gridTemplateColumns:`repeat(${opts.length},1fr)`}}>{opts.map(([k,l,I])=><button key={k} onClick={()=>set(k)} className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold ${v===k?"nbs bg-mint":""}`}>{I&&<I size={15}/>}{l}</button>)}</div>;
const H=({i:I,t}:any)=><div className="mb-3 flex items-center gap-2"><I size={18}/><h2 className="font-extrabold uppercase">{t}</h2></div>;

export default function Pengaturan(){
  const{prof,setProf,log,setLog,water,setWater,favs,setFavs,theme,setTheme,goalWater,setGoalWater,say}=useApp();
  const ins=useInstall(),[edit,setEdit]=useState(false),[keys,setKeys]=useState(null),[sb,setSb]=useState(null);
  useEffect(()=>{call({mode:"status"}).then(j=>{setKeys(j.keys);setSb(!!j.supabase)}).catch(()=>{setKeys(-1);setSb(false)})},[]);
  const t=calc(prof);
  const exportData=()=>{const b=new Blob([JSON.stringify({app:"giziwise",v:5,prof,log,water,favs},null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="giziwise-data-"+new Date().toLocaleDateString("sv")+".json";a.click();URL.revokeObjectURL(a.href);say("Data diekspor")};
  const importData=ev=>{const f=ev.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(d.app!=="giziwise")throw 0;if(!confirm("Timpa data sekarang dengan isi file ini?"))return;d.prof?.name&&setProf(d.prof);setLog(d.log||[]);setWater(d.water||{});setFavs(d.favs||[]);say("Data diimpor")}catch{alert("File tidak valid. Pakai file hasil ekspor GiziWise.")}};r.readAsText(f);ev.target.value=""};
  const reset=()=>{if(!confirm("Hapus SEMUA data (profil, riwayat, air, favorit)? Tidak bisa dibatalkan."))return;try{Object.keys(localStorage).filter(k=>k.startsWith("gw_")).forEach(k=>localStorage.removeItem(k))}catch{}location.href="/"};
  return(<div className="page space-y-4">
    <div className="flex items-center justify-between"><Pill>Pengaturan</Pill><Link href="/" className="pill bg-card">Kembali</Link></div>

    <Card><H i={User} t="Profil"/>
      <p className="font-bold">{prof.name} <span className="text-ink/60">. {prof.a} th . {prof.w} kg . {prof.h} cm</span></p>
      <p className="mt-1 text-sm font-semibold text-ink/70">BMI {t.bmi} ({bmiLabel(t.bmi)}) . Target {t.kcal} kkal/hari</p>
      {edit?<div className="mt-4"><ProfileForm init={prof} label="Simpan perubahan" onSave={p=>{setProf(p);setEdit(false);say("Profil diperbarui")}}/></div>:<button className="btn-o mt-3" onClick={()=>setEdit(true)}>Ubah profil</button>}
    </Card>

    <Card><H i={Sun} t="Tampilan"/>
      <Seg v={theme} set={setTheme} opts={[["light","Terang",Sun],["dark","Gelap",Moon],["auto","Otomatis",Monitor],["glass","Glass",Droplets]]}/>
      <p className="mt-2 text-xs font-semibold text-ink/60">Otomatis mengikuti tema HP atau browser kamu.</p>
    </Card>

    <Card c="bg-sky"><H i={Droplets} t="Target air minum"/>
      <Seg v={goalWater} set={setGoalWater} opts={[[1500,"1,5 L"],[2000,"2 L"],[2500,"2,5 L"],[3000,"3 L"]]}/>
    </Card>

    <Card c="bg-mint"><H i={Smartphone} t="Pasang aplikasi"/>
      {ins.standalone?<p className="flex items-center gap-2 font-bold"><CheckCircle2 size={18}/>GiziWise sudah terpasang di perangkat ini.</p>
      :ins.can?<><p className="text-sm font-semibold">Pasang GiziWise di layar utama. Tampil layar penuh seperti aplikasi biasa, tanpa address bar.</p><button className="btn mt-3 w-full" onClick={ins.go}><Download size={18}/>Install aplikasi (APK)</button></>
      :<><p className="text-sm font-semibold">{ins.ios?"Di iPhone, buka lewat Safari:":"Di Chrome Android:"}</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm font-semibold">{ins.ios?<><li>Ketuk tombol <b>Bagikan</b>.</li><li>Pilih <b>Tambah ke Layar Utama</b>.</li></>:<><li>Ketuk menu <b>titik tiga</b> di pojok kanan atas.</li><li>Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.</li></>}</ol>
        <p className="mt-2 text-xs font-semibold text-ink/60">Tombol install otomatis muncul di sini jika Chrome mengizinkan. Syaratnya situs dibuka lewat https (misal setelah deploy ke Vercel).</p></>}
    </Card>

    <Card><H i={KeyRound} t="Layanan AI & Database"/>
      <p className="text-sm font-semibold">{keys===null?"Memeriksa...":keys>=2?`${keys} API key Groq aktif (ganti otomatis saat limit).`:keys===1?"1 API key Groq aktif. Tambah GROQ_API_KEY_2 di Vercel untuk cadangan.":keys===0?"Belum ada GROQ_API_KEY di server.":"Status AI tidak bisa dibaca."}</p>
      <p className="mt-2 text-sm font-semibold">{sb===null?"Supabase: memeriksa...":sb?"Supabase: terhubung (hasil analisis AI disimpan ke cloud).":"Supabase: belum terhubung. Isi SUPABASE_URL & SUPABASE_SERVICE_KEY di Vercel."}</p>
    </Card>

    <Card><H i={Download} t="Data"/>
      <div className="grid grid-cols-2 gap-2"><button className="btn-o" onClick={exportData}><Download size={16}/>Ekspor</button><label className="btn-o cursor-pointer"><Upload size={16}/>Impor<input type="file" accept="application/json,.json" className="hidden" onChange={importData}/></label></div>
      <button className="btn-o mt-2 w-full !bg-rose" onClick={reset}><Trash2 size={16}/>Hapus semua data</button>
      <p className="mt-2 text-xs font-semibold text-ink/60">Profil & riwayat detail di perangkat ini. Jejak analisis AI ikut tersimpan di Supabase jika terhubung.</p>
    </Card>

    <Link href="/tentang" className="nb flex items-center justify-between bg-card p-4 font-extrabold"><span className="flex items-center gap-2"><Info size={18}/>Tentang GiziWise</span><span className="text-xs text-ink/60">v2.0</span></Link>
  </div>)}
