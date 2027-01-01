import type { PictureName } from "./components/LightPicture";
import type { IconName } from "./components/GlassIcon";
import type { ShapeName } from "./components/shapes";

/** All text of the site. Change a text here, and the page changes. */

export interface ContactLink {
  label: string;
  text: string;
  icon: IconName;
  href: string;
}

export const site = {
  url: "https://www.rashedulhasanrijul.com",
  name: "Rashedul Hasan Rijul",
  role: "Senior Software Engineer & Startup Founder",
  headline: "Jack of all trades, master of one:",
  /** Stands on a label of glass after the headline. */
  mastery: "Getting things done",
  /** For Google and for shared links. */
  description:
    "Senior Software Engineer at Samsung and co-founder of GlaceIt in Vancouver, before at Amazon and PayPal. Writes about AI agents and software.",
  summary: "12+ years in the software industry. I build scalable solutions, deliver products and manage teams.",
  place: "Vancouver, Canada",
  /** For search engines: these channels belong to the same person. */
  channels: ["https://www.youtube.com/@thepencilcoach", "https://www.youtube.com/@rashedulhasanrijul5506"],
  /** Each one is a row below "Get in touch". A new icon goes into GlassIcon.tsx. */
  links: [
    { label: "Email", text: "Write to me", icon: "email", href: "mailto:rashedulhasanrijul@gmail.com" },
    { label: "LinkedIn", text: "My work and my contacts", icon: "linkedin", href: "https://www.linkedin.com/in/rashedul-hasan-rijul-4335a170/" },
    { label: "X", text: "Short thoughts", icon: "x", href: "https://x.com/rijul1204" },
    { label: "GitHub", text: "My code", icon: "github", href: "https://github.com/Rijul1204/" },
  ] satisfies ContactLink[],
};

export interface Item {
  title: string;
  text: string;
}

/** One step of the story in About, the oldest first. */
export interface Step {
  time: string;
  title: string;
  text: string;
  shape: ShapeName;
  /** A great moment: golden, with a large picture on a phone. */
  golden?: boolean;
  /** The small picture on a phone, when it is not the shape. */
  picture?: PictureName;
  /** Short facts below the text. */
  facts?: Item[];
  /** What was done there. It opens with a tap. */
  work?: Item[];
}

