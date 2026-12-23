# GiziWise AI (Vite + React + Groq)
1. `npm install`
2. `npm run dev` lalu buka http://localhost:5173 (buat `.env.local` dari `.env.example`, isi GROQ_API_KEY dan GROQ_API_KEY_2).
3. Deploy: push ke GitHub (jangan commit key). Isi `GROQ_API_KEY` dan `GROQ_API_KEY_2` di Vercel > Settings > Environment Variables, lalu import ke Vercel.

## Fitur v5+
- **2 API key bergantian**: key 1 dipakai dulu, kalau kena limit (429) otomatis pindah ke key 2. Bisa tambah `GROQ_API_KEY_3` atau `GROQ_API_KEYS=a,b,c`.
- Tampilan neo-brutalism (terang default, gelap opsional), banner di Beranda, splash logo saat buka app / setelah set profil.
- Tema Terang / Gelap / Otomatis (Pengaturan).
- Animasi api streak.
- Pengaturan: ubah profil, tema, target air, install aplikasi (PWA), ekspor/impor/hapus data.
- Install ke HP lewat Chrome (PWA) setelah dideploy ke https.

Tim vardes: Fikri, Wahyu, Nazril.
