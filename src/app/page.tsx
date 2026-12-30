import { Header, type MenuItem } from "@/components/Header";
import { Points } from "@/components/Points";
import { Snow } from "@/components/Snow";
import type { ShapeName } from "@/components/shapes";
import { achievements, channel, comingPosts, education, ideas, jobs, projects, site, skills } from "@/content";
import { readPosts } from "@/posts";

const menu: MenuItem[] = [
  { id: "about", label: "About" },
  { id: "resume", label: "Resume", phone: null },
  { id: "projects", label: "Projects" },
  { id: "youtube", label: "YouTube", phone: "Media" },
  { id: "blog", label: "Blog", phone: null },
  ...(ideas.length > 0 ? [{ id: "ideas", label: "Ideas", phone: null }] : []),
  { id: "contact", label: "Contact" },
];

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

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/avatar.jpeg`,
  jobTitle: site.role,
  alumniOf: education.title,
  sameAs: [...site.links.filter((l) => l.href.startsWith("https")).map((l) => l.href), channel.href],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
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
          <h2>Summary</h2>
          <p>{site.summary}</p>
          <p className="quiet">{site.place}</p>
        </Chapter>
        {jobs.map((job, i) => (
          <Chapter key={job.company} shape={job.shape} spin={["crystal", "bagel", "bowl"].includes(job.shape) ? "turn" : "swing"} id={i === 0 ? "resume" : undefined}>
            <h2>{job.company}</h2>
            <p className="quiet">
              {job.role}
              {job.time && <><br />{job.time}</>}
            </p>
            {job.points.map((point, k) => (
              <details key={point.title} open={k === 0}>
                <summary>{point.title}</summary>
                <p>{point.text}</p>
              </details>
            ))}
          </Chapter>
        ))}
        <Chapter shape="book">
          <h2>Education</h2>
          <h3>{education.title}</h3>
          <p>{education.text}</p>
        </Chapter>
        <Chapter shape="trophy" spin="turn">
          <h2>Achievements</h2>
          <ul>
            {achievements.map((a) => (
              <li key={a.title}><b>{a.title}</b>{a.text}</li>
            ))}
          </ul>
        </Chapter>
        <Chapter shape="stars">
          <h2>Skills</h2>
          <dl>
            {skills.map((s) => (
              <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>
            ))}
          </dl>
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
