import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  LogOut,
  Save,
  Users,
  Newspaper,
  GraduationCap,
  Inbox,
  ChevronRight,
  Plus,
} from "lucide-react";
import { readHome } from "@/lib/home";
import {
  destinations,
  list,
  section,
  sections,
  single,
  type Section,
} from "@/lib/school";
import { query, schema } from "@/lib/database";
import { logout, publish, signedIn } from "./actions";
import Editor, { Delete } from "./Editor";
import Applicants from "./Applicants";
import { labels } from "./catalog";

type Params = {
  tab?: string;
  edit?: string;
  saved?: string;
  error?: string;
  q?: string;
};
const tabs: Record<string, string> = {
  beranda: "Beranda",
  pendaftar: "Pendaftar PPDB",
  ...sections,
};
const link = (tab: string) => "/admin?tab=" + tab;

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  if (!(await signedIn())) redirect("/admin/login");
  const { tab = "beranda", edit, saved, error, q = "" } = await searchParams;
  if (!Object.hasOwn(tabs, tab)) redirect("/admin");
  const count = Number(
    (await query(`SELECT count(*) AS total FROM ${schema}.applicants`))[0]
      .total,
  );
  const href = section(tab)
    ? destinations[tab]
    : tab === "pendaftar"
      ? "/ppdb"
      : "/";
  return (
    <>
      <div className="mb-7 flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Dasbor Admin
        </h1>
        <form action={logout}>
          <button className="flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm hover:bg-zinc-100">
            <LogOut size={16} /> Keluar
          </button>
        </form>
      </div>
      <div className="mb-7 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { key: "pendaftar", Icon: Inbox, total: count },
          { key: "guru", Icon: Users, total: (await list("guru")).length },
          {
            key: "jurusan",
            Icon: GraduationCap,
            total: (await list("jurusan")).length,
          },
          {
            key: "berita",
            Icon: Newspaper,
            total: (await list("berita")).length,
          },
        ].map(({ key, Icon, total }) => (
          <Link
            key={key}
            href={link(key) + "#editor"}
            className="rounded-2xl border bg-white p-4 first:bg-emerald-900 first:text-white hover:shadow-md"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-2xl font-bold">{total}</span>
              <Icon size={22} />
            </div>
            <span className="text-sm">{tabs[key]}</span>
          </Link>
        ))}
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-[225px_minmax(0,1fr)]">
        <nav
          aria-label="Menu admin"
          className="grid grid-cols-2 gap-1 rounded-2xl border bg-white p-2 sm:grid-cols-3 lg:grid-cols-1"
        >
          {Object.entries(tabs).map(([key, title]) => (
            <Link
              key={key}
              href={link(key) + "#editor"}
              aria-current={key === tab ? "page" : undefined}
              className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium ${key === tab ? "bg-emerald-100 text-emerald-900" : "text-zinc-600 hover:bg-zinc-50"}`}
            >
              {title}
              {key === tab && <ChevronRight className="shrink-0" size={15} />}
            </Link>
          ))}
        </nav>
        <section
          id="editor"
          key={tab + (edit ?? "")}
          className="min-w-0 rounded-3xl border bg-white p-5 shadow-sm [overflow-wrap:anywhere] md:p-8 [&_select]:mt-2 [&_select]:block [&_select]:w-full [&_select]:rounded-xl [&_select]:border [&_select]:bg-white [&_select]:p-3"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">
              {edit === "new" ? "Tambah " : edit ? "Edit " : ""}
              {tabs[tab]}
            </h2>
            <Link
              href={href}
              className="flex items-center gap-1 text-sm text-emerald-700 hover:underline"
            >
              Lihat halaman <ArrowUpRight size={16} />
            </Link>
          </div>
          {error ? (
            <p
              role="alert"
              className="mb-5 rounded-xl bg-red-50 p-3 text-red-800"
            >
              Periksa {Object.hasOwn(labels, error) ? labels[error] : "data"}.
              Pastikan isian lengkap dan format benar.
            </p>
          ) : (
            saved && (
              <p
                role="status"
                className="mb-5 rounded-xl bg-emerald-50 p-3 text-emerald-800"
              >
                {tab === "beranda"
                  ? "Beranda berhasil diperbarui."
                  : "Perubahan tersimpan."}
              </p>
            )
          )}
          {tab === "beranda" ? (
            <HomeEditor />
          ) : tab === "pendaftar" ? (
            <>
              <Search tab={tab} query={q} />
              <Applicants query={q} />
            </>
          ) : (
            section(tab) && <Collection tab={tab} edit={edit} query={q} />
          )}
        </section>
      </div>
    </>
  );
}

function Search({ tab, query }: { tab: string; query: string }) {
  return (
    <form action="/admin" className="mb-5 flex items-end gap-2">
      <input type="hidden" name="tab" value={tab} />
      <input
        name="q"
        aria-label="Pencarian"
        placeholder="Cari data…"
        defaultValue={query}
        type="search"
        className="min-w-0"
      />
      <button className="rounded-xl bg-zinc-100 px-4 py-3 font-medium hover:bg-zinc-200">
        Cari
      </button>
    </form>
  );
}

async function Collection({
  tab,
  edit,
  query,
}: {
  tab: Section;
  edit?: string;
  query: string;
}) {
  const rows = await list(tab);
  if (single.has(tab)) return <Editor tab={tab} row={rows[0]} />;
  if (edit) {
    const row = rows.find((r) => r.id === edit);
    if (!row && edit !== "new") redirect(link(tab));
    return <Editor tab={tab} row={row} />;
  }
  const matches = rows.filter((row) =>
    Object.values(row).join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <Search tab={tab} query={query} />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-zinc-500">{matches.length} entri</span>
        <Link
          href={link(tab) + "&edit=new#editor"}
          className="flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          <Plus size={16} />
          Tambah {sections[tab]}
        </Link>
      </div>
      {tab === "struktur" && (
        <Link
          className="text-sm text-emerald-700 underline"
          href={link("profil")}
        >
          Ubah kepala sekolah di Profil
        </Link>
      )}
      {!matches.length && (
        <p className="py-10 text-center text-zinc-500">
          Belum ada data yang cocok.
        </p>
      )}
      {matches.map((item) => (
        <article key={item.id} className="border-t py-5">
          <div className="flex items-center gap-4">
            {(item.img || item.image) && (
              <img
                alt=""
                src={item.img || item.image}
                className="size-14 rounded-xl bg-emerald-50 object-cover"
              />
            )}
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{item.name || item.title}</h3>
              <p className="text-sm text-zinc-500">
                {[
                  item.category,
                  item.role,
                  item.year,
                  item.date,
                  item.featured === "Ya" ? "Utama" : "",
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <Link
              href={link(tab) + "&edit=" + item.id + "#editor"}
              className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800"
            >
              Edit
            </Link>
          </div>
          <Delete tab={tab} id={item.id} />
        </article>
      ))}
    </>
  );
}

async function HomeEditor() {
  const home = await readHome();
  return (
    <form action={publish} className="space-y-6">
      <p className="text-sm text-zinc-600">
        Perubahan langsung tampil di bagian atas beranda. Foto utama dan
        sambutan kepala sekolah dapat diubah di Profil & Visi Misi.
      </p>
      <label>
        Pengumuman (maks. 60 karakter)
        <input
          name="announcement"
          defaultValue={home.announcement}
          maxLength={60}
          required
        />
      </label>
      <label>
        Deskripsi sekolah (maks. 300 karakter)
        <textarea
          name="description"
          defaultValue={home.description}
          rows={5}
          maxLength={300}
          required
        />
      </label>
      <button className="flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800">
        <Save size={18} /> Simpan perubahan
      </button>
    </form>
  );
}
