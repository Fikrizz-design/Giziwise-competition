# GiziWise AI

Asisten gizi berbasis AI untuk makanan sehari-hari Indonesia.  
Scan foto / tulis deskripsi → estimasi kalori & makro → catat riwayat → chat ahli gizi & rencana makan.

**Live demo:** https://giziwise-competition.vercel.app/

---

## Tech Stack (sesuai Juknis)

| Layer | Teknologi |
|--------|-----------|
| Frontend | **Next.js 15** (App Router) + React 18 + **TypeScript** + **Tailwind CSS** |
| Backend / API | **Next.js API Routes** (`src/app/api/ai/route.ts`) |
| Database | **Supabase** (PostgreSQL) — simpan hasil analisis AI |
| AI | **Groq API** (LLM nyata, multi-key fallback) |
| Hosting | **Vercel** |

---

## Fitur utama

- **Analisis foto makanan** (Vision AI) — deteksi menu, estimasi kalori & makro
- **Analisis teks** — deskripsikan makanan, AI hitung gizinya
- **Asisten gizi** (chat context-aware) + **rencana makan** harian (budget & tujuan)
- **Profil & target kalori** personal (BMR/TDEE)
- **Riwayat, streak, statistik, favorit, hidrasi**
- **PWA** — bisa di-install di HP
- Tema terang / gelap / otomatis (neo-brutalism)

---

## Setup lokal

### 1. Clone & install

```bash
git clone <repo-anda>
cd giziwise-next
npm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

Isi minimal:

```env
GROQ_API_KEY=gsk_xxxxxxxx
GROQ_API_KEY_2=gsk_yyyyyyyy

SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. Setup Supabase

1. Buat project di https://supabase.com
2. Buka **SQL Editor** → jalankan seluruh isi file `supabase.sql`
3. Ambil **Project URL** dan **service_role key** (Settings → API)
4. Masukkan ke `SUPABASE_URL` dan `SUPABASE_SERVICE_KEY`
5. Service role hanya dipakai di server (API Route). Jangan expose ke browser.

### 4. Jalankan

```bash
npm run dev
```

Buka http://localhost:3000

---

## Deploy ke Vercel

1. Push repo ke GitHub (**jangan** commit `.env.local`).
2. Import project di Vercel → Framework: **Next.js**.
3. Isi Environment Variables (Production):
   - `GROQ_API_KEY` (+ opsional `GROQ_API_KEY_2`)
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_KEY`
4. Deploy ulang setelah mengubah env.
5. Test: scan foto atau analisis teks → cek tabel `meals` di Supabase.

---

## Struktur penting

```
src/
  app/
    api/ai/route.ts     ← Next.js API Route (Groq + Supabase)
    layout.tsx / page.tsx
    foto/ history/ asisten/ stats/ ...
  components/           ← Shell, store, UI
  views/                ← Halaman fitur
  lib/
    ai-handler.ts       ← Logika AI + insert Supabase
    lib.ts
    data/nutrition-db.ts
supabase.sql
```

---

## Cara kerja AI + Supabase

1. Client memanggil `POST /api/ai` (mode: `photo` | `food` | `chat` | `plan` | `history` | `status`).
2. Server memanggil **Groq** (ganti key otomatis jika kena limit).
3. Hasil analisis foto/teks disimpan ke tabel Supabase `meals` (per `device_id`).
4. Data UI harian (profil, log detail) di `localStorage` agar cepat; cloud untuk jejak analisis AI.

Endpoint `status` mengembalikan `{ keys, supabase: true/false }` supaya mudah cek konfigurasi.

---

## Tim

**vardes** — Fikri, Wahyu, Nazril

---

## Kompetisi

**Vibe Coding & AI Web Innovation Challenge 2026**  
Informatika Festival 2026 × Lotim Dev
