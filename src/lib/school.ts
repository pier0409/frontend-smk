import "server-only";
import { cache } from "react";
import { configured, postgres, query, schema, seed } from "./database";
import initial from "./initial.json";

export type Section = keyof typeof initial;
export type Entry = Record<string, string> & { id: string };
export const sections: Record<Section, string> = {
  berita: "Berita",
  guru: "Guru & Staf",
  jurusan: "Jurusan",
  galeri: "Galeri & Karya",
  prestasi: "Prestasi",
  fasilitas: "Fasilitas",
  profil: "Profil & Visi Misi",
  sejarah: "Sejarah",
  struktur: "Struktur Organisasi",
  kontak: "Kontak & Sosial",
  ppdb: "Pengaturan PPDB",
  kebijakan: "Privasi & Ketentuan",
};
export const single = new Set(["profil", "kontak", "ppdb", "kebijakan"]);
export function section(key: string): key is Section {
  return Object.hasOwn(sections, key);
}
export function fields(key: Section) {
  return Object.keys(initial[key][0]).filter((k) => k !== "id" && k !== "icon");
}
export const lines = (s: string) =>
  s
    .split("\n")
    .map((t) => t.trim())
    .filter(Boolean);

// React cache shares one public catalog query per render, never across users.
// Admin sessions, application records, and documents are not part of it.
const catalog = cache(async () => {
  if (configured) {
    try {
      const rows = await query<{ section: string; body: string }>(
        `SELECT section,body FROM ${schema}.content ORDER BY ${postgres ? "seq" : "rowid"} DESC`,
      );
      return { rows, writable: true };
    } catch (error) {
      console.error(
        "School catalog unavailable",
        (error as NodeJS.ErrnoException).code,
      );
    }
  }
  return { rows: seed, writable: false };
});

export async function storageReady() {
  return (await catalog()).writable;
}

export async function list(key: Section): Promise<Entry[]> {
  const { rows, writable } = await catalog();
  const entries: Entry[] = rows
    .filter((row) => row.section === key)
    .map((row) => JSON.parse(row.body));
  if (key === "ppdb" && (!writable || !process.env.ADMIN_PASSWORD)) {
    entries[0].status = "Ditutup";
    entries[0].desc =
      "Pendaftaran online belum tersedia. Silakan hubungi sekolah untuk informasi pendaftaran.";
  }
  return entries;
}

export const destinations: Record<Section, string> = {
  berita: "/berita",
  guru: "/guru",
  jurusan: "/jurusan",
  galeri: "/galeri",
  prestasi: "/prestasi",
  fasilitas: "/",
  profil: "/",
  sejarah: "/profil/sejarah",
  struktur: "/profil/struktur-organisasi",
  kontak: "/kontak",
  ppdb: "/ppdb",
  kebijakan: "/kebijakan-privasi",
};
