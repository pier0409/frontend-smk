import "server-only";
import { readFile } from "node:fs/promises";
import { postgres, query, schema, saveSetting } from "./database";
import { storageReady } from "./school";

const defaults = {
  announcement: "Pendaftaran PPDB Dibuka!",
  description:
    "Mempersiapkan generasi unggul dengan kurikulum berbasis industri terkini, fasilitas modern, dan tenaga pendidik profesional yang berdedikasi tinggi.",
};

export async function readHome(): Promise<typeof defaults> {
  if (!(await storageReady())) return defaults;
  try {
    const [row] = await query<{ value: string }>(
      `SELECT value FROM ${schema}.settings WHERE name='home'`,
    );
    if (row) return JSON.parse(row.value);
    // Existing local installations used a separate file before database settings.
    if (!postgres)
      return JSON.parse(await readFile(".school-data/home.json", "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT")
      console.error("Home settings unavailable");
  }
  return defaults;
}

export async function saveHome(content: typeof defaults) {
  await saveSetting("home", content);
}
