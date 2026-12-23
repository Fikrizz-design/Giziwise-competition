"use client";
import { useState, useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { Provider, useApp } from "@/lib/store";
import { Nav, Card, ProfileForm, Splash } from "@/components/ui";
import { Link } from "@/components/router";
import ReminderRunner from "@/components/reminder-runner";

function Welcome() {
  const { setProf } = useApp();
  return (
    <div className="mx-auto max-w-xl px-4 py-8"><div className="page space-y-5">
      <div className="nb relative overflow-hidden bg-lemon p-6">
        <img src="/logo.png" alt="GiziWise" className="h-20 w-20 object-contain" />
        <h1 className="mt-3 text-5xl font-extrabold leading-[1.02]">Kenali isi piringmu, capai targetmu.</h1>
        <p className="mt-3 font-bold text-ink/80">Foto makanan, hitung kalori dan makro, pantau streak harian. Isi profil dulu supaya targetmu dihitung pas.</p>
      </div>
      <Card><h2 className="mb-4 text-xl font-extrabold">Set profil</h2><ProfileForm label="Simpan dan mulai" onSave={(p: any) => setProf(p)} /></Card>
      <p className="text-center text-xs font-semibold text-ink/60">Baru? Baca <Link to="/tentang" className="underline">panduan penggunaan</Link>.</p>
    </div></div>
  );
}

function Inner({ children }: any) {
  const { prof, toast } = useApp(), path = usePathname();
  const [off, setOff] = useState(false), [ready, setReady] = useState(false);

  useEffect(() => { window.scrollTo(0, 0) }, [path]);
  useEffect(() => {
    const w = window as any; w.__bip = null;
    const a = (e: any) => { e.preventDefault(); w.__bip = e; w.dispatchEvent(new Event("gw-bip")) };
    window.addEventListener("beforeinstallprompt", a);
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") navigator.serviceWorker.register("/sw.js").catch(() => {});
    return () => window.removeEventListener("beforeinstallprompt", a);
  }, []);

  // animasi muncul bertahap saat halaman dibuka dan saat di-scroll
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(".page>*")];
    els.forEach(e => { e.style.opacity = "0" });
    if (!ready) return;
    const up = (e: Element, d: number) => e.animate([{ opacity: 0, transform: "translateY(26px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: d, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    const io = new IntersectionObserver(es => es.filter(x => x.isIntersecting).forEach(({ target: t }: any, i) => {
      io.unobserve(t); t.style.opacity = ""; up(t, i * 110);
      if (t.classList.contains("nb")) [...t.children].forEach((c, j) => up(c, i * 110 + 140 + j * 80));
    }));
    els.forEach(e => io.observe(e));
    return () => { io.disconnect(); els.forEach(e => { e.style.opacity = "" }) };
  }, [path, prof?.name, ready]);

  const splash = !off && <Splash onOut={() => setReady(true)} onDone={() => setOff(true)} />;
  if (!prof?.name) return <>{splash}<Welcome /></>;
  return (
    <>{splash}
      <main className="mx-auto max-w-xl px-4 pb-40 pt-5 md:max-w-2xl">
        {toast && <div key={toast.k} className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center"><div className="pill anim-pop bg-mint">{toast.m}</div></div>}
        {children}
      </main>
      <ReminderRunner />
      <Nav />
    </>
  );
}

export default function Shell({ children }: any) { return <Provider><Inner>{children}</Inner></Provider> }
