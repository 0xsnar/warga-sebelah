# Warga Sebelah • Toko & Tautan Pribadi

Website link-in-bio dan katalog digital **Warga Sebelah** dengan halaman admin lokal yang terpisah dari web publik.

## Pengembangan Lokal

```bash
npm install
npm run dev
```

- Web utama: `http://localhost:5173/`
- Panel admin (terpisah): `http://localhost:5173/admin.html`

## Build & Keamanan

- `npm run build` — membangun `index.html` dan `admin.html` terpisah.
- `npm run build:public` — membangun **hanya web publik** (`index.html`), tanpa `admin.html` dan tanpa kode admin sama sekali.

Workflow GitHub Pages di `.github/workflows/deploy.yml` otomatis memakai `npm run build:public` sehingga panel admin tidak ikut ter-ekspos ke internet publik.

## Mengubah Konten Online

Edit melalui `admin.html` secara lokal → tekan **Ekspor JSON** di tab **Tema & Data** → perbarui `src/data/defaultConfig.ts` lalu push ke branch `main`. GitHub Pages akan otomatis memperbarui website.
