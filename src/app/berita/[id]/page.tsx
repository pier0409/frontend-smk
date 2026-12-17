import View from "./View";
import { list } from "@/lib/school";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const row = (await list("berita")).find((item) => item.id === id);
  if (!row) notFound();
  return <View article={row} />;
}
