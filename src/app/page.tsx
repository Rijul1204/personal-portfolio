import type { Metadata } from "next";
import Image from "next/image";
import { Header, type MenuItem } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { LightPicture } from "@/components/LightPicture";
import { Points } from "@/components/Points";
import { Snow } from "@/components/Snow";
import type { ShapeName } from "@/components/shapes";
import { awards, channel, comingPosts, ideas, projects, site, skills, story } from "@/content";
import { person } from "@/person";
import { readPosts } from "@/posts";

/** One word can stand for several chapters: About holds the story with all jobs and the skills, Media holds YouTube, the blog and the ideas. */
const menu: MenuItem[] = [
  { id: "about", label: "About" },
  { id: "awards", label: "Awards" },
  { id: "projects", label: "Projects" },
  { id: "youtube", label: "Media" },
  { id: "contact", label: "Contact" },
];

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
      <Header items={menu} />
      <main>
        <Chapter shape="name" spin="still" id="home">
          <h1 className="hidden">{site.name}</h1>
          <p className="role">{site.role}</p>
          <p className="headline">{site.headline}</p>
        </Chapter>
        <Chapter shape="globe" spin="turn" id="about">
          <h2>My story</h2>
          <p>{site.summary}</p>
          <p className="quiet">{site.place}</p>
          <ol className="story">
            {story.map((step) => (
              <li key={step.title} className={step.golden ? "golden" : undefined} data-shape={step.shape} data-spin={TURNING.includes(step.shape) ? "turn" : "swing"}>
                <span className="time">{step.time}</span>
                <div className="picture"><LightPicture name={step.picture ?? step.shape} /></div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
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
          <dl>
            {skills.map((s) => (
              <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>
            ))}
          </dl>
        </Chapter>
        <Chapter shape="trophy" spin="turn" id="awards">
          <h2>Two times champion</h2>
          <p>Contests, awards and research.</p>
          <ul className="cards" tabIndex={0} aria-label="Awards">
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
          </ul>
        </Chapter>
        {projects.map((project, i) => (
          <Chapter key={project.title} shape={project.shape} spin={project.shape === "voice" ? "turn" : "swing"} id={i === 0 ? "projects" : undefined}>
            <h2>{project.title}</h2>
            {project.tagline && <p className="quiet">{project.tagline}</p>}
            <p>{project.text}</p>
            <p className="more">
              {project.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            </p>
          </Chapter>
        ))}
        <Chapter shape="pencil" id="youtube">
          <h2>{channel.title}</h2>
          <p className="quiet">My YouTube channel</p>
          <p>{channel.text}</p>
          <ul>
            {channel.videos.map((v) => (
              <li key={v.id}><a href={`https://www.youtube.com/watch?v=${v.id}`}>{v.title}</a></li>
            ))}
          </ul>
          <p className="buttons"><a href={channel.href}>Watch on YouTube</a></p>
        </Chapter>
        <Chapter shape="page" id="blog">
          <h2>Blog</h2>
          {readPosts("blog").map((post) => (
            <div key={post.slug}>
              <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
              <p>{post.summary}</p>
            </div>
          ))}
          {comingPosts.map((post) => (
            <div key={post.title}>
              <h3>{post.title}</h3>
              <p>{post.text}</p>
              <p className="quiet">Coming soon</p>
            </div>
          ))}
          <p><a href="/blog">All posts</a></p>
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
          <p className="buttons">
            {site.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </p>
        </Chapter>
      </main>
    </>
  );
}
