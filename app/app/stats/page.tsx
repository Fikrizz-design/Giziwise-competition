"use client";
import { useState } from "react";
import { useApp } from "@/lib/store";
import { dayKey, totals, streakInfo } from "@/lib/lib";
import { Card, Pill, Tile } from "@/components/ui";
export default function Stats(){
  const{log,water,target:t}=useApp();const[n,setN]=useState(7);
  const days=[...Array(n)].map((_,i)=>{const d=dayKey(Date.now()-(n-1-i)*864e5);return{d,...totals(log,d)}}),tot=days.reduce((s,x)=>s+x.k,0),act=days.filter(x=>x.k>0),ok=days.filter(x=>x.k>=t.kcal*.9&&x.k<=t.kcal*1.1).length,mx=Math.max(t.kcal,...days.map(x=>x.k)),avg=k=>act.length?Math.round(act.reduce((s,x)=>s+x[k],0)/act.length):0;
  return(<div className="page space-y-4"><div className="flex items-center justify-between"><Pill>Statistik</Pill><Pill c="bg-card">Target {t.kcal} kkal</Pill></div>
  <div className="nb grid grid-cols-2 gap-1 bg-card p-1">{[7,30].map(x=><button key={x} onClick={()=>setN(x)} className={`rounded-xl py-2 text-sm font-extrabold ${n===x?"nbs bg-ink text-bg":""}`}>{x} HARI</button>)}</div>
  <div className="grid grid-cols-2 gap-3"><Tile c="bg-mint" v={avg("k")} l="Rata-rata kkal"/><Tile c="bg-lilac" v={tot} l="Total kkal"/><Tile c="bg-sky" v={`${act.length}/${n}`} l={`${ok} memenuhi`}/><Tile c="bg-peach" v={streakInfo(log,water).n} l="Streak"/></div>
  <Card><h2 className="font-extrabold uppercase">Asupan harian</h2><div className="relative mt-4 flex h-40 items-end gap-[3px] border-b-2 border-line"><div className="absolute left-0 right-0 border-t-2 border-dashed border-line/50" style={{bottom:`${t.kcal/mx*100}%`}}/>
  {days.map(x=><div key={x.d} className={`flex-1 rounded-t border-2 border-line ${x.k>t.kcal?"bg-rose":"bg-pri"}`} style={{transformOrigin:"bottom",animation:"rise .6s both",height:`${x.k/mx*100}%`,minHeight:x.k?4:0}} title={`${x.d}: ${x.k} kkal`}/>)}</div>
  <div className="mt-1 flex justify-between text-[10px] font-bold text-ink/60"><span>{days[0].d.slice(5)}</span><span>{days[n-1].d.slice(5)}</span></div><p className="mt-2 text-xs font-semibold text-ink/60">Garis putus-putus = target harian.</p></Card>
  <Card c="bg-lemon"><h2 className="font-extrabold uppercase">Rata-rata makro (hari tercatat)</h2><div className="mt-3 grid grid-cols-3 gap-2 text-center">{[["Protein","p",t.pro],["Karbo","c",t.carb],["Lemak","f",t.fat]].map(([a,k,m])=><div key={a} className="nbs bg-card p-2"><b className="text-lg">{avg(k)}g</b><div className="text-[10px] font-bold uppercase">{a} / {m}g</div></div>)}</div></Card></div>)}
