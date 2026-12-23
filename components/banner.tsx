"use client";
import { Camera, Sparkles, MessageCircle } from "lucide-react";
import { Link } from "./router";

export const Plate = ({ className = "" }: any) => (
  <svg className={className} viewBox="0 0 200 200" aria-hidden="true"><g stroke="#1C1228" strokeWidth="3">
    <circle cx="100" cy="100" r="94" fill="#FFFDF8" /><circle cx="100" cy="100" r="74" fill="#FFD246" />
    <path d="M100 100V26A74 74 0 0 1 172 118Z" fill="#B2E84C" /><path d="M100 100L172 118A74 74 0 0 1 56 160Z" fill="#FF9CC4" />
    <circle cx="68" cy="76" r="20" fill="#FFFDF8" /><circle cx="68" cy="76" r="8" fill="#FF8A1F" />
    <circle cx="125" cy="70" r="13" fill="#4FA83D" /><circle cx="142" cy="92" r="11" fill="#6CC24A" />
    <circle cx="95" cy="138" r="14" fill="#FF6448" /><circle cx="126" cy="143" r="10" fill="#FF6448" />
  </g></svg>
);

const WORDS = ["KALORI", "PROTEIN", "HIDRASI", "STREAK", "FOTO AI", "RENCANA MAKAN"];

export default function Banner({ left, pct }: { left: number; pct: number }) {
  const h = new Date().getHours(), t = h < 10 ? "Sarapan" : h < 15 ? "Makan siang" : h < 18 ? "Camilan sore" : "Makan malam";
  const R = 24, C = 2 * Math.PI * R, off = C * (1 - Math.min(1, pct / 100));
  return (
    <div className="banner nb">
      <i className="bl b1" /><i className="bl b2" />
      <div className="relative z-10 flex items-start justify-between gap-2">
        <div className="max-w-[60%]">
          <span className="pill bg-lemon"><Sparkles size={14} />{t}</span>
          <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.02]">Isi piringmu<br />apa hari ini?</h2>
          <p className="mt-2 text-sm font-bold">Sisa <b>{Math.max(0, left)}</b> kkal. Foto makananmu, AI yang hitung gizinya.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/foto" className="bn-btn bn-dark"><Camera size={16} />Foto makanan</Link>
            <Link to="/asisten" className="bn-btn bn-light"><MessageCircle size={16} />Tanya AI</Link>
          </div>
        </div>
        <div className="plate-wrap" aria-hidden="true">
          <Plate className="plate" />
          <svg className="kring" viewBox="0 0 60 60"><circle cx="30" cy="30" r={R} fill="#FFFDF8" stroke="#1C1228" strokeWidth="3" /><circle cx="30" cy="30" r={R - 6} fill="none" stroke="#E8E1D4" strokeWidth="6" /><circle cx="30" cy="30" r={R - 6} fill="none" stroke="#FF6448" strokeWidth="6" strokeLinecap="round" strokeDasharray={C * (R - 6) / R} strokeDashoffset={off * (R - 6) / R} transform="rotate(-90 30 30)" style={{ transition: "stroke-dashoffset 1s var(--ease)" }} /><text x="30" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1C1228">{pct}%</text></svg>
          <span className="fl f1">🍅</span><span className="fl f2">🥦</span><span className="fl f3">🥚</span>
        </div>
      </div>
      <div className="tick"><div>{[0, 1].map(i => <span key={i}>{WORDS.map(w => <b key={w}>{w} ✦ </b>)}</span>)}</div></div>
    </div>
  );
}
