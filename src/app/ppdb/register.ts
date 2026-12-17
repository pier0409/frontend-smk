"use server";
import { randomUUID } from "node:crypto";
import { atomic, schema, type Command } from "@/lib/database";
import { list } from "@/lib/school";
import {
  applicantFields,
  documents,
  stages,
  maxTotalBytes,
} from "@/lib/admissions";
import { upload } from "@/lib/uploads";

export async function register(form: FormData) {
  const values: Record<string, string> = {};
  for (const key of Object.keys(applicantFields)) {
    const value = form.get(key);
    if (
      typeof value !== "string" ||
      (!value.trim() && key !== "second") ||
      value.length > 200
    )
      return { error: "Periksa kelengkapan data." };
    values[key] = value.trim();
  }
  const { nisn, nik, phone, birthday, first, second } = values;
  if (
    !/^\d{10}$/.test(nisn) ||
    !/^\d{16}$/.test(nik) ||
    !/^\+?\d{8,15}$/.test(phone) ||
    !/^\d{4}-\d\d-\d\d$/.test(birthday) ||
    !(Date.parse(birthday) < Date.now()) ||
    form.get("consent") !== "on"
  )
    return {
      error:
        "Periksa identitas, tanggal lahir, nomor WhatsApp, dan persetujuan.",
    };
  const files = [];
  for (const [key, label] of Object.entries(documents)) {
    const file = await upload(form.get(key), key !== "photo");
    if (!file)
      return {
        error: label + " tidak valid. Periksa format dan ukuran berkas.",
      };
    files.push({ key, ...file });
  }
  if (
    files.reduce((total, file) => total + file.data.length, 0) > maxTotalBytes
  )
    return { error: "Ukuran total dokumen maksimal 4 MB." };
  const majors = await list("jurusan");
  if ((await list("ppdb"))[0].status !== "Dibuka")
    return { error: "Pendaftaran sudah ditutup." };
  if (
    first === second ||
    !majors.some((m) => m.id === first) ||
    (second && !majors.some((m) => m.id === second))
  )
    return { error: "Periksa pilihan jurusan. Pilih dua jurusan berbeda." };
  values.first = majors.find((m) => m.id === first)!.title;
  values.second = majors.find((m) => m.id === second)?.title ?? "—";
  const id = randomUUID();
  const commands: Command[] = [
    [
      `INSERT INTO ${schema}.applicants VALUES($1,$2,$3,$4,$5)`,
      id,
      nisn,
      JSON.stringify(values),
      stages[0],
      new Date().toISOString(),
    ],
  ];
  for (const file of files)
    commands.push([
      `INSERT INTO ${schema}.documents VALUES($1,$2,$3,$4)`,
      id,
      file.key,
      file.mime,
      file.data,
    ]);
  try {
    await atomic(commands);
    return { receipt: id.slice(0, 8).toUpperCase() };
  } catch (error) {
    const reason = error as { code?: string; errcode?: number };
    if (reason.code === "23505" || reason.errcode === 2067) {
      return {
        error:
          "Pendaftaran tidak dapat diproses. Jika sudah pernah mendaftar, hubungi panitia.",
      };
    }
    // Avoid logging driver errors with student identifiers or document data.
    console.error("Registration failed", reason.code);
    return {
      error:
        "Pendaftaran gagal disimpan. Silakan coba lagi atau hubungi panitia.",
    };
  }
}
