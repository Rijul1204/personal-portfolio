export interface MenuItem {
  /** The chapter of the home page. */
  id: string;
  label: string;
}

/** One word can stand for several chapters: About holds the story with all jobs and the skills, Media holds YouTube, the blog and the ideas. */
export const menu: MenuItem[] = [
  { id: "about", label: "About" },
  { id: "awards", label: "Awards" },
  { id: "projects", label: "Projects" },
  { id: "youtube", label: "Media" },
  { id: "contact", label: "Contact" },
];
