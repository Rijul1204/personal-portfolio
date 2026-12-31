import { createHmac, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { readPosts } from "./posts";

/** Likes and comments. The tables stand in sql/001_talk.sql. */
export interface Comment {
  id: string;
  name: string;
  body: string;
  written_at: string;
}
export interface Talk {
  likes: number;
  comments: Comment[];
}

/** `null` when this deployment has no database, for example a preview. Then the page shows no likes and comments. */
export function talkDatabase() {
  const url = process.env.TALK_DATABASE_URL;
  return url && process.env.TALK_SECRET ? neon(url) : null;
}

export const isPost = (slug: string) => readPosts("blog").some((post) => post.slug === slug);

/** A keyed hash of the address of the sender. It only serves to stop floods. */
export function senderOf(request: Request): string {
  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return createHmac("sha256", process.env.TALK_SECRET!).update(address).digest("hex").slice(0, 32);
}

/** Only the pages of this site may write. */
export function isOwnPage(request: Request): boolean {
  const origin = request.headers.get("origin");
  return !!origin && URL.canParse(origin) && new URL(origin).host === request.headers.get("host");
}

/** The owner proves who they are with the secret of the site. */
export function isOwner(request: Request): boolean {
  const secret = process.env.TALK_SECRET;
  const given = request.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  if (!secret) return false;
  const hash = (text: string) => createHmac("sha256", secret).update(text).digest();
  return timingSafeEqual(hash(given), hash(secret));
}
