import { list } from "@/lib/school";
import Form from "./Form";
import Link from "next/link";

export default async function Page() {
  const settings = (await list("ppdb"))[0],
    majors = (await list("jurusan")).map(({ title, id }) => ({ title, id }));
  return (
    <div className="bg-emerald-50/50 px-4 py-14">
      <section className="mx-auto max-w-3xl">
        <p className="font-bold text-emerald-700">PPDB SMK Fauzaniyyah</p>
        <h1 className="my-3 text-3xl font-bold">{settings.title}</h1>
        <p className="mb-8 whitespace-pre-line text-zinc-600">
          {settings.desc}
        </p>
        {settings.status === "Dibuka" && majors.length ? (
          <Form majors={majors} />
        ) : (
          <p>
            Pendaftaran sedang ditutup.{" "}
            <Link href="/kontak" className="underline">
              Hubungi panitia
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}
