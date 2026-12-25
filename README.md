# GiziWise AI

Kenali isi piringmu, capai targetmu.

GiziWise adalah aplikasi web pencatat gizi berbantuan AI dalam bahasa Indonesia, termasuk untuk makanan lokal seperti ayam taliwang, sepat, dan plecing kangkung. Dibuat untuk Vibe Coding & AI Web Innovation Challenge 2026 oleh Tim vardes.

## Fitur

- **Scan foto makanan:** perkiraan kalori, protein, karbohidrat, dan lemak
- **Input teks:** perkiraan gizi dari deskripsi makanan
- **Asisten AI:** tanya jawab gizi, rencana makan sesuai budget, dan saran menu pengganti
- **Riwayat dan statistik:** catatan harian, asupan, dan tren berat badan
- **Pengingat:** jam makan dan minum air
- **Cadangan data:** disimpan ke Supabase dan dipulihkan dengan kode perangkat
- **PWA:** bisa dipasang di layar utama HP

## Teknologi

Next.js 14, React 18, TypeScript, Tailwind CSS, Supabase, Groq API, Vercel.

## Alur

1. Pengguna mengirim foto atau teks dari halaman web.
2. Server (`/api/ai`) meneruskannya ke Groq. API key hanya ada di server.
3. Ringkasan hasil foto makanan dicatat ke Supabase.
4. Cadangan data pengguna lewat `/api/sync`.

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

Jangan commit `.env.local`.

## Catatan

Angka gizi adalah perkiraan AI, bukan pengganti saran dokter atau ahli gizi.
