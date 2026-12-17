import { list } from "@/lib/school";
export default async function Page() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-20">
      <h1 className="mb-6 text-4xl font-bold text-emerald-900">
        Syarat dan Ketentuan
      </h1>
      <p className="whitespace-pre-line leading-8">
        {(await list("kebijakan"))[0].terms}
      </p>
    </article>
  );
}
