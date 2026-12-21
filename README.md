# GiziWise AI (Vite + React)

## Jalankan lokal
1. `npm install`
2. Salin `.env.example` ke `.env.local`, isi `GEMINI_API_KEY` (aistudio.google.com). Supabase boleh dikosongkan, hanya fitur Jurnal yang butuh.
3. `npm run dev` lalu buka http://localhost:5173

## Supabase (opsional)
Jalankan isi `supabase.sql` di SQL Editor Supabase. Isi `SUPABASE_URL` dan `SUPABASE_SERVICE_KEY`.

## Deploy ke Vercel
Push ke GitHub, import di Vercel (preset Vite terdeteksi otomatis), isi env yang sama di Settings > Environment Variables. Folder `api/` otomatis jadi serverless function.
