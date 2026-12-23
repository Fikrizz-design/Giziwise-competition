"use client";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Trash2, Pencil, Bookmark, Clock, Utensils } from "lucide-react";
import { useApp } from "../components/store";
import { dayKey, totals, streakOf } from "../lib/lib";
import { Card, Pill, Tile, Prog, Macro, FireStreak } from "../components/ui";
export default function Riwayat(){
  const{log,setLog,toggleFav,favs,target:t}=useApp();const sp=useSearchParams(),router=useRouter();const setSp=(q:any)=>router.replace("/history?"+new URLSearchParams(q),{scroll:false});const d=sp.get("tanggal")||dayKey(Date.now()),td=totals(log,d),pct=Math.round(td.k/t.kcal*100);
  const edit=x=>{const v=prompt("Kalori baru untuk "+x.name,x.k);if(v!==null&&+v>=0&&v!=="")setLog(log.map(y=>y.id===x.id?{...y,k:+v}:y))};
  return(<div className="page space-y-4"><div className="flex items-center justify-between"><Pill icon={Utensils}>Riwayat</Pill><Link href="/foto" className="pill bg-pri text-[#14110F]">Snap</Link></div>
  <Card><label><span className="lbl">Tanggal</span><input type="date" className="inp" value={d} onChange={e=>e.target.value&&setSp({tanggal:e.target.value})}/></label>
  <div className="mt-4 grid grid-cols-3 gap-3"><Tile c="bg-mint" v={td.k} l="Total kkal"/><Tile c="bg-lilac" v={t.kcal} l="Target"/><Tile c="bg-peach" v={t.kcal-td.k} l="Sisa"/></div>
  <div className="mt-4"><Prog v={td.k} max={t.kcal} color={td.k>t.kcal?"bg-rose":"bg-pri"}/><div className="mt-2 flex justify-between text-xs font-extrabold uppercase"><span>{pct}% . {pct>=90?"Memenuhi":"Belum memenuhi"}</span><span className="flex items-center gap-1"><FireStreak n={streakOf(log)} size={16} lite/>{streakOf(log)} streak</span></div></div><div className="mt-4"><Macro p={td.p} c={td.c} f={td.f} t={t}/></div></Card>
  <Card><h2 className="font-extrabold uppercase">Makanan hari ini . {td.l.length} menu</h2>
  {td.l.length===0&&<p className="mt-3 font-semibold text-ink/60">Belum ada catatan di tanggal ini.</p>}
  <div className="mt-3 space-y-3">{td.l.map((x,i)=><div key={x.id} style={{animationDelay:`${i*70}ms`}} className="nb anim-rise overflow-hidden bg-card">{x.img&&<img src={x.img} alt={x.name} className="h-36 w-full border-b-2 border-line object-cover"/>}
  <div className="p-3"><div className="flex items-start justify-between gap-2"><p className="font-extrabold">{x.name||x.r}</p><Pill icon={Clock} c="bg-lilac">{new Date(x.t).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})}</Pill></div>
  {x.desc&&<p className="mt-1 text-sm font-semibold text-ink/60">{x.desc}</p>}
  <div className="mt-2 flex items-center justify-between"><p className="text-2xl font-extrabold">{x.k}<span className="text-sm font-bold text-ink/60"> kalori</span></p>
  <div className="flex gap-2"><button className={`btn-o !p-2 ${favs.some(f=>f.name===x.name)?"!bg-lemon":""}`} onClick={()=>toggleFav(x)} aria-label="Favorit"><Bookmark size={16}/></button><button className="btn-o !p-2" onClick={()=>edit(x)} aria-label="Edit"><Pencil size={16}/></button><button className="btn-o !bg-rose !p-2" onClick={()=>confirm("Hapus catatan ini?")&&setLog(log.filter(y=>y.id!==x.id))} aria-label="Hapus"><Trash2 size={16}/></button></div></div></div></div>)}</div></Card></div>)}
