import type { ContactLink } from "@/content";
import { GlassIcon } from "./GlassIcon";

/** One row for each way to reach the owner. */
export function ContactLinks({ links }: { links: ContactLink[] }) {
  return (
    <ul className="contacts">
      {links.map(({ label, text, icon, href }) => (
        <li key={href}>
          <a href={href}>
            <i className="glass"><GlassIcon name={icon} /></i>
            <span><b>{label}</b>{text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
