export type Meal = { id: string; label: string; time: string; on: boolean };
export type Rem = { on: boolean; umum: boolean; sound: boolean; meals: Meal[]; water: { on: boolean; every: number; from: string; to: string } };

export const UMUM: Meal[] = [
  { id: "sarapan", label: "Sarapan", time: "07:00", on: true },
  { id: "siang", label: "Makan siang", time: "12:30", on: true },
  { id: "camilan", label: "Camilan sore", time: "16:00", on: true },
  { id: "malam", label: "Makan malam", time: "19:00", on: true },
];
export const DEF: Rem = { on: false, umum: true, sound: true, meals: UMUM, water: { on: true, every: 2, from: "08:00", to: "20:00" } };

const mnt = (t: string) => { const [h, m] = t.split(":").map(Number); return (h || 0) * 60 + (m || 0) };
export const mealsOf = (r: Rem): Meal[] => r.umum ? UMUM.map(u => ({ ...u, on: r.meals.find(m => m.id === u.id)?.on ?? true })) : r.meals;

// semua jadwal hari ini, urut jam
export function schedule(r: Rem) {
  const out: { id: string; type: "meal" | "water"; label: string; min: number; time: string }[] = [];
  mealsOf(r).filter(m => m.on).forEach(m => out.push({ id: m.id, type: "meal", label: m.label, min: mnt(m.time), time: m.time }));
  if (r.water.on) for (let t = mnt(r.water.from); t <= mnt(r.water.to); t += r.water.every * 60) out.push({ id: "w" + t, type: "water", label: "Minum air", min: t, time: `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}` });
  return out.sort((a, b) => a.min - b.min);
}
export function nextUp(r: Rem) {
  const s = schedule(r), n = new Date(), now = n.getHours() * 60 + n.getMinutes();
  return s.find(x => x.min > now) || s[0] || null;
}

// nada dua nada lewat WebAudio
export function playChime() {
  try {
    const A = (window as any).AudioContext || (window as any).webkitAudioContext, c = new A();
    [[880, 0], [1175, .18], [1568, .36]].forEach(([f, t]) => {
      const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination);
      g.gain.setValueAtTime(0, c.currentTime + t); g.gain.linearRampToValueAtTime(.35, c.currentTime + t + .02); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + t + .5);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + .55);
    });
    setTimeout(() => c.close(), 1500);
  } catch {}
}

export async function notify(title: string, body: string, sound: boolean, fallback?: (m: string) => void) {
  if (sound) playChime();
  if ("Notification" in window && Notification.permission === "granted") {
    const o: any = { body, icon: "/icons/icon-192.png", badge: "/icons/icon-192.png", vibrate: [200, 100, 200], tag: title, renotify: true };
    try {
      const reg = await navigator.serviceWorker?.getRegistration();
      if (reg) await reg.showNotification(title, o); else new Notification(title, o);
      return;
    } catch {}
  }
  fallback?.(title);
}

export const textOf = (it: { type: string; label: string }, ml = 0, goal = 2000) =>
  it.type === "water" ? ["Waktunya minum air", `Baru ${ml} ml dari ${goal} ml. Segelas dulu yuk.`] : [`Waktunya ${it.label.toLowerCase()}`, "Foto makananmu supaya kalori dan streak tercatat."];
