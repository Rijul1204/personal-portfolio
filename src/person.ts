import { awards, channel, site, university } from "./content";

const id = `${site.url}/#person`;

/** A short link to the person, for posts and pages. */
export const author = { "@type": "Person", "@id": id, name: site.name, url: site.url };

export const person = {
  ...author,
  image: `${site.url}/images/avatar.jpeg`,
  description: site.description,
  jobTitle: "Senior Software Engineer",
  worksFor: [
    { "@type": "Organization", name: "Samsung Electronics" },
    { "@type": "Organization", name: "GlaceIt", url: "https://glaceit.ca" },
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: university },
  address: { "@type": "PostalAddress", addressLocality: "Vancouver", addressCountry: "CA" },
  knowsLanguage: ["en", "bn"],
  knowsAbout: ["Distributed systems", "Cloud architecture", "AWS", "AI agents", "Algorithmic programming"],
  award: awards.filter((a) => a.isAward).map((a) => `${a.title}, ${a.where}`),
  sameAs: [...site.links.filter((l) => l.href.startsWith("https")).map((l) => l.href), channel.href],
};
