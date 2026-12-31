"use client";

import { useCallback, useEffect, useState } from "react";
import type { Comment } from "@/talk";

type Row = Comment & { post: string; status: "waiting" | "shown" | "hidden" };

const WORDS = { waiting: "Waits for you", shown: "On the page", hidden: "Hidden" };

export function Moderate() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [note, setNote] = useState("Loading");

  const call = useCallback(
    (init?: RequestInit) =>
      fetch("/api/moderate", { ...init, headers: { authorization: `Bearer ${localStorage.getItem("owner") ?? ""}`, "content-type": "application/json" } }),
    [],
  );
  const load = useCallback(async () => {
    const answer = await call().catch(() => null);
    if (answer?.ok) {
      setRows((await answer.json()).comments);
      setNote("");
    } else setNote(answer?.status === 401 ? "Open this page with your private link." : "This did not work. Please load the page again.");
  }, [call]);

  useEffect(() => {
    // The private link carries the secret behind the #. This part never goes to a server log.
    if (location.hash.length > 20) {
      localStorage.setItem("owner", location.hash.slice(1));
      history.replaceState(null, "", location.pathname);
    }
    void load();
  }, [load]);

  const set = async (id: string, status: "shown" | "hidden") => {
    const answer = await call({ method: "POST", body: JSON.stringify({ id, status }) }).catch(() => null);
    if (!answer?.ok) setNote("This did not work. Please try again.");
    await load();
  };

  return (
    <>
      <p role="status">{note || (rows?.length === 0 && "No comments yet.")}</p>
      <ul>
        {rows?.map((c) => (
          <li key={c.id}>
            <b>{c.name}</b> <span>{WORDS[c.status]}, {c.post}, {new Date(c.written_at).toLocaleString("en-CA")}</span>
            <p>{c.body}</p>
            {c.status !== "shown" && <button type="button" onClick={() => set(c.id, "shown")}>Show it on the page</button>}
            {c.status !== "hidden" && <button type="button" onClick={() => set(c.id, "hidden")}>Hide it</button>}
          </li>
        ))}
      </ul>
    </>
  );
}
