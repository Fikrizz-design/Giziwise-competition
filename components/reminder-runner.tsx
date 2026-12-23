"use client";
import { useEffect, useRef } from "react";
import { useApp } from "@/lib/store";
import { dayKey, load } from "@/lib/lib";
import { schedule, notify, textOf } from "@/lib/reminder";

// cek jadwal tiap 20 detik; telat lebih dari 10 menit dilewati
export default function ReminderRunner() {
  const { rem, water, goalWater, say } = useApp(), ref = useRef<any>({});
  ref.current = { rem, water, goalWater, say };
  useEffect(() => {
    const tick = () => {
      const { rem, water, goalWater, say } = ref.current;
      if (!rem?.on) return;
      const n = new Date(), mins = n.getHours() * 60 + n.getMinutes(), d = dayKey(n.getTime());
      let f = load("gw_rfired", { d, ids: [] }); if (f.d !== d) f = { d, ids: [] };
      for (const it of schedule(rem)) {
        if (f.ids.includes(it.id) || mins < it.min || mins >= it.min + 10) continue;
        f.ids.push(it.id);
        const ml = water[d] || 0; if (it.type === "water" && ml >= goalWater) continue;
        const [t, b] = textOf(it, ml, goalWater); notify(t, b, rem.sound, m => say("⏰ " + m));
      }
      try { localStorage.setItem("gw_rfired", JSON.stringify(f)) } catch {}
    };
    tick(); const iv = setInterval(tick, 20000), vis = () => document.visibilityState === "visible" && tick();
    document.addEventListener("visibilitychange", vis);
    return () => { clearInterval(iv); document.removeEventListener("visibilitychange", vis) };
  }, []);
  return null;
}
