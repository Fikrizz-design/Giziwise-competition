import { Route, Routes } from "react-router-dom";
import { useApp } from "./store.jsx";
import { Nav, Card, Pill, ProfileForm } from "./ui.jsx";
import Home from "./pages/Home.jsx";
import Foto from "./pages/Foto.jsx";
import Riwayat from "./pages/Riwayat.jsx";
import Stats from "./pages/Stats.jsx";
import Asisten from "./pages/Asisten.jsx";
import Tentang from "./pages/Tentang.jsx";
function Welcome(){const{setProf}=useApp();return(<div className="mx-auto max-w-xl space-y-5 px-4 py-8">
<div><Pill c="bg-mint">GiziWise AI</Pill><h1 className="mt-4 text-4xl font-extrabold leading-tight">Kenali isi piringmu, capai targetmu.</h1>
<p className="mt-3 font-semibold text-ink/70">Foto makanan, hitung kalori dan makro, pantau streak harian. Isi profil dulu supaya targetmu dihitung pas.</p></div>
<div className="grid grid-cols-3 gap-2 text-center text-xs font-bold uppercase">{[["Scan foto","bg-sky"],["Target harian","bg-lilac"],["Progres tersimpan","bg-peach"]].map(([t,c])=><div key={t} className={`nbs p-3 ${c}`}>{t}</div>)}</div>
<Card><h2 className="mb-4 text-lg font-extrabold">Set profil</h2><ProfileForm label="Simpan dan mulai" onSave={setProf}/></Card>
<p className="text-center text-xs font-semibold text-ink/50">Data tersimpan di perangkat ini.</p></div>)}
export default function App(){const{prof}=useApp();if(!prof?.name)return <Welcome/>;
return(<><main className="mx-auto max-w-xl px-4 pb-32 pt-5"><Routes><Route path="/" element={<Home/>}/><Route path="/foto" element={<Foto/>}/><Route path="/history" element={<Riwayat/>}/><Route path="/stats" element={<Stats/>}/><Route path="/asisten" element={<Asisten/>}/><Route path="/tentang" element={<Tentang/>}/><Route path="*" element={<Home/>}/></Routes></main><Nav/></>)}
