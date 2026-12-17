"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { signedIn } from "./actions";
import {
  db,
  fields,
  section,
  single,
  list,
  lines,
  type Entry,
} from "@/lib/school";
import { long, options, optional, pictures, social } from "./catalog";
import { stages } from "@/lib/admissions";
import { upload } from "@/lib/uploads";

const get = (data: FormData, k: string) => String(data.get(k) ?? "").trim();
const url = (value: string) =>
  URL.canParse(value) && new URL(value).protocol === "https:";
const image = (value: string) =>
  url(value) || /^\/(bg\.png|logo\.png|foto\?id=[a-f0-9-]{36})$/.test(value);

function cleanPhotos() {
  db().exec(
    "DELETE FROM photos WHERE NOT EXISTS (SELECT 1 FROM content WHERE instr(content.body, '/foto?id=' || photos.id)>0)",
  );
}

export async function manage(data: FormData) {
  if (!(await signedIn())) redirect("/admin/login");
  const key = get(data, "section"),
    id = get(data, "id"),
    action = get(data, "action");
  const sql = db();
  if (key === "pendaftar") {
    const status = get(data, "status");
    if (action === "delete" && get(data, "confirm") === "on")
      sql.prepare("DELETE FROM applicants WHERE id=?").run(id);
    else if (action === "save" && stages.includes(status))
      sql.prepare("UPDATE applicants SET status=? WHERE id=?").run(status, id);
    else redirect("/admin?tab=pendaftar&error=1");
  } else {
    if (!section(key)) redirect("/admin");
    const current = list(key).find((row) => row.id === id);
    if ((id && !current) || (!id && single.has(key)))
      redirect("/admin?tab=" + key + "&error=1");
    if (action === "delete") {
      if (!current || single.has(key) || get(data, "confirm") !== "on")
        redirect("/admin?tab=" + key + "&error=1");
      sql.prepare("DELETE FROM content WHERE section=? AND id=?").run(key, id);
      cleanPhotos();
    } else {
      const entry: Entry = { ...current, id: id || randomUUID() };
      const photos = [];
      for (const k of fields(key)) {
        let value = get(data, k);
        function invalid(): never {
          redirect(`/admin?tab=${key}&edit=${id || "new"}&error=${k}#editor`);
        }
        const file = data.get("file-" + k);
        if (pictures.includes(k) && file instanceof File && file.size) {
          const photo = await upload(file);
          if (!photo) invalid();
          const photoId = randomUUID();
          photos.push({ id: photoId, ...photo });
          value = "/foto?id=" + photoId;
        }
        const allowed = options[key + "." + k] ?? options[k];
        if (
          (!value && !optional(key, k)) ||
          value.length > (long.includes(k) ? 20000 : 500) ||
          (allowed && !allowed.includes(value))
        )
          invalid();
        if (
          (value && pictures.includes(k) && !image(value)) ||
          (social.includes(k) && value && !url(value)) ||
          (k === "images" && !lines(value).every(image))
        )
          invalid();
        if (k === "category" && value === "Semua") invalid();
        entry[k] = value;
      }
      sql.exec("BEGIN IMMEDIATE");
      try {
        for (const photo of photos)
          sql
            .prepare("INSERT INTO photos VALUES(?,?,?)")
            .run(photo.id, photo.mime, photo.data);
        if (key === "berita" && entry.featured === "Ya")
          sql
            .prepare(
              "UPDATE content SET body=json_set(body,'$.featured','Tidak') WHERE section='berita'",
            )
            .run();
        sql
          .prepare(
            "INSERT INTO content VALUES(?,?,?) ON CONFLICT(section,id) DO UPDATE SET body=excluded.body",
          )
          .run(key, entry.id, JSON.stringify(entry));
        if (current) cleanPhotos();
        sql.exec("COMMIT");
      } catch (error) {
        sql.exec("ROLLBACK");
        throw error;
      }
    }
  }
  revalidatePath("/", "layout");
  redirect("/admin?tab=" + key + "&saved=1#editor");
}
