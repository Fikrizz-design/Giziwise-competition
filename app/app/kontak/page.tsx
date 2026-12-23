"use client";
import { Link } from "@/components/router";
import { Bug, Lightbulb, MessageCircle } from "lucide-react";
import { Card, Pill } from "@/components/ui";
const NO="6285726893424";
const wa=t=>`https://wa.me/${NO}?text=${encodeURIComponent(t)}`;
const M=[[Bug,"Lapor masalah","Ada error atau fitur yang tidak jalan","bg-rose","Halo CS GiziWise, saya mau lapor masalah: "],[Lightbulb,"Saran fitur","Punya ide biar GiziWise makin berguna","bg-lemon","Halo CS GiziWise, saya punya saran fitur: "],[MessageCircle,"Tanya CS","Pertanyaan lainnya","bg-sky","Halo CS GiziWise, saya mau bertanya: "]];
export default function Kontak(){return(<div className="page space-y-4"><div className="flex items-center justify-between"><Pill>Contact</Pill><Link to="/" className="pill bg-card">Kembali</Link></div>
<Card c="bg-acc"><h1 className="text-3xl font-extrabold">Butuh bantuan?</h1><p className="mt-2 font-semibold">Pilih keperluanmu, nanti langsung diarahkan ke WhatsApp CS.</p></Card>
{M.map(([I,t,d,c,msg])=><a key={t} href={wa(msg)} target="_blank" rel="noreferrer" className={`nb flex items-center gap-4 p-5 transition-transform duration-300 active:scale-95 ${c}`}><I size={28}/><span><b className="block text-lg">{t}</b><span className="text-sm font-semibold">{d}</span></span></a>)}
<p className="text-center text-sm font-bold">CS: +62 857-2689-3424</p></div>)}