export const story: Step[] = [
  {
    time: "2014",
    title: "Graduated from the University of Dhaka",
    text: "Bachelor of Science in Computer Science.",
    shape: "book",
  },
  {
    time: "2014",
    title: "Two times champion of the country",
    text: "First place in two programming contests in one year.",
    facts: [
      { title: "National IUT ICT Fest Programming Contest", text: "Team DU Avengers" },
      { title: "Quazi Azher Ali International Programming Contest", text: "Team Avengers" },
    ],
    shape: "trophy",
    golden: true,
    picture: "twoCups",
  },
  {
    time: "Dec 2014",
    title: "Published a research paper",
    text: "Prioritized Medium Access Control in Cognitive Radio Ad Hoc Networks, in the journal Wireless Personal Communications (Springer).",
    shape: "page",
    golden: true,
    picture: "paper",
  },
  {
    time: "Mar 2015",
    title: "Joined Ashta IT",
    text: "Software Engineer.",
    shape: "bowl",
    work: [
      {
        title: "Software development",
        text: "Designed and developed back-end solution for a multi-tenant food ordering application. Technology used in this project are: ASP.NET, Entity Framework."
      }
    ],
  },
  {
    time: "Oct 2015",
    title: "Moved to Singapore",
    text: "To work at Works Applications.",
    shape: "plane",
  },
  {
    time: "Oct 2015",
    title: "Joined Works Applications",
    text: "Software Engineer.",
    shape: "bars",
    work: [
      {
        title: "Accounting automation",
        text: "Designed and implemented a core module to provide simplified journal creation process for all accounting services developed by our company. Also implemented a Spark Batch job to process around 2 million application offline within an hour. Main technology used in this projects are: Java, Spring, Cassandra, Apache Spark."
      }
    ],
  },
  {
    time: "2016",
    title: "Went to Supercon Tokyo",
    text: "One of three who represented Works Applications. We used a genetic algorithm and Floyd-Warshall, written in CUDA, on the TSUBAME 2.5 supercomputer. The very hard problem: the shortest paths between all points of a k‑regular graph.",
    shape: "stars",
  },
  {
    time: "May 2018",
    title: "Joined PayPal",
    text: "Software Engineer.",
    shape: "doubleP",
    work: [
      {
        title: "Compliance Optimization",
        text: "Enhanced customer identification processes at PayPal, benefiting both customers and agents through the introduction of simplified case management tools and an automated verification system, resulting in a 30% reduction in agent time per case. Leveraged a robust technology stack including Java, Spring Boot, Messaging, Spring Batch, and Oracle, facilitating seamless integration and project lifecycle management."
      }
    ],
  },
  {
    time: "2020",
    title: "Moved to Canada",
    text: "A new home in Vancouver.",
    shape: "plane",
  },
  {
    time: "Dec 2020",
    title: "Joined Amazon",
    text: "Software Development Engineer.",
    shape: "smile",
    work: [
      {
        title: "Cloud-based Reserve System",
        text: "Led the design and development of a cloud-based reserve estimation service using Java, TypeScript, Spring and RESTful web services, NoSQL, utilizing AWS technologies such as SQS, SNS, Step Function, Lambda, API Gateway, DDB, CDK etc. This robust, scalable solution handles large data volumes with high availability and low latency. By automating reserve estimation, it eliminated 96 man-hours per month for the accounting team."
      },
      {
        title: "Data Compliance System",
        text: "Designed and implemented a comprehensive data routing system using Java, Spring, DynamoDB, S3, CloudWatch, IAM etc. to ensure compliance with international data protection regulations. This solution secured data handling across multiple AWS regions, aligning with global standards and utilizing a range of AWS technologies."
      },
      {
        title: "Automated Reporting System (ARS)",
        text: "Led the development of an Automated Reporting System (ARS) using AWS Lambda, CloudWatch, and other AWS services to automate financial reporting for Amazon’s third-party negative sellers. This scalable and secure solution significantly enhanced reporting accuracy and enabled correct tracking of Amazon’s liability for negative sellers."
      },
      {
        title: "Mentorship and Recruitment Leadership",
        text: "Mentored interns and played a key role in the recruitment process, enhancing the team’s skills and cohesion."
      }
    ],
  },
  {
    time: "2022",
    title: "Had a baby",
    text: "Our family grew.",
    shape: "baby",
    golden: true,
  },
  {
    time: "Jan 2024",
    title: "Joined Bagel",
    text: "Founding Software Engineer / Engineering Lead at Schrodinger Journey Labs.",
    shape: "bagel",
    work: [
      {
        title: "Managed Vector Store Solution",
        text: "Built and launched a fully managed vector store platform with an intuitive console, REST API, and Python client library, enabling seamless vector data storage and retrieval for AI applications. Utilized Python, FastAPI, and Terraform to provision and manage AWS infrastructure (ELB, ASG, EC2, IAM, S3, DDB, OpenSearch). Authored comprehensive GitBook documentation and independently managed all domains via GoDaddy & Namecheap."
      },
      {
        title: "Team Leadership & Product Delivery",
        text: "Led a cross-functional team to deliver key features for an AI datasets marketplace, achieving on-time launches and positive user feedback. Actively contributed to codebase while overseeing architecture, conducting technical interviews, and refining product design to align with strategic business goals."
      }
    ],
  },
  {
    time: "Jun 2024",
    title: "Joined Samsung",
    text: "Senior Software Engineer.",
    shape: "oval",
    work: [
      {
        title: "Samsung Account B2B Authentication",
        text: "Designed and deployed a secure, scalable flow-based authentication system for Samsung B2B accounts, improving login success rates and meeting enterprise-grade compliance requirements. Leveraged Spring Boot, AWS Lambda, DynamoDB, and other AWS services to ensure high availability and low latency."
      },
      {
        title: "Zero-ETL DynamoDB & OpenSearch Integration",
        text: "Implemented a high-performance Zero-ETL pipeline for real-time synchronization between DynamoDB and OpenSearch, enabling advanced search and analytics with sub-second query times. Designed and executed extensive consistency and performance tests to ensure reliability at scale."
      },
      {
        title: "Core Flow Engine for B2B Account Management",
        text: "Developed a modular core flow engine to streamline Samsung B2B account lifecycle operations, improving system extensibility and reducing integration time for new flows by 30%."
      }
    ],
  },
  {
    time: "2024",
    title: "Won the SRCA Outstanding Contributor Award",
    text: "At Samsung, within three months of joining.",
    shape: "trophy",
    golden: true,
    picture: "medal",
  },
  {
    time: "2025",
    title: "Co-founded GlaceIt",
    text: "AI-native software solutions.",
    shape: "crystal",
  },
  {
    time: "2026",
    title: "Won the AX Award",
    text: "AI Experience Transformation Award, at Samsung.",
    shape: "trophy",
    golden: true,
    picture: "laurel",
  },
  {
    time: "2026",
    title: "Started consulting RCUBE Innovations",
    text: "To help grow their business.",
    shape: "bell",
  },
  {
    time: "Now",
    title: "Always learning",
    text: "And I share it in my blog.",
    shape: "bulb",
  },
];

export const university = "University Of Dhaka";

export interface Award {
  title: string;
  where: string;
  text: string;
  /** Shown when there is no photo. */
  picture: PictureName;
  /** A prize, and not only a place or a paper. */
  isAward?: boolean;
  /** A path in /public, for example "/images/awards/iut.jpg". */
  photo?: string;
}

