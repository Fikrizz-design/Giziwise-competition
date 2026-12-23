"use client";
import { useEffect, useState } from "react";
import { Bell, BellRing, Droplets, Utensils, Volume2 } from "lucide-react";
import { Link } from "@/components/router";
import { useApp } from "@/lib/store";
import { Card, Pill } from "@/components/ui";
import { mealsOf, nextUp, notify, UMUM } from "@/lib/reminder";

const Toggle = ({ on, set, label }: any) => (
  <button onClick={() => set(!on)} role="switch" aria-checked={on} aria-label={label} className={`nbs relative h-8 w-14 shrink-0 transition-colors duration-300 ${on ? "bg-pri" : "bg-card"}`}>
    <span className={`absolute top-1 h-5 w-5 rounded-full border-2 border-line bg-[#1C1228] transition-all duration-300 ${on ? "left-8" : "left-1"}`} />
  </button>
);
const Row = ({ title, sub, children }: any) => (
  <div className="flex items-center justify-between gap-3"><div className="min-w-0"><p className="font-extrabold">{title}</p>{sub && <p className="text-xs font-semibold text-ink/60">{sub}</p>}</div>{children}</div>
);

export default function Pengingat() {
  const { rem, setRem, say } = useApp(), [perm, setPerm] = useState("default");
  useEffect(() => setPerm("Notification" in window ? Notification.permission : "unsupported"), []);
  const up = (p: any) => setRem({ ...rem, ...p });
  const ask = async () => { if (!("Notification" in window)) return "unsupported"; const r = await Notification.requestPermission(); setPerm(r); return r };
  const toggleOn = async (v: boolean) => { up({ on: v }); if (v && perm !== "granted") { const r = await ask(); if (r !== "granted") say("Izin notifikasi belum diberikan") } };
  const meals = mealsOf(rem), nx = rem.on ? nextUp(rem) : null;
  const setMeal = (id: string, p: any) => up({ meals: meals.map((m: any) => m.id === id ? { ...m, ...p } : m) });
  const setWater = (p: any) => up({ water: { ...rem.water, ...p } });

  return (
    <div className="page space-y-4">
      <div className="flex items-center justify-between"><Pill c="bg-lemon"><Bell size={14} />Pengingat</Pill><Link to="/" className="pill bg-card">Kembali</Link></div>

      <Card c="bg-lemon">
        <Row title="Aktifkan pengingat" sub={nx ? `Berikutnya: ${nx.label} · ${nx.time}` : "Pengingat makan dan minum"}><Toggle on={rem.on} set={toggleOn} label="Aktifkan pengingat" /></Row>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Pill c={perm === "granted" ? "bg-mint" : perm === "denied" ? "bg-rose" : "bg-peach"}>{perm === "granted" ? "Notifikasi diizinkan" : perm === "denied" ? "Notifikasi ditolak" : perm === "unsupported" ? "Browser tidak mendukung" : "Belum diizinkan"}</Pill>
          {perm !== "granted" && perm !== "denied" && perm !== "unsupported" && <button className="btn-o !py-2 text-xs" onClick={ask}>Izinkan notifikasi</button>}
          <button className="btn-o !py-2 text-xs" onClick={() => notify("Pengingat GiziWise", "Begini bunyi dan tampilan notifikasinya.", rem.sound, m => say("⏰ " + m))}><BellRing size={14} />Coba</button>
        </div>
        {perm === "denied" && <p className="mt-2 text-xs font-bold">Buka pengaturan situs di browser, ubah Notifikasi jadi Izinkan, lalu muat ulang.</p>}
      </Card>

      <Card>
        <div className="flex items-center gap-2"><Utensils size={20} /><h2 className="text-xl font-extrabold">Jam makan</h2></div>
        <div className="mt-3"><Row title="Ikuti jam makan umum" sub="Sarapan 07.00, siang 12.30, sore 16.00, malam 19.00"><Toggle on={rem.umum} set={(v: boolean) => up({ umum: v, meals: v ? UMUM : meals })} label="Jam makan umum" /></Row></div>
        <div className="mt-3 space-y-2">{meals.map((m: any) => (
          <div key={m.id} className={`nbs flex items-center gap-2 p-3 ${m.on ? "bg-mint" : "bg-card opacity-70"}`}>
            <span className="min-w-0 flex-1 font-extrabold">{m.label}</span>
            <input type="time" value={m.time} disabled={rem.umum} onChange={e => setMeal(m.id, { time: e.target.value })} className="inp !w-28 !py-1.5 text-center disabled:opacity-60" />
            <Toggle on={m.on} set={(v: boolean) => setMeal(m.id, { on: v })} label={m.label} />
          </div>))}</div>
      </Card>

      <Card c="bg-sky">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2"><Droplets size={20} /><h2 className="text-xl font-extrabold">Minum air</h2></div><Toggle on={rem.water.on} set={(v: boolean) => setWater({ on: v })} label="Pengingat minum" /></div>
        <p className="mt-3 text-xs font-extrabold uppercase">Ingatkan setiap</p>
        <div className="mt-1 grid grid-cols-4 gap-2">{[1, 2, 3, 4].map(h => <button key={h} onClick={() => setWater({ every: h })} className={`nbs py-2 text-sm font-extrabold ${rem.water.every === h ? "bg-pri" : "bg-card"}`}>{h} jam</button>)}</div>
        <div className="mt-3 grid grid-cols-2 gap-2">{[["Mulai", "from"], ["Selesai", "to"]].map(([l, k]) => <label key={k}><span className="text-xs font-extrabold uppercase">{l}</span><input type="time" className="inp" value={(rem.water as any)[k]} onChange={e => setWater({ [k]: e.target.value })} /></label>)}</div>
        <p className="mt-2 text-xs font-bold">Pengingat minum dilewati kalau targetmu hari ini sudah tercapai.</p>
      </Card>

      <Card><Row title="Suara notifikasi" sub="Nada singkat saat pengingat muncul"><Toggle on={rem.sound} set={(v: boolean) => up({ sound: v })} label="Suara" /></Row>
        <p className="mt-3 flex items-start gap-2 text-xs font-semibold text-ink/70"><Volume2 size={16} className="mt-0.5 shrink-0" />Pengingat berbunyi saat GiziWise terbuka atau masih berjalan di latar belakang. Kalau aplikasi ditutup total, browser bisa menghentikannya. Di iPhone, pasang dulu ke Layar Utama.</p></Card>
    </div>
  );
}
