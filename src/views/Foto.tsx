"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Image as Img, Camera, Search, PenLine, Bookmark, Plus } from "lucide-react";
import { useApp } from "../components/store";
import { call, imgTo, dayKey, FOODS, LIMIT } from "../lib/lib";
const LIMMSG=`Batas analisis AI hari ini sudah ${LIMIT}x. Coba lagi besok, atau pakai tab Daftar makanan (tanpa AI).`;
import { Card, Pill, Err, Macro, Loading } from "../components/ui";
const sum=(ms,k)=>ms.reduce((s,m)=>s+(+m[k]||0),0);
function Result({r,onSave}:any){const ms=r.makanan||[];return(<Card className="anim-pop mt-4"><div className="flex items-start justify-between gap-2"><div><h2 className="text-xl font-extrabold">{r.menu||"Hasil analisis"}</h2><p className="mt-1 text-sm font-semibold text-ink/70">{r.deskripsi}</p></div><Pill c="bg-mint">Skor {r.skor}/10</Pill></div>
<p className="mt-3 text-4xl font-extrabold">{r.total_kalori}<span className="text-base font-bold text-ink/60"> kkal</span></p>
<div className="mt-3"><Macro p={sum(ms,"protein_g")} c={sum(ms,"karbo_g")} f={sum(ms,"lemak_g")}/></div>
{ms.length>0&&<div className="mt-3 space-y-1">{ms.map((m,i)=><div key={i} className="flex justify-between border-t-2 border-line/10 py-1.5 text-sm font-semibold"><span>{m.nama} <span className="text-ink/50">{m.porsi}</span></span><b>{m.kalori}</b></div>)}</div>}
{r.saran&&<p className="nbs mt-3 bg-lemon p-3 text-sm font-semibold">{r.saran}</p>}
{ms.length>0&&<button className="btn mt-4 w-full" onClick={onSave}>Simpan ke riwayat</button>}</Card>)}
export default function Foto(){
  const{add,favs,toggleFav,used,spend}=useApp();const router=useRouter();
  const[mode,setMode]=useState("foto"),[date,setDate]=useState(dayKey(Date.now())),[r,setR]=useState(null),[img,setImg]=useState(""),[l,setL]=useState(false),[e,setE]=useState(""),[q,setQ]=useState(""),[txt,setTxt]=useState(""),[qty,setQty]=useState({});
  const done=()=>router.push("/history?tanggal="+date);
  const pick=async ev=>{const f=ev.target.files?.[0];if(!f)return;if(used>=LIMIT){setE(LIMMSG);ev.target.value="";return}setL(true);setE("");setR(null);try{const big=await imgTo(f,1024,.8);setImg(await imgTo(f,200,.6));setR(await call({mode:"photo",image:big.split(",")[1],mime:"image/jpeg"}));spend()}catch(x){setE(x.message)}setL(false);ev.target.value=""};
  const ai=async()=>{if(used>=LIMIT){setE(LIMMSG);return}setL(true);setE("");setR(null);try{setR(await call({mode:"food",text:txt}));spend()}catch(x){setE(x.message)}setL(false)};
  const saveAI=src=>{const ms=r.makanan;add({name:r.menu||ms.map(m=>m.nama).join(", "),desc:r.deskripsi||r.catatan,k:+r.total_kalori||0,p:sum(ms,"protein_g"),c:sum(ms,"karbo_g"),f:sum(ms,"lemak_g"),img:src==="foto"?img:"",src},date);done()};
  const list=FOODS.filter(x=>x.name.toLowerCase().includes(q.toLowerCase())).slice(0,40);
  const M=[["foto","Foto AI"],["daftar","Daftar makanan"],["teks","Ketik manual"]];
  return(<div className="page space-y-4"><div className="flex items-center justify-between"><Pill icon={Camera}>Foto makanan</Pill><Link href="/history" className="pill bg-sky">Riwayat</Link></div>
  <Card><h1 className="text-2xl font-extrabold">Scan makanan</h1><p className="font-semibold text-ink/70">1 foto = 1 menu. Pilih cara mencatat di bawah.</p><div className="mt-3"><Pill c={used>=LIMIT?"bg-rose":"bg-peach"}>Sisa {Math.max(0,LIMIT-used)}/{LIMIT} analisis AI hari ini</Pill></div>
  <div className="nb mt-4 grid grid-cols-3 gap-1 p-1">{M.map(([k,n])=><button key={k} onClick={()=>{setMode(k);setR(null);setE("")}} className={`rounded-xl px-1 py-2 text-xs font-extrabold ${mode===k?"nbs bg-mint":""}`}>{n}</button>)}</div>
  <label className="mt-4 block"><span className="lbl">Tanggal</span><input type="date" className="inp" value={date} onChange={x=>setDate(x.target.value)}/></label></Card>
  {mode==="foto"&&<><div className="grid grid-cols-2 gap-3">{[[Img,"Upload","bg-sky",false],[Camera,"Kamera","bg-mint",true]].map(([I,n,c,cam])=><label key={n} className={`nb flex cursor-pointer flex-col items-center gap-2 p-5 font-extrabold ${c} ${used>=LIMIT?"opacity-50":""}`}><I/>{n}<input type="file" accept="image/*" {...(cam?{capture:"environment"}:{})} className="hidden" onChange={pick}/></label>)}</div>
  {img&&<img src={img} alt="Foto makanan" className="nb anim-pop mx-auto max-h-56"/>}{l&&<Loading text="AI sedang menganalisis..."/>}<Err e={e}/>{r&&<Result r={r} onSave={()=>saveAI("foto")}/>}
  <Card c="bg-lilac"><p className="text-xs font-extrabold uppercase">Tips hasil akurat</p><ul className="mt-2 list-disc pl-5 text-sm font-semibold"><li>Cahaya terang, tanpa flash langsung.</li><li>Ambil dari atas, semua lauk masuk frame.</li><li>Satu foto untuk satu kali makan.</li></ul></Card></>}
  {mode==="daftar"&&<div className="swap space-y-3"><h2 className="text-3xl font-extrabold">Daftar makanan umum</h2><div className="relative"><Search size={18} className="absolute left-3 top-3.5"/><input className="inp !pl-10" placeholder="Cari makanan..." value={q} onChange={x=>setQ(x.target.value)}/></div>
  {favs.length>0&&!q&&<Card c="bg-lemon"><p className="text-xs font-extrabold uppercase">Favorit</p><div className="mt-2 flex flex-wrap gap-2">{favs.map(f=><button key={f.name} className="btn-o" onClick={()=>{add({...f,src:"daftar"},date);done()}}>{f.name} . {f.k}</button>)}</div></Card>}
  {list.map(x=><div key={x.id} className="nbs flex items-center gap-2 bg-card p-3"><span className="text-2xl">{x.emoji}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-extrabold">{x.name}</p><p className="text-xs font-semibold text-ink/60">{x.k} kkal . P{x.p} K{x.c} L{x.f}</p></div>
  <select className="nbs bg-card p-1 text-xs font-bold" value={qty[x.id]||1} onChange={v=>setQty({...qty,[x.id]:+v.target.value})}>{[.5,1,1.5,2].map(n=><option key={n} value={n}>{n}x</option>)}</select>
  <button className="btn-o !p-2" aria-label="Favorit" onClick={()=>toggleFav(x)}><Bookmark size={16}/></button>
  <button className="btn-o !bg-pri !p-2" aria-label="Tambah" onClick={()=>{const m=qty[x.id]||1;add({name:m===1?x.name:`${x.name} (${m}x)`,k:Math.round(x.k*m),p:+(x.p*m).toFixed(1),c:+(x.c*m).toFixed(1),f:+(x.f*m).toFixed(1),src:"daftar"},date);done()}}><Plus size={16}/></button></div>)}</div>}
  {mode==="teks"&&<Card><label><span className="lbl">Apa yang kamu makan?</span><input className="inp" value={txt} onChange={x=>setTxt(x.target.value)} placeholder="Contoh: nasi uduk, telur balado, tempe orek"/></label>
  <button className="btn mt-3 w-full" disabled={l||!txt.trim()||used>=LIMIT} onClick={ai}><PenLine size={18}/>{l?"Menghitung...":"Hitung kalori dengan AI"}</button><Err e={e}/>{r&&<Result r={r} onSave={()=>saveAI("teks")}/>}</Card>}</div>)}
