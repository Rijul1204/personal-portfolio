export interface MenuItem {
  /** The chapter of the home page. */
  id: string;
  label: string;
}

/** Home (the house) holds the story with all jobs and the skills. */
export const menu: MenuItem[] = [
  { id: "awards", label: "Awards" },
  { id: "initiatives", label: "Initiatives" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];