export const awards: Award[] = [
  {
    title: "Champion of the whole country",
    where: "National IUT ICT Fest Programming Contest, 2014",
    text: "Team DU Avengers",
    picture: "firstCup",
    isAward: true,
  },
  {
    title: "Champion",
    where: "Quazi Azher Ali International Programming Contest, 2014",
    text: "Team Avengers",
    picture: "starCup",
    isAward: true,
  },
  {
    title: "SRCA Outstanding Contributor Award",
    where: "Samsung, 2024",
    text: "Within three months of joining",
    picture: "medal",
    isAward: true,
  },
  {
    title: "AX Award",
    where: "Samsung, 2026",
    text: "AI Experience Transformation Award",
    picture: "laurel",
    isAward: true,
  },
  {
    title: "Supercon Tokyo",
    where: "One of three for Works Applications, 2016",
    text: "A genetic algorithm on the TSUBAME 2.5 supercomputer",
    picture: "graph",
  },
  {
    title: "6th in Dhaka",
    where: "ACM ICPC Dhaka Regional, 2014",
    text: "And 7th in 2013, 8th in 2011",
    picture: "ranks",
  },
  {
    title: "Master",
    where: "Codeforces",
    text: "My best rating, as silent coder",
    picture: "code",
  },
  {
    title: "Research paper",
    where: "Wireless Personal Communications, Springer, 2014",
    text: "Second author. Prioritized Medium Access Control in Cognitive Radio Ad Hoc Networks",
    picture: "paper",
  },
];

/** The strong word first, then what Rijul really worked with. */
export const skills: (Item & { icon: IconName })[] = [
  { icon: "ai", title: "AI-native engineer", text: "AI agents, agentic frameworks, Vertex AI, vector stores" },
  { icon: "code", title: "Language-agnostic", text: "Java, Python, TypeScript, JavaScript, SQL, NoSQL" },
  {
    icon: "layers",
    title: "Framework- and cloud‑agnostic",
    text: "Spring Boot, Next.js, React, FastAPI, AWS, AWS CDK, GCP, Docker, Kubernetes, Terraform",
  },
  { icon: "rocket", title: "Delivering products", text: "Software design, scaling, microservices, RESTful APIs, refactoring" },
  { icon: "people", title: "Managing people", text: "Leading development teams, mentoring, technical interviews" },
];

export interface Initiative {
  title: string;
  /** With whom, or what it is. */
  tagline: string;
  text: string;
  shape: ShapeName;
  /** Strong and public numbers only: a visitor can check them. */
  facts?: { value: string; label: string }[];
  links?: { label: string; href: string }[];
}

export const initiatives: Initiative[] = [
  {
    title: "DonorLog",
    tagline: "An initiative with GlaceIt",
    text: "Donor management for nonprofits: donors, campaigns and automated workflows in one place.",
    shape: "heart",
    facts: [{ value: "5", label: "paying enterprise charities in Canada" }],
    links: [
      { label: "Visit donorlog.com", href: "https://www.donorlog.com/" },
      { label: "Read more", href: "/work/donorlog-platform" },
    ],
  },
  {
    title: "Meet Rio",
    tagline: "An initiative with RCUBE Innovations",
    text: "An AI personal assistant. Rio keeps track of your tasks, calendar and reminders, and updates your plans when you ask.",
    shape: "bell",
    facts: [
      { value: "100+", label: "downloads on Google Play" },
      { value: "5.0", label: "stars on Google Play" },
    ],
    links: [
      { label: "Visit meetrio.ai", href: "https://www.meetrio.ai" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=ai.meetrio.app" },
      { label: "App Store", href: "https://apps.apple.com/app/id6812657877" },
    ],
  },
  {
    title: "The Pencil Coach",
    tagline: "A YouTube channel",
    text: "Big self-help ideas as simple hand-drawn lessons.",
    shape: "pencil",
    facts: [
      { value: "800+", label: "subscribers" },
      { value: "5+", label: "videos" },
      { value: "10+", label: "Shorts" },
    ],
    links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/@thepencilcoach" }],
  },
  {
    title: "Pencil Studio",
    tagline: "A music app for the Mac, in the making",
    text: "I direct the music, and the app plays it with real instruments. I use it for my own songs and films.",
    shape: "voice",
    links: [{ label: "Watch it on YouTube", href: "https://youtu.be/uOlZFItFmmU" }],
  },
  {
    title: "Music and Animation",
    tagline: "My own YouTube channel",
    text: "Here I build my music portfolio and my animated videos.",
    shape: "note",
    links: [
      { label: "Visit the channel", href: "https://www.youtube.com/@rashedulhasanrijul5506" },
      { label: "Watch Strings Unattached", href: "https://youtu.be/uOlZFItFmmU" },
    ],
  },
];

/** Each idea is one line. The chapter shows when there is at least one. */
export const ideas: Item[] = [];
