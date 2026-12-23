"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { DEF } from "./reminder";
import { load, calc, stamp, dayKey, deviceId, isDev } from "./lib";

const C = createContext<any>(null);
export const useApp = () => useContext(C);
const save = (k: string, v: any) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };

export function Provider({ children }: any) {
  const [prof, setProfS] = useState(() => load("gw_prof", null)), [log, setLog] = useState(() => load("gw_log", [])), [water, setWater] = useState(() => load("gw_water", {})), [favs, setFavs] = useState(() => load("gw_favs", [])), [wlog, setWlog] = useState(() => load("gw_wlog", []));
  const [goalWater, setGoalWater] = useState(() => load("gw_wgoal", 2000)), [theme, setThemeS] = useState(() => { try { return localStorage.getItem("gw_theme") || "light" } catch { return "light" } });
  const [q, setQ] = useState(() => load("gw_quota", { d: "", n: 0 })), [toast, setToast] = useState<any>(null), [synced, setSynced] = useState(0);
  const [scale, setScaleS] = useState<number>(() => load("gw_scale", 100)), [auto, setAutoS] = useState<boolean>(() => load("gw_auto", true));
  const [rem, setRemS] = useState<any>(() => { const r = load("gw_rem", null); return r ? { ...DEF, ...r, water: { ...DEF.water, ...r.water } } : DEF });
  const setRem = (v: any) => { setRemS(v); save("gw_rem", v) };
  const tm = useRef<any>(), dev = isDev(prof), used = q.d === dayKey(Date.now()) ? q.n : 0;

  const setProf = (p: any) => {
    setProfS(p);
    if (!p?.w) return;
    setWlog((l: any[]) => {
      const d = dayKey(Date.now()), last = l[l.length - 1];
      if (last?.d === d) return [...l.slice(0, -1), { d, w: p.w }];
      if (last?.w === p.w) return l;
      return [...l, { d, w: p.w }].slice(-120);
    });
  };
  useEffect(() => { if (prof?.w && !wlog.length) setWlog([{ d: dayKey(Date.now()), w: prof.w }]) }, []);
  useEffect(() => { [["gw_prof", prof], ["gw_log", log], ["gw_water", water], ["gw_favs", favs], ["gw_wlog", wlog], ["gw_wgoal", goalWater]].forEach(([k, v]: any) => save(k, v)) }, [prof, log, water, favs, wlog, goalWater]);

  const setTheme = (t: string) => { setThemeS(t); try { localStorage.setItem("gw_theme", t) } catch {} };
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const ap = () => {
      const d = theme === "dark" || theme === "glass" || (theme === "auto" && mq.matches), h = document.documentElement;
      h.classList.toggle("dark", d); h.classList.toggle("glass", theme === "glass");
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", d ? "#160F25" : "#FFF4E4");
    };
    ap(); mq.addEventListener?.("change", ap);
    return () => mq.removeEventListener?.("change", ap);
  }, [theme]);

  useEffect(() => { document.documentElement.style.fontSize = scale + "%" }, [scale]);
  const setScale = (v: number) => { setScaleS(v); save("gw_scale", v) };
  const setAuto = (v: boolean) => { setAutoS(v); save("gw_auto", v) };

  const spend = () => { if (dev) return; const d = dayKey(Date.now()), v = { d, n: (q.d === d ? q.n : 0) + 1 }; setQ(v); save("gw_quota", v) };
  const say = (m: string) => { setToast({ m, k: Date.now() }); clearTimeout(tm.current); tm.current = setTimeout(() => setToast(null), 1800) };
  const add = (e: any, d = dayKey(Date.now())) => { say("Tersimpan di riwayat"); setLog((l: any[]) => [{ id: crypto.randomUUID(), t: stamp(d), ...e }, ...l].sort((a, b) => b.t - a.t).slice(0, 500)) };
  const toggleFav = (x: any) => { say(favs.some((y: any) => y.name === x.name) ? "Dihapus dari favorit" : "Ditambah ke favorit"); setFavs((f: any[]) => f.some(y => y.name === x.name) ? f.filter(y => y.name !== x.name) : [{ name: x.name, k: x.k, p: x.p, c: x.c, f: x.f }, ...f]) };

  // cadangan ke Supabase lewat /api/sync (foto thumbnail tidak ikut)
  const snap = () => ({ prof, water, favs, wlog, goalWater, log: log.map(({ img, ...r }: any) => r) });
  const push = async () => {
    try { const r = await fetch("/api/sync", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ device: deviceId(), data: snap() }) }); const j = await r.json(); if (j.ok) setSynced(Date.now()); return !!j.ok } catch { return false }
  };
  useEffect(() => { if (!auto || !prof?.name) return; const t = setTimeout(push, 3000); return () => clearTimeout(t) }, [auto, prof, log, water, favs, wlog, goalWater]);
  const restore = async (code: string) => {
    try {
      const j = await (await fetch("/api/sync?device=" + encodeURIComponent(code.trim()))).json();
      if (!j.ok || !j.data) return false;
      const d = j.data; setProfS(d.prof); setLog(d.log || []); setWater(d.water || {}); setFavs(d.favs || []); setWlog(d.wlog || []); setGoalWater(d.goalWater || 2000);
      save("gw_dev", code.trim()); return true;
    } catch { return false }
  };

  return <C.Provider value={{ used, spend, dev, toast, say, prof, setProf, log, setLog, water, setWater, favs, setFavs, wlog, setWlog, toggleFav, add, theme, setTheme, goalWater, setGoalWater, target: prof?.w ? calc(prof) : null, synced, push, restore, scale, setScale, auto, setAuto, rem, setRem }}>{children}</C.Provider>;
}
