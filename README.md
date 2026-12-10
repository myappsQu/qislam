# Al-Qur'an Digital & Ibadah Harian (qislam)

Aplikasi web Al-Qur'an Digital dan ibadah harian berbasis **Next.js 16 (App Router)**, **Bun**, **Redux Toolkit**, **Tailwind CSS**, **Full PWA**, dan siap deploy ke **Cloudflare Workers** (`@opennextjs/cloudflare`).

## Fitur Utama

- **Menu Utama (`/`)** — Akses cepat ke seluruh fitur ibadah dan penanda **Terakhir Dibaca**.
- **Al-Qur'an 114 Surat (`/surat` & `/surat/[id]`)**
  - Pre-rendered SSG/ISR untuk 114 surat.
  - **Mode Buku (Slide Kiri–Kanan)** dengan dukungan swipe sentuh, tombol navigasi, dan panah keyboard (`ArrowLeft` / `ArrowRight`), serta **Mode Daftar**.
  - Pengaturan ukuran font Arab (`sm`, `md`, `lg`, `xl`), toggle transliterasi Latin & terjemahan Indonesia.
  - **Floating Audio Player** untuk memutar murottal per ayat maupun surat penuh dengan 5 pilihan Qari.
- **Yasin & Tahlil (`/yasin-tahlil`)**
  - Surat Yasin (83 ayat) beserta pemutar audio dan rangkaian bacaan Tahlil lengkap (data lokal offline-ready).
- **Doa-Doa Harian (`/doa`)**
  - Pencarian doa, filter berdasarkan grup dan tag, tombol salin teks, serta keterangan dalil/sumber.
- **Jadwal Sholat (`/jadwal-sholat`)**
  - Pemilihan provinsi, kabupaten/kota, bulan, dan tahun dengan sorotan jadwal hari ini dan indikator waktu sholat berikutnya.
- **Arah Kiblat (`/kiblat`)**
  - Kompas SVG interaktif dengan deteksi lokasi GPS perangkat, preset 8 kota di Indonesia, input koordinat manual, dan dukungan sensor orientasi perangkat.
- **3 Tema Tampilan & Pengaturan (`/pengaturan`)**
  - **Warm Paper / Sepia** (default), **Light**, dan **Dark** yang tersimpan otomatis di `localStorage` melalui Redux Toolkit.
- **Full PWA**
  - Dilengkapi Web App Manifest (`/manifest.webmanifest`) dan Service Worker (`/sw.js`) sehingga dapat di-install di perangkat maupun dibungkus menjadi APK Android (via PWABuilder / Bubblewrap TWA).

## Tech Stack

- **Framework**: Next.js 16.5.1 (App Router, Turbopack) + React 19 + TypeScript
- **State Management**: Redux Toolkit + React Redux
- **Styling**: Tailwind CSS v4 + Font Arab `Amiri` & UI `Plus Jakarta Sans`
- **Runtime & Package Manager**: Bun
- **Deployment Target**: Cloudflare Workers (`@opennextjs/cloudflare` + `wrangler`)

## Sumber Data API

- **Al-Qur'an, Doa, & Jadwal Sholat**: [EQuran.id API v2](https://equran.id/apidev/v2)
- **Arah Kiblat**: [AlAdhan Qibla API](https://api.aladhan.com/v1/qibla)

## Menjalankan Secara Lokal

```bash
# Install dependencies
bun install

# Jalankan development server
bun run dev

# Jalankan linter & unit test
bun run lint
bun test

# Build production Next.js
bun run build

# Build & preview di runtime Cloudflare Workers lokal
bun run preview

# Deploy ke Cloudflare Workers
bunx wrangler login
bun run deploy
```
