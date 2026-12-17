import "server-only";
import { readFile, mkdir, rename, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";

const defaults = {
  announcement: "Pendaftaran PPDB Dibuka!",
  description:
    "Mempersiapkan generasi unggul dengan kurikulum berbasis industri terkini, fasilitas modern, dan tenaga pendidik profesional yang berdedikasi tinggi.",
};

export async function readHome(): Promise<typeof defaults> {
  try {
    return JSON.parse(await readFile(".school-data/home.json", "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return defaults;
    throw error;
  }
}

export async function saveHome(content: typeof defaults) {
  await mkdir(".school-data", { recursive: true });
  const temp = ".school-data/" + randomUUID();
  await writeFile(temp, JSON.stringify(content));
  await rename(temp, ".school-data/home.json");
}
