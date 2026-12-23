import Link from "next/link";
import { Camera, MessageCircle, Flame, Wallet, Repeat, BarChart3, Cloud, ArrowRight, Check } from "lucide-react";
import Reveal from "@/components/reveal";
import { Plate } from "@/components/banner";

const FITUR = [
  [Camera, "Foto makanan, gizi langsung ketahuan", "AI vision membaca foto piringmu lalu menghitung kalori, protein, karbo, dan lemak per bahan.", "bg-sky"],
  [MessageCircle, "Tanya ahli gizi AI", "Chatbot yang paham profil tubuhmu dan makanan lokal Indonesia, termasuk khas NTB.", "bg-mint"],
  [Wallet, "Rencana makan sesuai budget", "Masukkan uang harian dan jumlah orang, AI menyusun menu murah yang tetap bergizi.", "bg-lemon"],
  [Repeat, "Ganti menu jadi lebih sehat", "Ketik menu favoritmu, AI memberi tiga pengganti yang lebih ringan di kantong dan kalori.", "bg-peach"],
  [Flame, "Streak dan misi harian", "Api streak menyala saat kamu mencatat makan atau minum air. Tidak mencatat, api padam.", "bg-rose"],
  [BarChart3, "Pantau berat dan kalori", "Catat berat badan, lihat panah naik atau turun, dan statistik 7 atau 30 hari.", "bg-lilac"],
] as const;
const LANGKAH = [["1", "Isi profil", "Usia, berat, tinggi, dan tujuanmu. Target kalori dihitung otomatis."], ["2", "Foto atau ketik makananmu", "Cukup satu foto per menu. AI menganalisis dalam hitungan detik."], ["3", "Simpan dan pantau", "Lihat sisa kalori, streak, dan statistik di Beranda."]];
const TECH = ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Groq AI", "Vercel"];

