import { query, schema, configured } from "@/lib/database";
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("id");
  if (!configured || !id) return new Response(null, { status: 404 });
  const [row] = await query(
    `SELECT mime,data FROM ${schema}.photos WHERE id=$1`,
    id,
  );
  if (!row) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(row.data as Uint8Array), {
    headers: {
      "Content-Type": String(row.mime),
      "X-Content-Type-Options": "nosniff",
    },
  });
}
