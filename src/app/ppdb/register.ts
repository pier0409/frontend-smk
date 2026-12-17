"use server";
import { randomUUID } from "node:crypto";
import { db, list } from "@/lib/school";
import { applicantFields, documents, stages } from "@/lib/admissions";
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
  const majors = list("jurusan");
  if (list("ppdb")[0].status !== "Dibuka")
    return { error: "Pendaftaran sudah ditutup." };
  if (
    first === second ||
    !majors.some((m) => m.id === first) ||
    (second && !majors.some((m) => m.id === second))
  )
    return { error: "Periksa pilihan jurusan. Pilih dua jurusan berbeda." };
  values.first = majors.find((m) => m.id === first)!.title;
  values.second = majors.find((m) => m.id === second)?.title ?? "—";
  const sql = db(),
    id = randomUUID();
  sql.exec("BEGIN IMMEDIATE");
  try {
    const result = sql
      .prepare("INSERT OR IGNORE INTO applicants VALUES(?,?,?,?,?)")
      .run(
        id,
        nisn,
        JSON.stringify(values),
        stages[0],
        new Date().toISOString(),
      );
    if (!result.changes) {
      sql.exec("ROLLBACK");
      return {
        error:
          "Pendaftaran tidak dapat diproses. Jika sudah pernah mendaftar, hubungi panitia.",
      };
    }
    const insert = sql.prepare("INSERT INTO documents VALUES(?,?,?,?)");
    for (const file of files) insert.run(id, file.key, file.mime, file.data);
    sql.exec("COMMIT");
    return { receipt: id.slice(0, 8).toUpperCase() };
  } catch (error) {
    sql.exec("ROLLBACK");
    throw error;
  }
}
