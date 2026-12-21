import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Coba from "./pages/Coba.jsx";
import Panduan from "./pages/Panduan.jsx";

export default function App() {
  return (
    <>
      <header className="border-b-2 border-ink">
        <nav className="max-w-4xl mx-auto flex items-center justify-between p-4">
          <Link to="/" className="font-head text-2xl font-bold">Gizi<span className="text-chili">Wise</span></Link>
          <div className="flex gap-5 text-sm font-semibold">
            <Link to="/panduan">Panduan</Link>
            <Link to="/coba" className="text-chili">Coba sekarang</Link>
          </div>
        </nav>
      </header>
      <main className="max-w-4xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coba" element={<Coba />} />
          <Route path="/panduan" element={<Panduan />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="max-w-4xl mx-auto p-4 text-xs border-t border-ink/30 mt-16">
        Informasi umum, bukan pengganti saran dokter atau ahli gizi.
      </footer>
    </>
  );
}