export default function Landing() {
  return (
    <div className="lp bg-bg text-ink">
      <header className="lp-wrap flex items-center justify-between py-5">
        <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold"><img src="/logo.png" alt="" className="h-10 w-10 object-contain" />GiziWise</Link>
        <nav className="flex items-center gap-2 text-sm font-extrabold">
          <a href="#fitur" className="hidden px-3 py-2 sm:block">Fitur</a><a href="#cara" className="hidden px-3 py-2 sm:block">Cara pakai</a>
          <Link href="/app" className="btn !py-2.5">Buka aplikasi</Link>
        </nav>
      </header>

      <section className="lp-wrap grid items-center gap-10 py-10 md:grid-cols-2 md:py-16">
        <Reveal>
          <span className="pill bg-lemon">Vibe Coding & AI Web Innovation Challenge 2026</span>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] md:text-6xl">Kenali isi piringmu, capai targetmu.</h1>
          <p className="mt-4 max-w-md text-lg font-semibold text-ink/75">Asisten gizi berbasis AI untuk makanan sehari-hari Indonesia. Foto makananmu, dapatkan kalori dan makro, lalu jaga kebiasaan sehat setiap hari.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/app" className="btn">Mulai gratis <ArrowRight size={18} /></Link><a href="#cara" className="btn-o">Lihat cara pakai</a></div>
        </Reveal>
        <Reveal delay={150} className="lp-hero-card">
          <div className="nb relative overflow-hidden bg-acc p-6">
            <Plate className="absolute -right-16 -top-10 w-56 opacity-95" />
            <p className="relative text-xs font-extrabold uppercase">Contoh tampilan hasil</p>
            <h2 className="relative mt-2 max-w-[60%] text-3xl font-extrabold leading-tight">Nasi Goreng Spesial</h2>
            <p className="relative mt-3 text-5xl font-extrabold">681<span className="text-base"> kkal</span></p>
            <div className="relative mt-4 grid grid-cols-3 gap-2 text-center text-xs font-extrabold">{[["Protein", "26g", "bg-mint"], ["Karbo", "74g", "bg-peach"], ["Lemak", "29g", "bg-rose"]].map(([a, b, c]) => <div key={a} className={`nbs p-2 ${c}`}><b className="text-lg">{b}</b><div className="uppercase">{a}</div></div>)}</div>
          </div>
        </Reveal>
      </section>

      <section className="lp-wrap py-10">
        <Reveal className="nb grid gap-6 bg-ink p-8 text-bg md:grid-cols-2">
          <div><p className="text-xs font-extrabold uppercase text-lemon">Masalah</p><h2 className="mt-2 text-3xl font-extrabold">Menghitung gizi itu ribet, dan makanan kita tidak ada di aplikasi luar negeri.</h2></div>
          <div><p className="text-xs font-extrabold uppercase text-[#BEF264]">Solusi</p><p className="mt-2 font-semibold opacity-90">GiziWise memahami nasi, tempe, plecing kangkung, sampai ayam taliwang. AI membaca foto, menghitung porsi, dan memberi saran hemat sesuai budget harianmu.</p></div>
        </Reveal>
      </section>

      <section id="fitur" className="lp-wrap py-12">
        <Reveal><h2 className="text-4xl font-extrabold">Fitur utama</h2><p className="mt-2 font-semibold text-ink/70">Semua fitur AI terhubung ke model sungguhan, bukan simulasi.</p></Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FITUR.map(([I, t, d, c], i) => <Reveal key={t} delay={i * 80} className={`nb p-5 ${c}`}><I size={30} /><h3 className="mt-3 text-xl font-extrabold leading-tight">{t}</h3><p className="mt-2 text-sm font-semibold">{d}</p></Reveal>)}
        </div>
      </section>

      <section id="cara" className="lp-wrap py-12">
        <Reveal><h2 className="text-4xl font-extrabold">Cara pakai</h2></Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {LANGKAH.map(([n, t, d], i) => <Reveal key={n} delay={i * 100} className="nb bg-card p-5"><b className="hd grid h-12 w-12 place-items-center rounded-full border-[3px] border-line bg-pri text-2xl text-[#1C1228]">{n}</b><h3 className="mt-3 text-xl font-extrabold">{t}</h3><p className="mt-1 text-sm font-semibold text-ink/70">{d}</p></Reveal>)}
        </div>
        <Reveal className="nb mt-6 bg-mint p-5"><ul className="grid gap-2 text-sm font-bold sm:grid-cols-2">{["Bisa dipakai di HP maupun desktop", "Data tersimpan di perangkat dan dicadangkan ke Supabase", "Bisa dipasang seperti aplikasi (PWA)", "Tanpa login, langsung pakai"].map(x => <li key={x} className="flex gap-2"><Check size={18} strokeWidth={3} />{x}</li>)}</ul></Reveal>
      </section>

      <section className="lp-wrap py-12">
        <Reveal className="nb bg-lilac p-6"><p className="flex items-center gap-2 text-xs font-extrabold uppercase"><Cloud size={16} />Teknologi</p>
          <div className="mt-3 flex flex-wrap gap-2">{TECH.map(t => <span key={t} className="pill bg-card">{t}</span>)}</div></Reveal>
      </section>

      <section className="lp-wrap pb-16">
        <Reveal className="nb bg-lemon p-8 text-center"><h2 className="text-4xl font-extrabold">Siap makan lebih sadar?</h2><Link href="/app" className="btn mt-5 inline-flex">Buka GiziWise <ArrowRight size={18} /></Link></Reveal>
      </section>

      <footer className="border-t-[3px] border-line py-6 text-center text-sm font-bold">
        <p>Tim vardes: Fikri, Wahyu, Nazril</p>
        <p className="mt-1"><a className="underline" href="https://wa.me/6285726893424" target="_blank" rel="noreferrer">Hubungi CS di WhatsApp</a></p>
        <p className="mt-2 text-xs font-semibold text-ink/60">Angka gizi adalah perkiraan AI, bukan pengganti saran dokter atau ahli gizi.</p>
      </footer>
    </div>
  );
}
