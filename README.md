# Warga Sebelah • Toko & Tautan Pribadi

Website link-in-bio dan katalog digital **Warga Sebelah** dengan backend **Firebase (Cloud Firestore + Authentication)** dan akses admin yang disamarkan di teks footer (`© 2026 Warga Sebelah`).

## Fitur Utama

- **Real-time Cloud Firestore** (`siteConfig/main`): setiap perubahan banner, profil, **Guide & Skill**, produk digital, tema, atau tautan yang disimpan di panel admin langsung tampil ke semua pengunjung secara real-time.
- **Keamanan Admin (Firebase Auth + Firestore Rules)**:
  - Publik hanya dapat membaca `siteConfig/main`.
  - Hanya akun admin terverifikasi yang dapat mengubah data.
  - Akses admin berada di file terpisah (`admin.html`, `noindex, nofollow`) dan disamarkan pada teks footer `© 2026 Warga Sebelah`.
- **Upload Gambar Gratis**: gambar banner, profil, dan thumbnail produk dikompres otomatis ke WebP/JPEG agar hemat ruang di Firestore Spark plan.

## Pengembangan Lokal

```bash
npm install
npm run dev
```

- Web utama: `http://localhost:5173/`
- Admin (terpisah): `http://localhost:5173/admin.html`

## Deploy

```bash
npm run build
npx -y firebase-tools@latest deploy --only hosting
```

Push ke branch `main` juga otomatis men-deploy ke GitHub Pages.
