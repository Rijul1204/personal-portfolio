import Image from "next/image";
import { Curves } from "./Curves";

/** A picture in a post, a little wider than the text. */
function Picture({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="wide">
      <Image src={src} alt={alt} width={1600} height={900} sizes="(max-width: 940px) 100vw, 900px" />
    </figure>
  );
}

/** What a post can use between its paragraphs. */
export const postParts = { Picture, Curves };
