This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Admin SMK Fauzaniyyah

Siapkan `ADMIN_PASSWORD` di `.env.local` atau lingkungan server dengan kata sandi acak yang panjang (misalnya hasil `openssl rand -hex 24`). Jangan commit berkas rahasia. Jalankan ulang server setelah mengganti kata sandi.

Masuk di `/admin/login` dengan pengguna `admin`. Satu sesi aktif berlaku hingga delapan jam. Login baru menggantikan sesi lama. Pengumuman dan deskripsi yang disimpan di dasbor langsung tampil di beranda.

Gunakan Node.js 24 dengan modul bawaan `node:sqlite`. Jalankan `npm ci`, lalu `npm run dev`. Untuk produksi jalankan `npm run build` dan `npm start` di server HTTPS. Gunakan satu instans dengan volume persisten privat di `.school-data`. Jangan publikasikan direktori ini sebagai berkas statis.

- `/admin` menyediakan penyunting beranda dan menu konten. Foto bisa memakai URL HTTPS atau unggahan JPG/PNG hingga 2 MB. Isi kolom daftar satu entri per baris.
- Saat pertama dijalankan, SQLite mengambil data awal dari `src/lib/initial.json`. Setelah itu kelola data di dasbor. Periksa data contoh, kontak, ketentuan, dan kebijakan privasi sebelum menerima pendaftar.
- Pengaturan PPDB mengatur judul, petunjuk, dan buka/tutup penerimaan. Halaman pendaftar menyediakan pencarian, unduhan dokumen, pembaruan status, dan penghapusan permanen. Panitia menghubungi pendaftar secara manual.
- Batasi percobaan login dan pengiriman formulir di reverse proxy. Gunakan enkripsi volume, pembatasan akses, serta kebijakan retensi untuk data pribadi dan cadangan. Pengecekan tipe berkas belum menggantikan pemindaian malware.
- Untuk mencadangkan data, hentikan server terlebih dahulu dan salin `.school-data/school.sqlite` serta `.school-data/home.json` jika ada ke penyimpanan terenkripsi. Pulihkan kedua berkas saat server berhenti. Jangan memindahkan berkas sesi.
