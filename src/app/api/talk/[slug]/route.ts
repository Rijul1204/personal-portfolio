import { type Comment, isOwnPage, isPost, senderOf, talkDatabase, type Talk } from "@/talk";

type Context = { params: Promise<{ slug: string }> };

const COMMENTS_A_DAY = 5;
const MOST_WAITING = 300;
const LIKES_A_DAY = 3000;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const no = (status: number, error: string) => Response.json({ error }, { status });
const text = (value: unknown, most: number) => (typeof value === "string" && value.trim().length <= most ? value.trim() : "");

export async function GET(_: Request, { params }: Context) {
  const { slug } = await params;
  const sql = talkDatabase();
  if (!sql) return no(503, "No database");
  if (!isPost(slug)) return no(404, "No such post");
  const [likes, comments] = await sql.transaction([
    sql`select count(*)::int as n from likes where post = ${slug}`,
    sql`select id, name, body, written_at from comments where post = ${slug} and status = 'shown' order by written_at limit 500`,
  ]);
  const talk: Talk = { likes: likes[0].n, comments: comments as Comment[] };
  // One answer for all readers: many readers cost one look at the database.
  return Response.json(talk, { headers: { "cache-control": "public, s-maxage=30, stale-while-revalidate=300" } });
}

export async function POST(request: Request, { params }: Context) {
  const { slug } = await params;
  const sql = talkDatabase();
  if (!sql) return no(503, "No database");
  if (!isOwnPage(request)) return no(403, "Not from this site");
  if (!isPost(slug)) return no(404, "No such post");
  const input = await request.json().catch(() => null);
  if (!input || typeof input !== "object") return no(400, "No content");

  if (input.kind === "like") {
    if (typeof input.visitor !== "string" || !UUID.test(input.visitor)) return no(400, "No visitor");
    if (input.on === true) {
      await sql`insert into likes (post, visitor) select ${slug}, ${input.visitor}::uuid
        where (select count(*) from likes where liked_at > now() - interval '1 day') < ${LIKES_A_DAY}
        on conflict do nothing`;
    } else {
      await sql`delete from likes where post = ${slug} and visitor = ${input.visitor}::uuid`;
    }
    return Response.json({ ok: true });
  }

  if (input.kind === "comment") {
    // People do not see this field. Programs that fill in each field do.
    if (input.website) return Response.json({ ok: true });
    const [name, body] = [text(input.name, 60), text(input.body, 2000)];
    if (!name || !body) return no(400, "A name and a comment are needed");
    const sender = senderOf(request);
    const saved = await sql`insert into comments (post, name, body, sender) select ${slug}, ${name}, ${body}, ${sender}
      where (select count(*) from comments where sender = ${sender} and written_at > now() - interval '1 day') < ${COMMENTS_A_DAY}
      and (select count(*) from comments where status = 'waiting') < ${MOST_WAITING}
      returning id`;
    return saved.length > 0 ? Response.json({ ok: true }) : no(429, "Too many comments today");
  }
  return no(400, "Unknown kind");
}
