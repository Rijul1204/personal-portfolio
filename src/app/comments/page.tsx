import type { Metadata } from "next";
import { Moderate } from "@/components/Moderate";

export const metadata: Metadata = { title: "Comments", robots: { index: false, follow: false } };

/** For the owner only: read the comments, and show or hide them. */
export default function CommentsPage() {
  return (
    <main className="read moderate">
      <h1>Comments</h1>
      <Moderate />
    </main>
  );
}
