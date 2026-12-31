import { isOwner, talkDatabase } from "@/talk";

const no = (status: number, error: string) => Response.json({ error }, { status, headers: { "cache-control": "no-store" } });

/** The comments for the owner: the waiting ones first. */
export async function GET(request: Request) {
  const sql = talkDatabase();
  if (!sql) return no(503, "No database");
  if (!isOwner(request)) return no(401, "Not the owner");
  const comments = await sql`select id, post, name, body, status, written_at from comments
    order by status = 'waiting' desc, written_at desc limit 300`;
  return Response.json({ comments }, { headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  const sql = talkDatabase();
  if (!sql) return no(503, "No database");
  if (!isOwner(request)) return no(401, "Not the owner");
  const input = await request.json().catch(() => null);
  if (!/^\d{1,18}$/.test(String(input?.id)) || !["shown", "hidden"].includes(input?.status)) return no(400, "Wrong input");
  await sql`update comments set status = ${input.status} where id = ${input.id}`;
  return Response.json({ ok: true });
}
