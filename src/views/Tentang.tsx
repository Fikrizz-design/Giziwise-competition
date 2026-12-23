"use client";
import Link from "next/link";

import { Card, Pill } from "../components/ui";
const G=[["Set profil","Isi data tubuh sekali, target kalori dan makro dihitung otomatis."],["Foto atau ketik","Foto makanan, pilih dari daftar, atau ketik manual. AI menghitung gizinya."],["Simpan ke riwayat","Pilih tanggal, edit atau hapus kapan saja. Progres tersimpan di perangkat."],["Pantau","Lihat streak, misi harian, lencana, dan statistik 7 atau 30 hari."]];
export default function Tentang(){return(<div className="page space-y-4"><div className="flex items-center justify-between"><Pill>Tentang</Pill><Link href="/" className="pill bg-card">Kembali</Link></div>
<Card c="bg-mint"><h1 className="text-3xl font-extrabold">GiziWise AI</h1><p className="mt-2 font-semibold">Asisten gizi untuk makanan sehari-hari Indonesia, dibuat untuk Vibe Coding & AI Web Innovation Challenge 2026.</p></Card>
<Card><h2 className="font-extrabold uppercase">Panduan singkat</h2><div className="mt-3 space-y-2">{G.map(([t,d],i)=><div key={t} className="nbs flex gap-3 bg-card p-3"><b className="text-xl text-pri">{i+1}</b><div><p className="font-extrabold">{t}</p><p className="text-sm font-semibold text-ink/70">{d}</p></div></div>)}</div></Card>
<Card c="bg-lilac"><h2 className="font-extrabold uppercase">Developer</h2><p className="mt-1 text-2xl font-extrabold">Tim vardes</p><div className="mt-3 grid grid-cols-3 gap-2">{["Fikri","Wahyu","Nazril"].map(n=><div key={n} className="nbs bg-card p-3 text-center font-extrabold">{n}</div>)}</div></Card>
<Card c="bg-peach" className="text-center"><p className="text-lg font-extrabold">Thank you for participating</p></Card>
<p className="text-center text-xs font-semibold text-ink/60">Angka gizi adalah perkiraan AI, bukan pengganti saran dokter atau ahli gizi.</p></div>)}
