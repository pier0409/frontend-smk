import { list } from "@/lib/school";
import { Users, GraduationCap } from "lucide-react";

export default async function Structure() {
  const profile = (await list("profil"))[0];
  return (
    <section className="bg-zinc-50 py-16 text-center">
      <p className="font-semibold text-emerald-700">Manajemen Sekolah</p>
      <h1 className="mt-2 mb-10 text-4xl font-bold">Struktur Organisasi</h1>
      <div className="mx-auto max-w-sm rounded-3xl bg-emerald-900 p-8 text-white">
        <GraduationCap size={40} className="mx-auto mb-3" />
        Kepala Sekolah
        <h2 className="mt-2 text-xl font-bold">{profile.principal}</h2>
      </div>
      <div className="mx-auto h-10 w-px bg-emerald-300" />
      <div className="mx-auto grid max-w-6xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {(await list("struktur")).map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <Users className="mx-auto mb-3 text-emerald-700" />
            <p className="text-sm text-emerald-800">{item.role}</p>
            <h2 className="mt-2 text-lg font-bold">{item.name}</h2>
          </article>
        ))}
      </div>
    </section>
  );
}
