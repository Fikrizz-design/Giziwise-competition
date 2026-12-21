import { useState } from "react";
import { Link } from "react-router-dom";
import { Flame, Droplets, Info, X, Trophy, Camera } from "lucide-react";
import { useApp } from "../store.jsx";
import { dayKey, totals, streakOf, badges, calc, bmiLabel } from "../lib.js";
import { Card, Pill, Tile, Prog, Macro, ProfileForm } from "../ui.jsx";
export default function Home(){
  const{prof,setProf,log,water,setWater,target:t}=useApp();const[open,setOpen]=useState(false);
  const d=dayKey(Date.now()),td=totals(log,d),wt=water[d]||0,pct=Math.round(td.k/t.kcal*100),st=streakOf(log),bd=badges(log,water);
  const misi=[["Catat 3 kali makan",td.l.length,3,"kali"],["Minum 2.000 ml air",wt,2000,"ml"],["Scan 1 makanan pakai foto",td.l.filter(x=>x.src==="foto").length,1,"scan"]];
  return(<div className="space-y-5">
  <div className="flex items-center justify-between"><div className="flex items-center gap-3"><button onClick={()=>setOpen(true)} className="nb grid h-12 w-12 place-items-center bg-sky text-xl font-extrabold">{prof.name[0].toUpperCase()}</button><div><p className="text-xs font-bold uppercase text-ink/60">Halo,</p><p className="text-lg font-extrabold leading-tight">{prof.name}</p></div></div>
  <Link to="/tentang" className="nb grid h-11 w-11 place-items-center bg-white" aria-label="Tentang"><Info size={20}/></Link></div>
  <Card><div className="flex items-center justify-between"><Pill icon={Flame} c="bg-peach">{st} hari streak</Pill><Pill c="bg-lilac">Target {t.kcal} kkal</Pill></div>
  <div className="mt-4 grid grid-cols-3 gap-3"><Tile c="bg-mint" v={td.k} l="Total kkal"/><Tile c="bg-lilac" v={t.kcal} l="Target"/><Tile c="bg-peach" v={t.kcal-td.k} l="Sisa"/></div>
  <div className="mt-4"><Prog v={td.k} max={t.kcal} color={td.k>t.kcal?"bg-rose":"bg-pri"}/><p className="mt-2 text-xs font-extrabold uppercase">{pct}% . {td.k>t.kcal?"Melebihi target":pct>=90?"Target terpenuhi":"Belum memenuhi"}</p></div>
  <div className="mt-4"><Macro p={td.p} c={td.c} f={td.f} t={t}/></div>
  <Link to="/foto" className="btn mt-5 w-full"><Camera size={20}/>Snap makananmu</Link></Card>
  <Card><div className="flex items-center justify-between"><h2 className="font-extrabold uppercase">Misi hari ini</h2><Pill c="bg-mint">{misi.filter(m=>m[1]>=m[2]).length}/3 selesai</Pill></div>
  <div className="mt-3 space-y-2">{misi.map(([n,v,m,u])=><div key={n} className={`nbs p-3 ${v>=m?"bg-mint":"bg-white"}`}><div className="flex justify-between text-sm font-bold"><span>{n}</span><span>{Math.min(v,m)}/{m} {u}</span></div><div className="mt-2"><Prog v={v} max={m}/></div></div>)}</div></Card>
  <Card c="bg-sky"><div className="flex items-center justify-between"><div className="flex items-center gap-2"><Droplets/><div><p className="font-extrabold uppercase">Air minum</p><p className="text-sm font-semibold">{wt} ml dari 2.000 ml</p></div></div>
  <div className="flex gap-2"><button className="btn-o" onClick={()=>setWater({...water,[d]:Math.max(0,wt-250)})}>-</button><button className="btn-o !bg-pri !text-white" onClick={()=>setWater({...water,[d]:wt+250})}>+250 ml</button></div></div></Card>
  <Card><div className="flex items-center gap-2"><Trophy size={20}/><h2 className="font-extrabold uppercase">Lencana</h2></div><div className="mt-3 grid grid-cols-2 gap-2">{bd.map(([n,s,ok])=><div key={n} className={`nbs p-3 ${ok?"bg-lemon":"bg-white opacity-50"}`}><p className="text-sm font-extrabold">{n}</p><p className="text-xs font-semibold">{s}</p></div>)}</div></Card>
  <Card c="bg-lilac"><p className="text-xs font-extrabold uppercase">Tubuhmu</p><p className="mt-1 font-bold">BMI {calc(prof).bmi} ({bmiLabel(calc(prof).bmi)}), BMR {calc(prof).bmr} kkal, TDEE {calc(prof).tdee} kkal</p></Card>
  {open&&<div className="fixed inset-0 z-30 grid place-items-center bg-ink/60 p-4"><div className="nb max-h-[90vh] w-full max-w-md overflow-y-auto bg-white p-5"><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-extrabold">Profil</h2><button onClick={()=>setOpen(false)} className="nbs grid h-9 w-9 place-items-center bg-rose" aria-label="Tutup"><X size={18}/></button></div><ProfileForm init={prof} label="Simpan data diri" onSave={p=>{setProf(p);setOpen(false)}}/><p className="mt-3 text-center text-xs font-semibold text-ink/60">Target kalori dihitung ulang dari data terbaru.</p></div></div>}</div>)}
