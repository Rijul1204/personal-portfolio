import type { Metadata } from "next";
import Image from "next/image";
import { picture } from "@/components/Article";
import { ContactLinks } from "@/components/ContactLinks";
import { GlassIcon, GlassLight } from "@/components/GlassIcon";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { LightPicture } from "@/components/LightPicture";
import { MovingRow } from "@/components/MovingRow";
import { Points } from "@/components/Points";
import { Snow } from "@/components/Snow";
import type { ShapeName } from "@/components/shapes";
import { awards, ideas, initiatives, site, skills, story } from "@/content";
import { person } from "@/person";
import { longDate, readingTime, readPosts } from "@/posts";

/** Round shapes turn. Flat shapes only swing, so that the reader never sees them from the side. */
const TURNING: ShapeName[] = ["globe", "trophy", "crystal", "bagel", "bowl"];

interface ChapterProps {
  shape: ShapeName | "name" | "hello";
  spin?: "still" | "turn" | "swing";
  id?: string;
  children: React.ReactNode;
}

function Chapter({ shape, spin = "swing", id, children }: ChapterProps) {
  return (
    <section id={id} data-shape={shape} data-spin={spin}>
      <div tabIndex={-1}>{children}</div>
    </section>
  );
}

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
};

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@type": "WebSite", name: site.name, url: site.url }} />
      <JsonLd data={{ "@type": "ProfilePage", url: site.url, mainEntity: person }} />
      <Points />
      <Snow />
      <Header />
      <GlassLight />
      <main>
        <Chapter shape="name" spin="still" id="home">
          <h1 className="hidden">{site.name}</h1>
          <p className="role">{site.role}</p>
          <p className="headline">{site.headline} <b>{site.mastery}</b></p>
        </Chapter>
        <Chapter shape="globe" spin="turn" id="about">
          <h2>My story</h2>
          <p>{site.summary}</p>
          <p className="quiet">{site.place}</p>
          <ol className="story">
            {story.map((step) => (
              <li key={step.title} className={step.golden ? "golden" : undefined} data-shape={step.shape} data-spin={TURNING.includes(step.shape) ? "turn" : "swing"}>
                <span className="time">{step.time}</span>
                <div className="picture"><LightPicture name={step.picture ?? step.shape} golden={step.golden} /></div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  {step.facts && (
                    <ul>
                      {step.facts.map((fact) => <li key={fact.title}><b>{fact.title}</b>{fact.text}</li>)}
                    </ul>
                  )}
                </div>
                {step.work && (
                  <details>
                    <summary>What I did there</summary>
                    {step.work.map((item) => (
                      <div key={item.title}><h4>{item.title}</h4><p>{item.text}</p></div>
                    ))}
                  </details>
                )}
              </li>
            ))}
          </ol>
        </Chapter>
        <Chapter shape="stars">
          <h2>Skills</h2>
          <ul className="skills glass">
            {skills.map(({ icon, title, text }) => (
              <li key={title}>
                <GlassIcon name={icon} />
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </Chapter>
        <Chapter shape="trophy" spin="turn" id="awards">
          <h2>Two times champion</h2>
          <p>Contests, awards and research.</p>
          <MovingRow className="cards" tabIndex={0} aria-label="Awards">
            {awards.map((award) => (
              <li key={award.where}>
                <div className="picture">
                  {award.photo
                    ? <Image src={award.photo} alt={`${award.title}, ${award.where}`} fill sizes="330px" />
                    : <LightPicture name={award.picture} />}
                </div>
                <h3>{award.title}</h3>
                <p>{award.where}</p>
                {award.text && <p className="quiet">{award.text}</p>}
              </li>
            ))}
          </MovingRow>
        </Chapter>
        {initiatives.map(({ title, tagline, text, shape, facts, links }, i) => (
          <Chapter key={title} shape={shape} spin={shape === "voice" ? "turn" : "swing"} id={i === 0 ? "initiatives" : undefined}>
            <h2>{title}</h2>
            <p className="quiet">{tagline}</p>
            <p>{text}</p>
            {facts && (
              <ul className="facts">
                {facts.map((fact) => <li key={fact.label}><b>{fact.value}</b>{fact.label}</li>)}
              </ul>
            )}
            {links && (
              <p className="more">
                {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
              </p>
            )}
          </Chapter>
        ))}
        <Chapter shape="page" id="blog">
          <h2>Blog</h2>
          <ul className="posts" tabIndex={0} aria-label="Posts">
            {readPosts("blog").map((post) => (
              <li key={post.slug}>
                <a href={`/blog/${post.slug}`}>
                  <Image src={picture("blog", post)} alt="" width={1200} height={675} sizes="(max-width: 900px) 90vw, 500px" />
                  <h3>{post.title}</h3>
                  <p>{longDate(post.date)}, {readingTime(post.body)} min read</p>
                </a>
              </li>
            ))}
          </ul>
        </Chapter>
        {ideas.length > 0 && (
          <Chapter shape="bulb" spin="turn" id="ideas">
            <h2>Ideas</h2>
            <ul>
              {ideas.map((idea) => <li key={idea.title}><b>{idea.title}</b>{idea.text}</li>)}
            </ul>
          </Chapter>
        )}
        <Chapter shape="hello" spin="still" id="contact">
          <h2>Get in touch</h2>
          <ContactLinks links={site.links} />
        </Chapter>
      </main>
    </>
  );
}
