export const applicantFields: Record<string, string> = {
  name: "Nama lengkap sesuai ijazah",
  nisn: "NISN (10 digit)",
  nik: "NIK (16 digit)",
  birthplace: "Tempat lahir",
  birthday: "Tanggal lahir",
  father: "Nama ayah",
  mother: "Nama ibu",
  phone: "WhatsApp orang tua",
  school: "Sekolah asal",
  first: "Jurusan utama",
  second: "Jurusan kedua",
};
export const documents: Record<string, string> = {
  family: "Kartu Keluarga",
  certificate: "Ijazah / SKL",
  birth: "Akta Kelahiran",
  photo: "Pas foto 3×4",
};
export const stages = [
  "Baru",
  "Diverifikasi",
  "Perlu perbaikan",
  "Diterima",
  "Tidak diterima",
];

// Leave room for multipart headers within the Vercel Functions request limit.
export const maxTotalBytes = 4 * 1024 * 1024;
