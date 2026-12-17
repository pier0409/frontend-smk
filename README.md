# SMK Fauzaniyyah

Website Next.js untuk informasi sekolah, pengelolaan konten, dan penerimaan peserta didik baru (PPDB).

## Deploy di Vercel

1. Gunakan proyek yang terhubung ke cabang `main` dengan framework Next.js dan Node.js 24.
2. Di **Storage**, hubungkan PostgreSQL (misalnya Neon) ke environment **Production**. Gunakan database khusus aplikasi ini. Di **Settings → Environment Variables**, pastikan tersedia `DATABASE_URL` atau `POSTGRES_URL`. Aplikasi memprioritaskan `DATABASE_URL`, lalu `POSTGRES_URL`. Jika integrasi memakai awalan `STORAGE_` atau `NEON_`, kedua nama variabel tersebut juga didukung dengan awalan ini. Gunakan URL PostgreSQL dengan koneksi pooled dan TLS. Akun database perlu izin membuat schema `smk_site` dan tabelnya saat inisialisasi pertama.
3. Tambahkan `ADMIN_PASSWORD` di **Production** dengan kata sandi panjang dan acak. Simpan di pengelola kata sandi. Jangan gunakan awalan `NEXT_PUBLIC_` untuk kredensial. Gunakan database terpisah untuk preview.
4. Setelah mengubah variabel atau koneksi, lakukan **Redeploy**. Periksa beranda, `/admin/login`, dan `/ppdb` pada domain produksi. Masuk sebagai `admin` dan verifikasi pengaturan PPDB sebelum menerima pendaftar.

Tanpa koneksi database di Vercel, situs menampilkan konten awal dari `src/lib/initial.json` dalam mode baca saja. Formulir PPDB dan login memerlukan database yang dapat diakses serta `ADMIN_PASSWORD`. Aplikasi tidak menyimpan data produksi di sistem berkas sementara. Menghubungkan database baru tidak menyalin data lokal maupun berkas pendaftar ke Vercel.

## Menjalankan secara lokal

Gunakan Node.js 24 dan jalankan `npm ci`. Simpan `ADMIN_PASSWORD` di `.env.local` sebelum menjalankan `npm run dev`. Kata sandi dapat dibuat dengan `openssl rand -hex 24`. Jangan commit berkas rahasia. Jalankan `npm run lint`, `npm run build`, dan `npm start` untuk memeriksa versi produksi.

Tanpa URL Postgres, server Node lokal memakai SQLite di `.school-data/school.sqlite`. Data awal diimpor sekali. Berkas lama `.school-data/home.json` tetap dibaca sampai pengaturan beranda disimpan ulang. Untuk mencadangkan SQLite, hentikan server dan salin direktori privat `.school-data` ke penyimpanan terenkripsi. Setelah pemulihan, ganti kata sandi agar sesi lama tidak aktif.

## Administrasi

- Satu sesi admin aktif selama maksimal delapan jam. Login baru menggantikan sesi lama. Perubahan kata sandi memerlukan restart atau deploy ulang.
- Gunakan dasbor untuk memperbarui data contoh, kontak, pengumuman, ketentuan, dan kebijakan privasi sekolah. Foto bisa berupa URL HTTPS atau unggahan JPG/PNG hingga 2 MB. Isi kolom daftar satu entri per baris.
- Menu Pengaturan PPDB mengatur judul, petunjuk, serta buka/tutup penerimaan. Empat dokumen PPDB dibatasi 2 MB per berkas dan 4 MB total untuk menyesuaikan batas permintaan Vercel. Panitia bisa mencari pendaftar, mengunduh dokumen, memperbarui status, dan menghapus data. Panitia menghubungi pendaftar secara manual.
- Gunakan HTTPS, pembatasan percobaan login dan pengiriman formulir di firewall, kontrol akses, cadangan terenkripsi, dan aturan retensi data pribadi. Periksa kebijakan penyedia database terkait data siswa. Pengecekan tipe berkas belum menggantikan pemindaian malware.
