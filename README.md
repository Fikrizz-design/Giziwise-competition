# GiziWise AI

Kenali isi piringmu, capai targetmu.

GiziWise adalah aplikasi web pencatat gizi berbantuan AI dalam bahasa Indonesia, termasuk untuk makanan lokal khas Indonesia (NTB) seperti ayam taliwang, sepat, dan plecing kangkung. Dibuat untuk **Vibe Coding & AI Web Innovation Challenge 2026** (Informatika Festival 2026 x Lotim Dev) oleh **Tim vardes**.

**Sub-tema:** Utility, Productivity & Social Innovation — GiziWise menjawab masalah akses gizi: aplikasi pencatat kalori populer umumnya tidak mengenali makanan lokal Indonesia dan sulit dipakai untuk perencanaan makan dengan budget terbatas.

## Live Demo

- **Website:** https://giziwise-competition.vercel.app
- **Akun demo:** GiziWise tidak memakai akun/login — identitas pengguna berbasis kode perangkat (device id) yang otomatis dibuat di browser, jadi juri bisa langsung buka link dan coba tanpa daftar.
- **Video Instagram:** `<isi link postingan Instagram kamu di sini>`

## Fitur

- **Scan foto makanan:** AI vision membaca foto piring dan memperkirakan kalori, protein, karbohidrat, dan lemak per bahan
- **Input teks:** perkiraan gizi dari deskripsi makanan, termasuk makanan lokal Indonesia
- **Asisten AI:** tanya jawab gizi, rencana makan sehari penuh sesuai budget, dan saran menu pengganti yang lebih sehat
- **Riwayat dan statistik:** catatan harian, asupan makro, dan tren berat badan
- **Pengingat:** jam makan dan minum air
- **Cadangan data:** disimpan ke Supabase dan dipulihkan dengan kode perangkat, tanpa perlu akun
- **PWA:** bisa dipasang di layar utama HP seperti aplikasi native

## Teknologi

Next.js 14, React 18, TypeScript, Tailwind CSS, Supabase (PostgreSQL), Groq API, Vercel.

## Arsitektur & Alur Data

```
Pengguna (browser)
   |  foto / teks / chat
   v
Next.js App Router (app/app/*)
   |  fetch POST
   v
API Route /api/ai  --------->  Groq API (model vision & text)
   |  parse JSON terstruktur        ^ failover otomatis bila key kena limit (429/503)
   v
Supabase (meals, user_data)  <----- /api/sync (cadangan & pemulihan data via device id)
```

1. Pengguna mengirim foto atau teks dari halaman web.
2. Server (`/api/ai`) meneruskan permintaan ke Groq, lengkap dengan konteks profil pengguna (usia, berat, target kalori) agar saran lebih personal. API key Groq hanya ada di server, tidak pernah dikirim ke client.
3. Respons AI diwajibkan dalam format JSON terstruktur (bukan teks bebas) agar bisa langsung dipetakan ke UI tanpa parsing manual yang rapuh.
4. Ringkasan hasil foto makanan otomatis dicatat ke Supabase lewat RPC function (`add_meal`), dengan validasi format device id di level database (SQL, `security definer`).
5. Cadangan dan pemulihan data pengguna lewat `/api/sync`, juga berbasis device id, sehingga data tetap ada walau pengguna ganti browser dengan memasukkan kode perangkat yang sama.

## Menjalankan di lokal

```bash
npm install
cp .env.example .env.local   # isi GROQ_API_KEY
npm run dev
```

Buka http://localhost:3000. Skema database ada di `supabase.sql` (jalankan di SQL Editor Supabase).

## Environment variables

| Nama | Keterangan |
| --- | --- |
| `GROQ_API_KEY` | Wajib |
| `GROQ_API_KEY_2`, `GROQ_API_KEY_3`, `GROQ_API_KEYS` | Opsional, cadangan saat kena limit |
| `GROQ_MODEL`, `GROQ_VISION_MODEL` | Opsional, ganti model |
| `SUPABASE_URL`, `SUPABASE_KEY` | Opsional, ganti proyek Supabase |

Jangan commit `.env.local`. Jangan menaruh kunci asli sebagai nilai default di source code — isi hanya lewat environment variable di Vercel.

## Tim vardes

| Nama | Peran |
| --- | --- |
| `<Nama 1>` | `<mis. Frontend & UI/UX>` |
| `<Nama 2>` | `<mis. Integrasi AI & API Route>` |
| `<Nama 3>` | `<mis. Database Supabase & Deployment>` |
| `<Nama 4>` | `<mis. Presentasi & Video>` |

## Batasan & Catatan

- Angka gizi adalah perkiraan AI, bukan pengganti saran dokter atau ahli gizi.
- Identitas pengguna berbasis kode perangkat (device id), bukan akun berbasis email/password — sederhana untuk MVP, namun kode perangkat perlu dicatat sendiri oleh pengguna bila ingin memulihkan data di perangkat lain.
- Batas 5 analisis AI per hari per perangkat diterapkan untuk menjaga biaya pemanggilan API tetap terkendali selama masa penilaian.
