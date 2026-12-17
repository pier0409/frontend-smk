import { fields, type Entry, type Section, single, list } from "@/lib/school";
import {
  labels,
  options,
  long,
  multiline,
  pictures,
  optional,
  social,
} from "./catalog";
import { manage } from "./manage";
import PhotoInput from "./PhotoInput";
import Link from "next/link";

export function Delete({ tab, id }: { tab: string; id: string }) {
  return (
    <details className="mt-4 text-sm text-red-700">
      <summary className="cursor-pointer">Hapus</summary>
      <form action={manage} className="mt-3 space-y-3 rounded-xl bg-red-50 p-4">
        <input type="hidden" name="section" value={tab} />
        <input type="hidden" name="id" value={id} />
        <label>
          <input type="checkbox" name="confirm" required className="!w-auto" />{" "}
          Saya yakin ingin menghapus data ini
          {tab === "pendaftar" ? " beserta seluruh dokumen" : ""}.
        </label>
        <button
          name="action"
          value="delete"
          className="rounded-lg bg-red-700 px-4 py-2 text-white"
        >
          Hapus permanen
        </button>
      </form>
    </details>
  );
}

export default async function Editor({
  tab,
  row,
}: {
  tab: Section;
  row?: Entry;
}) {
  const categories = [...new Set((await list(tab)).map((r) => r.category))];
  return (
    <form action={manage} className="grid min-w-0 gap-5 md:grid-cols-2">
      <input type="hidden" name="section" value={tab} />
      <input type="hidden" name="id" value={row?.id ?? ""} />
      {fields(tab).map((k) => {
        const opts = options[tab + "." + k] ?? options[k];
        const photo = pictures.includes(k);
        const props = {
          name: k,
          defaultValue: row?.[k] ?? "",
          required: !optional(tab, k) && !photo,
        };
        return (
          <div
            key={k}
            className={
              long.includes(k) || photo ? "min-w-0 md:col-span-2" : "min-w-0"
            }
          >
            <label>
              {labels[k]}
              {photo ? " (URL atau unggahan)" : ""}
              {optional(tab, k) ? " (opsional)" : ""}
              {multiline.includes(k) && (
                <span className="block text-xs font-normal text-zinc-500">
                  Satu {k === "content" ? "paragraf" : "entri"} per baris
                </span>
              )}
              {opts ? (
                <select {...props} defaultValue={row?.[k] ?? opts[0]}>
                  {opts.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              ) : long.includes(k) ? (
                <textarea
                  {...props}
                  maxLength={20000}
                  rows={k === "content" ? 10 : 4}
                />
              ) : (
                <input
                  {...props}
                  list={k === "category" ? "categories" : undefined}
                  maxLength={500}
                  type={
                    k === "email"
                      ? "email"
                      : social.includes(k)
                        ? "url"
                        : "text"
                  }
                  placeholder={
                    photo || social.includes(k) ? "https://…" : undefined
                  }
                />
              )}
            </label>
            {k === "category" && (
              <datalist id="categories">
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </datalist>
            )}
            {photo && (
              <label className="mt-2 text-zinc-500">
                Atau unggah {labels[k].toLowerCase()} JPG / PNG hingga 2 MB
                <PhotoInput name={"file-" + k} />
              </label>
            )}
          </div>
        );
      })}
      <div className="flex items-center gap-5 md:col-span-2">
        <button
          className="rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white"
          name="action"
          value="save"
        >
          Simpan perubahan
        </button>
        {!single.has(tab) && <Link href={"/admin?tab=" + tab}>Batal</Link>}
      </div>
    </form>
  );
}
