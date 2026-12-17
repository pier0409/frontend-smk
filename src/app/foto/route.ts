import { db } from "@/lib/school";
export async function GET(request: Request) {
  const row = db()
    .prepare("SELECT mime,data FROM photos WHERE id=?")
    .get(new URL(request.url).searchParams.get("id"));
  if (!row) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(row.data as Uint8Array), {
    headers: {
      "Content-Type": String(row.mime),
      "X-Content-Type-Options": "nosniff",
    },
  });
}
