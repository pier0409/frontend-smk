import type { Section } from "@/lib/school";
export const labels: Record<string, string> = {
  title: "Judul / nama",
  excerpt: "Ringkasan",
  category: "Kategori",
  date: "Tanggal",
  author: "Penulis / pembuat",
  img: "Foto",
  image: "Foto",
  featured: "Berita utama",
  content: "Isi berita",
  name: "Nama lengkap",
  role: "Jabatan",
  desc: "Deskripsi",
  summary: "Ringkasan jurusan",
  kompetensi: "Kompetensi",
  peluang: "Peluang karier",
  singkatan: "Nama singkat",
  materi: "Materi",
  fasilitas: "Fasilitas",
  images: "URL foto tambahan",
  year: "Tahun",
  location: "Lokasi",
  winner: "Peraih prestasi",
  principal: "Kepala sekolah",
  quote: "Sambutan kepala sekolah",
  history: "Sejarah singkat",
  story: "Sejarah lengkap",
  vision: "Visi",
  mission: "Misi",
  cover: "Foto utama",
  address: "Alamat",
  phone: "Telepon / WhatsApp",
  email: "Email",
  hours: "Jam layanan",
  facebook: "Facebook",
  instagram: "Instagram",
  twitter: "X / Twitter",
  youtube: "YouTube",
  status: "Pendaftaran",
  privacy: "Kebijakan privasi",
  terms: "Syarat dan ketentuan",
};
export const options: Record<string, string[]> = {
  featured: ["Tidak", "Ya"],
  status: ["Dibuka", "Ditutup"],
  "prestasi.category": ["Akademik", "Non-Akademik"],
};
export const multiline = [
  "content",
  "kompetensi",
  "peluang",
  "materi",
  "fasilitas",
  "mission",
  "images",
];
export const long = [
  ...multiline,
  "summary",
  "story",
  "quote",
  "history",
  "vision",
  "desc",
  "excerpt",
  "privacy",
  "terms",
  "address",
];
export const social = ["instagram", "twitter", "youtube", "facebook"];
export const pictures = ["image", "img", "cover"];
export const optional = (key: Section, k: string) =>
  social.includes(k) ||
  k === "images" ||
  (key === "fasilitas" && ["img", "desc"].includes(k));
