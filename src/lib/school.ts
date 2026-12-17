import "server-only";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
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

let connection: DatabaseSync | undefined;
export function db() {
  if (connection) return connection;
  mkdirSync(".school-data", { recursive: true, mode: 0o700 });
  const sql = new DatabaseSync(".school-data/school.sqlite");
  sql.exec(`
 PRAGMA busy_timeout=5000;
 PRAGMA foreign_keys=ON;
 PRAGMA secure_delete=ON;
 CREATE TABLE IF NOT EXISTS content(section TEXT,id TEXT,body TEXT,PRIMARY KEY(section,id));
 CREATE TABLE IF NOT EXISTS photos(id TEXT PRIMARY KEY, mime TEXT, data BLOB);
 CREATE TABLE IF NOT EXISTS applicants(id TEXT PRIMARY KEY,nisn TEXT UNIQUE,body TEXT,status TEXT,created TEXT);
 CREATE TABLE IF NOT EXISTS documents(applicant TEXT REFERENCES applicants(id) ON DELETE CASCADE,kind TEXT,mime TEXT,data BLOB,PRIMARY KEY(applicant,kind));
 `);
  if (!sql.prepare("PRAGMA user_version").get()?.user_version) {
    sql.exec("BEGIN IMMEDIATE");
    try {
      const put = sql.prepare("INSERT OR IGNORE INTO content VALUES(?,?,?)");
      for (const [key, rows] of Object.entries(initial)) {
        for (const row of [...rows].reverse())
          put.run(
            key,
            row.id,
            JSON.stringify({
              ...row,
              ...("featured" in row
                ? { featured: row.featured ? "Ya" : "Tidak" }
                : {}),
            }),
          );
      }
      sql.exec("PRAGMA user_version=1; COMMIT");
    } catch (error) {
      sql.exec("ROLLBACK");
      throw error;
    }
  }
  connection = sql;
  return sql;
}
export function list(key: Section): Entry[] {
  return db()
    .prepare("SELECT body FROM content WHERE section=? ORDER BY rowid DESC")
    .all(key)
    .map((row) => JSON.parse(String(row.body)));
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
