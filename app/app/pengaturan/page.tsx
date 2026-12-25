"use client";
import { useEffect, useState } from "react";
import { Link } from "@/components/router";
import { Sun, Moon, Monitor, Download, Upload, Trash2, Smartphone, Droplets, User, Info, CheckCircle2, Cloud } from "lucide-react";
import { useApp } from "@/lib/store";
import { calc, bmiLabel, deviceId } from "@/lib/lib";
import { Card, Pill, ProfileForm } from "@/components/ui";

function useInstall(){
  const[,f]=useState(0);
  useEffect(()=>{const h=()=>f(x=>x+1);window.addEventListener("gw-bip",h);return()=>window.removeEventListener("gw-bip",h)},[]);
  const standalone=matchMedia("(display-mode: standalone)").matches||!!(navigator as any).standalone;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const go=async()=>{const e=(window as any).__bip;if(!e)return;e.prompt();try{await e.userChoice}catch{}(window as any).__bip=null;f(x=>x+1)};
  return{standalone,ios,can:!!(window as any).__bip,go};
}
const Seg=({v,set,opts}:any)=><div className="nb grid gap-1 bg-card p-1" style={{gridTemplateColumns:`repeat(${opts.length},1fr)`}}>{opts.map(([k,l,I])=><button key={k} onClick={()=>set(k)} className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold ${v===k?"nbs bg-mint":""}`}>{I&&<I size={15}/>}{l}</button>)}</div>;
const H=({i:I,t}:any)=><div className="mb-3 flex items-center gap-2"><I size={18}/><h2 className="font-extrabold uppercase">{t}</h2></div>;

export default function Pengaturan(){
  const{prof,setProf,log,setLog,water,setWater,favs,setFavs,wlog,setWlog,theme,setTheme,goalWater,setGoalWater,say,synced,push,restore,scale,setScale,auto,setAuto}=useApp();
  const ins=useInstall(),[edit,setEdit]=useState(false),[code,setCode]=useState(""),[dev,setDev]=useState("");
  useEffect(()=>setDev(deviceId()),[]);
  const t=calc(prof);
  const exportData=()=>{const b=new Blob([JSON.stringify({app:"giziwise",v:6,prof,log,water,favs,wlog},null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="giziwise-data-"+new Date().toLocaleDateString("sv")+".json";a.click();URL.revokeObjectURL(a.href);say("Data diekspor")};
  const importData=ev=>{const f=ev.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(d.app!=="giziwise")throw 0;if(!confirm("Timpa data sekarang dengan isi file ini?"))return;d.prof?.name&&setProf(d.prof);setLog(d.log||[]);setWater(d.water||{});setFavs(d.favs||[]);setWlog(d.wlog||[]);say("Data diimpor")}catch{alert("File tidak valid. Pakai file hasil ekspor GiziWise.")}};r.readAsText(f);ev.target.value=""};
  const reset=()=>{if(!confirm("Hapus SEMUA data (profil, riwayat, air, favorit)? Tidak bisa dibatalkan."))return;try{Object.keys(localStorage).filter(k=>k.startsWith("gw_")).forEach(k=>localStorage.removeItem(k))}catch{}location.href="/app"};
  return(<div className="page space-y-4">
    <div className="flex items-center justify-between"><Pill>Pengaturan</Pill><Link to="/" className="pill bg-card">Kembali</Link></div>

    <Card><H i={User} t="Profil"/>
      <p className="font-bold">{prof.name} <span className="text-ink/60">. {prof.a} th . {prof.w} kg . {prof.h} cm</span></p>
      <p className="mt-1 text-sm font-semibold text-ink/70">BMI {t.bmi} ({bmiLabel(t.bmi)}) . Target {t.kcal} kkal/hari</p>
      {edit?<div className="mt-4"><ProfileForm init={prof} label="Simpan perubahan" onSave={p=>{setProf(p);setEdit(false);say("Profil diperbarui")}}/></div>:<button className="btn-o mt-3" onClick={()=>setEdit(true)}>Ubah profil</button>}
    </Card>

    <Card><H i={Sun} t="Ukuran tampilan"/>
      <p className="mb-3 text-sm font-semibold">Atur sesuai layar HP-mu. Kalau terlihat terlalu besar, geser ke kiri.</p>
      <input type="range" min={80} max={120} step={5} value={scale} onChange={e=>setScale(+e.target.value)} aria-label="Ukuran tampilan" className="w-full" style={{accentColor:"rgb(var(--c-acc))"}}/>
      <div className="mt-1 flex justify-between text-xs font-extrabold"><span>Kecil</span><span>Normal</span><span>Besar</span></div>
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
      :ins.can?<><p className="text-sm font-semibold">Pasang GiziWise di layar utama. Tampil layar penuh seperti aplikasi biasa, tanpa address bar.</p><button className="btn mt-3 w-full" onClick={ins.go}><Download size={18}/>Install aplikasi</button></>
      :<><p className="text-sm font-semibold">{ins.ios?"Di iPhone, buka lewat Safari:":"Di Chrome Android:"}</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm font-semibold">{ins.ios?<><li>Ketuk tombol <b>Bagikan</b>.</li><li>Pilih <b>Tambah ke Layar Utama</b>.</li></>:<><li>Ketuk menu <b>titik tiga</b> di pojok kanan atas.</li><li>Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.</li></>}</ol>
        <p className="mt-2 text-xs font-semibold text-ink/60">Tombol install otomatis muncul di sini jika Chrome mengizinkan. Syaratnya situs dibuka lewat https (misal setelah deploy ke Vercel).</p></>}
    </Card>

    <Card c="bg-lilac"><H i={Cloud} t="Cadangan cloud"/>
      <p className="text-sm font-semibold">Cadangan disimpan ke database Supabase. Simpan kode ini untuk memulihkan data di perangkat lain.</p>
      <p className="mb-2 mt-3 text-xs font-extrabold uppercase">Cadangkan otomatis</p>
      <Seg v={auto} set={setAuto} opts={[[true,"On"],[false,"Off"]]}/>
      <p className="nbs mt-3 select-all bg-card p-3 text-center font-mono text-lg font-extrabold tracking-widest">{dev}</p>
      <p className="mt-2 text-xs font-bold">{synced?"Terakhir dicadangkan "+new Date(synced).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"}):"Belum ada cadangan di sesi ini."}</p>
      <button className="btn-o mt-2 w-full" onClick={async()=>say(await push()?"Cadangan tersimpan":"Gagal, cek koneksi atau Supabase")}>Cadangkan sekarang</button>
      <div className="mt-3 flex gap-2"><input className="inp" value={code} onChange={e=>setCode(e.target.value)} placeholder="Kode dari perangkat lain"/><button className="btn-o" disabled={!code.trim()} onClick={async()=>{if(!confirm("Timpa data di perangkat ini?"))return;say(await restore(code)?"Data dipulihkan":"Kode tidak ditemukan")}}>Pulihkan</button></div>
    </Card>

    <Card><H i={Download} t="Data"/>
      <div className="grid grid-cols-2 gap-2"><button className="btn-o" onClick={exportData}><Download size={16}/>Ekspor</button><label className="btn-o cursor-pointer"><Upload size={16}/>Impor<input type="file" accept="application/json,.json" className="hidden" onChange={importData}/></label></div>
      <button className="btn-o mt-2 w-full !bg-rose" onClick={reset}><Trash2 size={16}/>Hapus semua data</button>
      <p className="mt-2 text-xs font-semibold text-ink/60">Data utama ada di perangkat ini dan dicadangkan ke cloud. Ekspor file untuk salinan sendiri.</p>
    </Card>

    <Link to="/tentang" className="nb flex items-center justify-between bg-card p-4 font-extrabold"><span className="flex items-center gap-2"><Info size={18}/>Tentang GiziWise</span><span className="text-xs text-ink/60">v6</span></Link>
  </div>)}
