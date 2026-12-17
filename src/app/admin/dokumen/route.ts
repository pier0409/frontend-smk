import { signedIn } from "../actions";
import { query, schema } from "@/lib/database";
import { documents } from "@/lib/admissions";
export async function GET(request: Request) {
  if (!(await signedIn())) return new Response(null, { status: 401 });
  const params = new URL(request.url).searchParams;
  const kind = params.get("kind") ?? "";
  if (!Object.hasOwn(documents, kind))
    return new Response(null, { status: 404 });
  const [row] = await query(
    `SELECT mime,data FROM ${schema}.documents WHERE applicant=$1 AND kind=$2`,
    params.get("id"),
    kind,
  );
  if (!row) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(row.data as Uint8Array), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Disposition": `attachment; filename="${kind}.${String(row.mime).split("/")[1]}"`,
    },
  });
}
