"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import type { Talk as TalkData } from "@/talk";

const day = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { dateStyle: "long" });

/** A random number for this browser, so that one reader gives one like. It says nothing about the reader. */
function visitor(): string {
  const known = localStorage.getItem("visitor");
  if (known) return known;
  const made = crypto.randomUUID();
  localStorage.setItem("visitor", made);
  return made;
}

/** Like and comments below a post. Loads only when the reader comes near. */
export function Talk({ slug }: { slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const [talk, setTalk] = useState<TalkData | null>(null);
  const [liked, setLiked] = useState(false);
  const [state, setState] = useState<"" | "sending" | "sent" | "many" | "failed">("");
  const url = `/api/talk/${slug}`;

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      fetch(url)
        .then((answer) => (answer.ok ? answer.json() : null))
        .then((data: TalkData | null) => {
          if (!data) return;
          const mine = localStorage.getItem(`liked:${slug}`) === "yes";
          setLiked(mine);
          // The shared answer can be some seconds old and miss the own like.
          setTalk(mine ? { ...data, likes: Math.max(1, data.likes) } : data);
        })
        .catch(() => {});
    }, { rootMargin: "900px" });
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, [slug, url]);

  const send = (body: object) =>
    fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

  const like = () => {
    const on = !liked;
    const set = (now: boolean, by: number) => {
      setLiked(now);
      setTalk((old) => old && { ...old, likes: Math.max(0, old.likes + by) });
      localStorage.setItem(`liked:${slug}`, now ? "yes" : "no");
    };
    set(on, on ? 1 : -1);
    send({ kind: "like", visitor: visitor(), on })
      .then((answer) => !answer.ok && set(!on, on ? -1 : 1))
      .catch(() => set(!on, on ? -1 : 1));
  };

  const write = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setState("sending");
    const answer = await send({ kind: "comment", ...Object.fromEntries(new FormData(form)) }).catch(() => null);
    if (answer?.ok) form.reset();
    setState(answer?.ok ? "sent" : answer?.status === 429 ? "many" : "failed");
  };

  return (
    <section className="talk" ref={ref} aria-label="Like and comments">
      {talk && (
        <>
          <button type="button" className="like" aria-pressed={liked} onClick={like}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.5 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 6.3-8.5 11.3-8.5 11.3z" /></svg>
            {liked ? "You like this" : "Like"} <b>{talk.likes}</b>
          </button>
          <h2>Comments</h2>
          {talk.comments.length === 0 && <p>Nobody has written yet. You can be the first.</p>}
          <ul>
            {talk.comments.map((c) => (
              <li key={c.id}><b>{c.name}</b> <time dateTime={c.written_at}>{day(c.written_at)}</time><p>{c.body}</p></li>
            ))}
          </ul>
          <form onSubmit={write}>
            <label>Name<input name="name" maxLength={60} required autoComplete="name" /></label>
            <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <label>Comment<textarea name="body" rows={4} maxLength={2000} required /></label>
            <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send"}</button>
            <p role="status">
              {state === "sent" && "Thank you. Your comment appears here after Rijul has read it."}
              {state === "many" && "You wrote a lot today. Please try again tomorrow."}
              {state === "failed" && "This did not work. Your text is still here: please try again."}
            </p>
          </form>
        </>
      )}
    </section>
  );
}
