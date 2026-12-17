"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { atomic, query, schema, postgres, type Command } from "@/lib/database";
import { signedIn } from "./actions";
import {
  storageReady,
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

const cleanPhotos: Command = [
  `DELETE FROM ${schema}.photos WHERE NOT EXISTS (
    SELECT 1 FROM ${schema}.content WHERE body LIKE '%/foto?id=' || photos.id || '%'
  )`,
];

export async function manage(data: FormData) {
  if (!(await signedIn())) redirect("/admin/login");
  const key = get(data, "section"),
    id = get(data, "id"),
    action = get(data, "action");
  if (!(await storageReady())) redirect("/admin/login?error=config");
  if (key === "pendaftar") {
    const status = get(data, "status");
    if (action === "delete" && get(data, "confirm") === "on")
      await query(`DELETE FROM ${schema}.applicants WHERE id=$1`, id);
    else if (action === "save" && stages.includes(status))
      await query(
        `UPDATE ${schema}.applicants SET status=$1 WHERE id=$2`,
        status,
        id,
      );
    else redirect("/admin?tab=pendaftar&error=1");
  } else {
    if (!section(key)) redirect("/admin");
    const current = (await list(key)).find((row) => row.id === id);
    if ((id && !current) || (!id && single.has(key)))
      redirect("/admin?tab=" + key + "&error=1");
    if (action === "delete") {
      if (!current || single.has(key) || get(data, "confirm") !== "on")
        redirect("/admin?tab=" + key + "&error=1");
      await atomic([
        [`DELETE FROM ${schema}.content WHERE section=$1 AND id=$2`, key, id],
        cleanPhotos,
      ]);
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
      const commands: Command[] = photos.map((photo) => [
        `INSERT INTO ${schema}.photos VALUES ($1,$2,$3)`,
        photo.id,
        photo.mime,
        photo.data,
      ]);
      if (key === "berita" && entry.featured === "Ya") {
        const update = postgres
          ? `jsonb_set(body::jsonb,'{featured}','"Tidak"')::text`
          : "json_set(body,'$.featured','Tidak')";
        commands.push([
          `UPDATE ${schema}.content SET body=${update} WHERE section='berita'`,
        ]);
      }
      commands.push([
        `INSERT INTO ${schema}.content(section,id,body) VALUES($1,$2,$3)
        ON CONFLICT(section,id) DO UPDATE SET body=excluded.body`,
        key,
        entry.id,
        JSON.stringify(entry),
      ]);
      if (current) commands.push(cleanPhotos);
      await atomic(commands);
    }
  }
  revalidatePath("/", "layout");
  redirect("/admin?tab=" + key + "&saved=1#editor");
}
