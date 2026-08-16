# anime-lib — AniSearch

Fitur pencarian anime pakai AniList GraphQL API. Vue 3 + Composition API + TypeScript + Tailwind CSS, dengan mock authentication & protected routes.

> Dokumentasi lengkap (arsitektur, histori keputusan teknis) ada di [`DOCUMENTATION.md`](./DOCUMENTATION.md). Jawaban Pertanyaan Tambahan BAB 4 ada di [`docs/bab4-pertanyaan-tambahan.md`](./docs/bab4-pertanyaan-tambahan.md). File ini cuma buat cara jalanin project-nya.

## Requirement

- Node.js `^22.18.0` atau `>=24.12.0` (lihat field `engines` di `package.json`)

Kalau versi default Node di terminal kamu lebih lama (misal masih v18), aktifin dulu versi yang benar lewat nvm:

```sh
nvm use 22
```

## Install & jalankan

```sh
npm install
npm run dev       # dev server -> http://localhost:3000
npm run build     # type-check + build production ke folder dist/
npm run preview   # preview hasil build
npm run test      # jalanin unit test (vitest)
```

## Cara pakai (setelah `npm run dev`)

1. Buka `http://localhost:3000` — otomatis di-redirect ke `/login` (belum ada backend beneran, ini mock login).
2. Isi Username & Password **bebas** (nggak divalidasi ke server manapun), pilih **Role**:
   - `User` — cuma bisa akses halaman search.
   - `Admin` — bisa akses halaman search + `/admin`.
3. Setelah login, ketik keyword di kotak search (misal "naruto") untuk cari anime. Kosongkan search buat lihat daftar anime populer.
4. Tombol **Logout** ada di pojok kanan atas.

## Struktur project

```
src/
  app/            # router + navigation guard, App.vue (shell), global style
  pages/          # 1 komponen per route (login, search, admin, forbidden)
  widgets/        # gabungan feature+entity jadi 1 blok UI (search widget, topbar)
  features/       # logic bisnis (search-anime, auth-login, auth-logout)
  entities/       # domain model (anime, session) + tipe data + UI kecil per-entity
  shared/         # generic: API client, cache, mock JWT, token storage, UI generic
```

Detail lengkap tiap layer ada di `DOCUMENTATION.md`.
