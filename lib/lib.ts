import { FOOD_DATABASE, ADDONS_CATALOG } from "./nutrition-db";

export const load = (k: string, d: any): any => { try { return JSON.parse(localStorage.getItem(k) as string) ?? d } catch { return d } };
export const LIMIT = 15;
export const dayKey = (t: number) => new Date(t).toLocaleDateString("sv");
export const stamp = (d: string) => new Date(d + "T" + new Date().toTimeString().slice(0, 8)).getTime();
export const isDev = (p: any) => /^alif\s+syakh$/i.test((p?.name || "").trim());

export const calc = (p: any) => {
  const bmr = Math.round(10 * p.w + 6.25 * p.h - 5 * p.a + (p.g === "m" ? 5 : -161)), tdee = Math.round(bmr * p.k);
  const kcal = Math.max(1200, tdee + p.t), pro = Math.round(p.w * 1.2), fat = Math.round(kcal * .25 / 9);
  return { bmr, tdee, kcal, pro, fat, carb: Math.max(0, Math.round((kcal - pro * 4 - fat * 9) / 4)), bmi: +(p.w / ((p.h / 100) ** 2)).toFixed(1) };
};
export const bmiLabel = (b: number) => b < 18.5 ? "Kurang" : b < 25 ? "Normal" : b < 30 ? "Berlebih" : "Obesitas";

// hari aktif = ada catatan makan atau minum air
export const streakInfo = (log: any[], water: any) => {
  const ds = new Set<string>(log.map(x => dayKey(x.t)));
  Object.entries(water || {}).forEach(([d, v]: any) => { if (v > 0) ds.add(d) });
  const lit = ds.has(dayKey(Date.now()));
  let n = 0, t = Date.now();
  if (!lit) t -= 864e5;
  while (ds.has(dayKey(t))) { n++; t -= 864e5 }
  return { n, lit };
};
export const totals = (log: any[], d: string) => {
  const l = log.filter(x => dayKey(x.t) === d), s = (k: string) => l.reduce((a, x) => a + (+x[k] || 0), 0);
  return { l, k: s("k"), p: s("p"), c: s("c"), f: s("f") };
};
export const badges = (log: any[], water: any) => {
  const sc = log.filter(x => x.src === "foto").length, st = streakInfo(log, water).n;
  return [["Langkah Pertama", "Scan 1 makanan dengan foto", sc >= 1], ["Rajin Mencatat", "Catat 10 makanan", log.length >= 10], ["3 Hari Beruntun", "Streak 3 hari", st >= 3], ["Seminggu Penuh", "Streak 7 hari", st >= 7], ["Hidrasi", "Minum 2.000 ml dalam sehari", Object.values(water).some((v: any) => v >= 2000)]] as [string, string, boolean][];
};

export function deviceId(): string {
  let d = load("gw_dev", "");
  if (!d) { d = crypto.randomUUID().replace(/-/g, "").slice(0, 16); try { localStorage.setItem("gw_dev", JSON.stringify(d)) } catch {} }
  return d;
}

export async function call(body: any) {
  let ctx = ""; const p = load("gw_prof", null);
  if (p?.w) ctx = `Profil pengguna: ${p.g === "m" ? "laki-laki" : "perempuan"}, ${p.a} tahun, ${p.w} kg, ${p.h} cm, target ${calc(p).kcal} kkal/hari.`;
  const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, ctx, device: deviceId() }) });
  const t = await r.text(); let j: any;
  try { j = JSON.parse(t) } catch { throw new Error(`Server membalas tidak valid (${r.status}).`) }
  if (!r.ok) { if (/429|rate|limit/i.test(j.error || "")) throw new Error("Batas AI per menit tercapai. Tunggu sekitar 1 menit lalu coba lagi."); throw new Error(j.error || "Gagal") }
  return j;
}

export const imgTo = (f: File, max: number, q: number): Promise<string> => new Promise((res, rej) => {
  const i = new Image();
  i.onload = () => { const s = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * s; c.height = i.height * s; c.getContext("2d")!.drawImage(i, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", q)) };
  i.onerror = () => rej(new Error("Format foto tidak didukung, coba JPG atau PNG"));
  i.src = URL.createObjectURL(f);
});

const sm = (cs: any[], k: string) => cs.reduce((s, x) => s + (+x[k] || 0), 0), r1 = (n: number) => Math.round(n * 10) / 10;
export const FOODS: any[] = [
  ...FOOD_DATABASE.map((f: any) => ({ id: f.id, name: f.name, sub: f.subtitle, emoji: "🍽️", k: Math.round(sm(f.components, "calories")), p: r1(sm(f.components, "protein")), c: r1(sm(f.components, "carbs")), f: r1(sm(f.components, "fat")) })),
  ...Object.values(ADDONS_CATALOG).map((a: any) => ({ id: a.id, name: a.name, sub: `${a.grams || 100} g`, emoji: a.emoji || "🍽️", k: Math.round(a.calories), p: a.protein, c: a.carbs, f: a.fat })),
].filter(x => Number.isFinite(x.k));
