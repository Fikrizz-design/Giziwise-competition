"use client";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Droplets, Info, X, Trophy, Camera, Settings, Check, Headset, Scale, Ruler, ArrowUp, ArrowDown, Minus, Bell, ChevronRight } from "lucide-react";
import { Link } from "@/components/router";
import Banner from "@/components/banner";
import { useApp } from "@/lib/store";
import { nextUp } from "@/lib/reminder";
import { dayKey, totals, streakInfo, badges, calc, bmiLabel } from "@/lib/lib";
import { Card, Pill, Tile, Prog, Macro, ProfileForm, FireStreak, Count } from "@/components/ui";

function BodyCard() {
  const { prof, setProf, wlog, say } = useApp(), [v, setV] = useState("");
  const bm = calc(prof), last = wlog[wlog.length - 1], prev = wlog.length > 1 ? wlog[wlog.length - 2] : null;
  const diff = prev ? +(last.w - prev.w).toFixed(1) : 0, Ar = diff > 0 ? ArrowUp : diff < 0 ? ArrowDown : Minus;
  const col = diff > 0 ? "text-[#15803d] dark:text-[#4ade80]" : diff < 0 ? "text-[#dc2626] dark:text-[#fb7185]" : "text-ink/50";
  const pts = wlog.slice(-8).map((x: any) => x.w), mn = Math.min(...pts), mx = Math.max(...pts, mn + 1);
  const line = pts.map((w: number, i: number) => `${pts.length > 1 ? i / (pts.length - 1) * 100 : 50},${26 - (w - mn) / (mx - mn) * 22}`).join(" ");
  const save = () => { if (+v > 20 && +v < 300) { setProf({ ...prof, w: +v }); setV(""); say("Berat badan dicatat") } };
  return (
    <Card><div className="flex items-center justify-between"><h2 className="text-xl font-extrabold">Tubuhmu</h2><Pill c="bg-lilac">BMI {bm.bmi} · {bmiLabel(bm.bmi)}</Pill></div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="nbs bg-mint p-3"><div className="flex items-center gap-2 text-xs font-extrabold uppercase"><Scale size={16} />Berat badan</div>
          <p className="mt-1 flex items-baseline gap-1 text-3xl font-extrabold">{prof.w}<span className="text-sm">kg</span>
            <span className={`ml-1 inline-flex items-center text-sm font-extrabold ${col}`} title="Dibanding catatan sebelumnya"><Ar size={18} strokeWidth={3} />{diff !== 0 && Math.abs(diff)}</span></p></div>
        <div className="nbs bg-sky p-3"><div className="flex items-center gap-2 text-xs font-extrabold uppercase"><Ruler size={16} />Tinggi badan</div>
          <p className="mt-1 text-3xl font-extrabold">{prof.h}<span className="text-sm"> cm</span></p></div>
      </div>
      {pts.length > 1 && <svg viewBox="0 0 100 28" className="mt-3 h-12 w-full" preserveAspectRatio="none" aria-label="Tren berat badan"><polyline points={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>}
      <div className="mt-3 flex gap-2"><input className="inp" type="number" step="0.1" inputMode="decimal" value={v} onChange={e => setV(e.target.value)} placeholder="Catat berat hari ini (kg)" /><button className="btn" onClick={save} disabled={!v}>Simpan</button></div>
      <p className="mt-2 text-xs font-bold text-ink/60">BMR {bm.bmr} kkal · TDEE {bm.tdee} kkal. Panah hijau = naik, merah = turun.</p></Card>
  );
}

export default function Home() {
  const { prof, setProf, log, water, setWater, goalWater: gw, target: t, rem } = useApp(), [open, setOpen] = useState(false), [closing, setClosing] = useState(false);
  const tutup = () => { setClosing(true); setTimeout(() => { setOpen(false); setClosing(false) }, 240) };
  const d = dayKey(Date.now()), td = totals(log, d), wt = water[d] || 0, pct = Math.round(td.k / t.kcal * 100), st = streakInfo(log, water), bd = badges(log, water);
  const misi: [string, number, number, string][] = [["Catat 3 kali makan", td.l.length, 3, "kali"], ["Minum " + gw.toLocaleString("id-ID") + " ml air", wt, gw, "ml"], ["Scan 1 makanan pakai foto", td.l.filter((x: any) => x.src === "foto").length, 1, "scan"]];
  const msg = st.lit ? (st.n < 7 ? "Api menyala hari ini. Catat lagi besok supaya tidak padam." : "Apimu menyala hebat! Pertahankan streak-mu.") : st.n > 0 ? `Apimu padam. Kirim foto makananmu atau minum air untuk menyalakannya lagi, jangan putus ${st.n} hari!` : "Kirim foto makanan atau minum air untuk menyalakan api streak.";
  return (
    <div className="page space-y-5">
      <div className="flex items-center justify-between gap-2"><div className="flex min-w-0 items-center gap-3"><button onClick={() => setOpen(true)} className="nb hd grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-lilac text-2xl font-extrabold" aria-label="Profil">{prof.name[0].toUpperCase()}</button><div className="min-w-0"><p className="text-xs font-extrabold uppercase text-ink/60">Halo,</p><h1 className="truncate text-3xl font-extrabold leading-none">{prof.name}</h1></div></div>
        <div className="flex shrink-0 gap-2"><Link to="/kontak" className="nbs grid h-11 w-11 place-items-center bg-lemon" aria-label="Contact CS"><Headset size={20} /></Link><Link to="/pengaturan" className="nbs grid h-11 w-11 place-items-center bg-card" aria-label="Pengaturan"><Settings size={20} /></Link><Link to="/tentang" className="nbs grid h-11 w-11 place-items-center bg-card" aria-label="Panduan"><Info size={20} /></Link></div></div>
      <Banner left={t.kcal - td.k} pct={pct} />
      <Link to="/pengingat" className="nb flex items-center gap-3 bg-lemon p-4 transition-transform duration-300 active:scale-95">
        <span className="nbs grid h-12 w-12 shrink-0 place-items-center bg-card"><Bell size={24} /></span>
        <span className="min-w-0 flex-1"><b className="block text-lg leading-tight">Atur waktu makan</b><span className="text-sm font-semibold">{rem.on && nextUp(rem) ? `Berikutnya: ${nextUp(rem)!.label} · ${nextUp(rem)!.time}` : "Pengingat makan dan minum, belum aktif"}</span></span>
        <ChevronRight size={22} />
      </Link>
      <BodyCard />
      <Card c="bg-acc"><div className="flex items-center justify-between"><h2 className="text-3xl font-extrabold">Kalori hari ini</h2><Pill c="bg-mint">{pct}%</Pill></div>
        <div className="mt-4 grid grid-cols-3 gap-3"><Tile c="bg-mint" v={td.k} l="Total kkal" /><Tile c="bg-lilac" v={t.kcal} l="Target" /><Tile c="bg-peach" v={t.kcal - td.k} l="Sisa" /></div>
        <div className="mt-4"><Prog v={td.k} max={t.kcal} color={td.k > t.kcal ? "bg-rose" : "bg-pri"} /><p className="mt-2 text-xs font-extrabold uppercase">{td.k > t.kcal ? "Melebihi target" : pct >= 90 ? "Target terpenuhi" : "Belum memenuhi"}</p></div>
        <div className="mt-4"><Macro p={td.p} c={td.c} f={td.f} t={t} /></div>
        <Link to="/foto" className="btn mt-5 w-full !bg-lemon"><Camera size={20} />Snap makananmu</Link></Card>
      <div className="nb inv relative p-5"><div className="flex items-center justify-between gap-3"><div className="flex items-center gap-4"><FireStreak n={st.n} on={st.lit} size={66} /><div><p className="hd text-6xl font-extrabold leading-none"><Count v={st.n} /></p><p className="mt-1 text-xs font-extrabold uppercase tracking-wider opacity-80">hari streak</p></div></div><Pill c={st.lit ? "bg-lemon" : "bg-rose"} a="rotate-3">{st.lit ? "Menyala" : "Padam"}</Pill></div>
        <p className="mt-4 text-sm font-bold opacity-80">{msg}</p></div>
      <Card><div className="flex items-center justify-between"><h2 className="text-xl font-extrabold">Misi hari ini</h2><Pill c="bg-lemon">{misi.filter(m => m[1] >= m[2]).length}/3 selesai</Pill></div>
        <div className="mt-3 space-y-2">{misi.map(([n, v, m, u]) => <div key={n} className={`nbs p-3 transition-colors duration-300 ${v >= m ? "bg-mint" : "bg-card"}`}><div className="flex items-center justify-between gap-2 text-sm font-bold"><span className="flex items-center gap-2">{v >= m && <Check size={16} strokeWidth={3} />}{n}</span><span className="whitespace-nowrap">{Math.min(v, m)}/{m} {u}</span></div><div className="mt-2"><Prog v={v} max={m} /></div></div>)}</div></Card>
      <Card c="bg-sky"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><Droplets size={28} /><div><p className="font-extrabold uppercase">Air minum</p><p className="text-sm font-semibold">{wt} ml dari {gw.toLocaleString("id-ID")} ml</p></div></div>
        <div className="flex gap-2"><button className="btn-o" onClick={() => setWater({ ...water, [d]: Math.max(0, wt - 250) })}>-</button><button className="btn-o !bg-pri" onClick={() => setWater({ ...water, [d]: wt + 250 })}>+250 ml</button></div></div></Card>
      <Card><div className="flex items-center gap-2"><Trophy size={22} /><h2 className="text-xl font-extrabold">Lencana</h2></div><div className="mt-3 grid grid-cols-2 gap-2">{bd.map(([n, s, ok]) => <div key={n} className={`nbs p-3 ${ok ? "bg-lemon" : "bg-card opacity-50"}`}><p className="text-sm font-extrabold">{n}</p><p className="text-xs font-semibold">{s}</p></div>)}</div></Card>
      <Link to="/kontak" className="nb flex items-center gap-3 bg-mint p-5 transition-transform duration-300 active:scale-95"><Headset size={28} /><span><b className="block text-lg">Ada masalah atau saran?</b><span className="text-sm font-semibold">Chat CS lewat WhatsApp</span></span></Link>
      {open && createPortal(<div className={`${closing ? "closing" : ""} anim-fade fixed inset-0 z-50 grid place-items-center bg-black/60 p-4`}><div className="nb anim-pop max-h-[90vh] w-full max-w-md overflow-y-auto bg-card p-5"><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-extrabold">Profil</h2><button onClick={tutup} className="nbs grid h-9 w-9 place-items-center bg-rose" aria-label="Tutup"><X size={18} /></button></div><ProfileForm init={prof} label="Simpan data diri" onSave={(p: any) => { setProf(p); tutup() }} /><p className="mt-3 text-center text-xs font-semibold text-ink/60">Target kalori dihitung ulang dari data terbaru.</p></div></div>, document.body)}
    </div>
  );
}
