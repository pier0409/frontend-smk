import { query as runQuery, schema } from "@/lib/database";
import { documents, applicantFields, stages } from "@/lib/admissions";
import { manage } from "./manage";
import { Delete } from "./Editor";

export default async function Applicants({ query }: { query: string }) {
  const rows = await runQuery(
    `SELECT id,body,status,created FROM ${schema}.applicants ORDER BY created DESC`,
  );
  const matches = rows
    .map((row) => ({
      id: String(row.id),
      created: String(row.created),
      status: String(row.status),
      data: JSON.parse(String(row.body)) as Record<string, string>,
    }))
    .filter((r) =>
      [r.id, r.data.name, r.data.nisn, r.status, r.data.first]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
  return (
    <>
      <p className="mb-4 text-sm text-zinc-600">
        {matches.length} pendaftar ditemukan
      </p>
      {matches.map(({ id, created, status, data }) => (
        <details key={id} className="mb-3 rounded-xl border p-4">
          <summary className="cursor-pointer font-semibold">
            {data.name} · {id.slice(0, 8).toUpperCase()}{" "}
            <span className="text-emerald-700"> · {status}</span>
          </summary>
          <p className="my-4 text-sm">
            {new Date(created).toLocaleString("id-ID", {
              timeZone: "Asia/Jakarta",
            })}{" "}
            WIB
          </p>
          <dl className="grid gap-4 sm:grid-cols-2">
            {Object.entries(applicantFields).map(([k, label]) => (
              <div key={k}>
                <dt className="text-xs text-zinc-500">{label}</dt>
                <dd>{data[k]}</dd>
              </div>
            ))}
          </dl>
          <div className="my-6 flex flex-wrap gap-3">
            {Object.entries(documents).map(([k, label]) => (
              <a
                key={k}
                className="text-sm text-emerald-700 underline"
                href={`/admin/dokumen?id=${id}&kind=${k}`}
                download
              >
                {label}
              </a>
            ))}
          </div>
          <form action={manage} className="flex flex-wrap items-end gap-3">
            <input type="hidden" name="section" value="pendaftar" />
            <input type="hidden" name="id" value={id} />
            <label>
              Status seleksi
              <select name="status" defaultValue={status}>
                {stages.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <button
              name="action"
              value="save"
              className="rounded-xl bg-emerald-700 p-3 text-sm font-semibold text-white"
            >
              Simpan status
            </button>
          </form>
          <Delete tab="pendaftar" id={id} />
        </details>
      ))}
    </>
  );
}
