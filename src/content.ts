import type { PictureName } from "./components/LightPicture";
import type { ShapeName } from "./components/shapes";

/** All text of the site. Change a text here, and the page changes. */

export const site = {
  url: "https://www.rashedulhasanrijul.com",
  name: "Rashedul Hasan Rijul",
  role: "Senior Software Engineer & Startup Founder",
  headline: "Jack of all trades, master of one: getting things done.",
  /** For Google and for shared links. */
  description:
    "Senior Software Engineer at Samsung and co-founder of GlaceIt in Vancouver, before at Amazon and PayPal. Writes about AI agents and software.",
  summary: "Over 10 years of scalable cloud systems, for global companies and startups.",
  place: "Vancouver, Canada. English and Bengali.",
  links: [
    { label: "Email", href: "mailto:rashedulhasanrijul@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rashedul-hasan-rijul-4335a170/" },
    { label: "GitHub", href: "https://github.com/Rijul1204/" },
  ],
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
  /** What was done there. It opens with a tap. */
  work?: Item[];
}

export const story: Step[] = [
  {
    time: "2014",
    title: "Graduated from the University of Dhaka",
    text: "Bachelor of Science in Computer Science (GPA: 3.60/4.00).",
    shape: "book",
  },
  {
    time: "2014",
    title: "Champion of the whole country",
    text: "First place in the National IUT ICT Fest Programming Contest, and in the Quazi Azher Ali International Programming Contest.",
    shape: "trophy",
    golden: true,
    picture: "firstCup",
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
    title: "Joined Works Applications in Singapore",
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
    text: "One of three who represented Works Applications.",
    shape: "stars",
  },
  {
    time: "May 2018",
    title: "Joined PayPal",
    text: "Software Engineer.",
    shape: "fingerprint",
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
    shape: "globe",
  },
  {
    time: "Dec 2020",
    title: "Joined Amazon",
    text: "Software Development Engineer.",
    shape: "boxes",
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
    shape: "sync",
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
    text: "The only one from my team at Samsung.",
    shape: "trophy",
    golden: true,
    picture: "medal",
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
    time: "Today",
    title: "Samsung, and my own company",
    text: "Senior Software Engineer at Samsung, and co-founder of GlaceIt.",
    shape: "crystal",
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
    text: "The only one from my team",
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

export const skills: Item[] = [
  {
    title: "Programming Languages",
    text: "Java, Python, JavaScript (React), TypeScript, SQL, NoSQL"
  },
  {
    title: "Frameworks & Technologies",
    text: "Spring, Docker, Kubernetes, AWS, Google Cloud, Vertex AI, AWS CDK, Terraform, FastAPI"
  },
  {
    title: "Software Development Practices",
    text: "Scaling, Software Design and Architecting, RESTful APIs, Microservices, Refactoring"
  },
  {
    title: "Leadership & Team Management",
    text: "Leadership of development teams, mentoring junior developers"
  }
];

export interface Project {
  title: string;
  tagline?: string;
  text: string;
  shape: ShapeName;
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    title: "DonorLog",
    tagline: "Comprehensive Donor Management Platform",
    text: "Built and launched DonorLog, a comprehensive donor management platform for nonprofits featuring donor database management, campaign tracking, and automated workflows.",
    shape: "heart",
    links: [
      {
        label: "Visit donorlog.com",
        href: "https://www.donorlog.com/"
      },
      {
        label: "Read more",
        href: "/work/donorlog-platform"
      }
    ]
  },
  {
    title: "Rio",
    tagline: "Your AI personal manager",
    text: "Like a personal secretary, Rio keeps track of your tasks, calendar, and reminders and updates your plans when you ask.",
    shape: "bell",
    links: [
      {
        label: "Visit meetrio.ai",
        href: "https://www.meetrio.ai"
      }
    ]
  },
  {
    title: "AI-Powered Corporate Assistant",
    text: "Developed an AI agent with text-to-speech and speech-to-text features using Python FastAPI and React Native, streamlining corporate onboarding processes.",
    shape: "voice",
    links: [
      {
        label: "Read more",
        href: "/work/ai-corporate-assistant"
      }
    ]
  },
  {
    title: "Whiteboard Application",
    text: "Engineered a web-based collaborative platform enabling users to draw simultaneously on a shared canvas, regardless of their location. This project demonstrates the use of Spring Boot for the backend, a messaging system for real-time data exchange, and WebSockets for maintaining persistent, live connections between clients and the server.",
    shape: "board",
    links: [
      {
        label: "See it on GitHub",
        href: "https://github.com/Rijul1204/shared-board"
      }
    ]
  }
];

export const channel = {
  title: "The Pencil Coach",
  text: "The Pencil Coach turns big self-help ideas into simple hand-drawn lessons. Each video is about 5 minutes and ends with one small tool you can use today.",
  href: "https://www.youtube.com/@thepencilcoach",
  videos: [
  {
    title: "How Elon Musk Thinks: First Principles",
    id: "KOdc6yRyH_0"
  },
  {
    title: "Latent Potential: Why You Don't See Results Yet (Atomic Habits)",
    id: "mg3qMMOY8_Q"
  },
  {
    title: "How to Stop Comparing Yourself to Others",
    id: "MxAniPm4sNE"
  },
  {
    title: "How to Be More Disciplined With LESS Willpower | Ideas from Atomic Habits by James Clear",
    id: "g9h13Jn1WAI"
  },
  {
    title: "The 4 Questions That Double Your Daily Energy",
    id: "PC17ST_ckn8"
  },
  {
    title: "How to Stop Worrying: Brian Tracy's Worry Buster",
    id: "b38YX7nGdE0"
  }
],
};

/** Posts that are announced on the home page but are not in content/blog yet. */
export const comingPosts: Item[] = [
  {
    title: "Rashedul's Agentic World: Harnessing Claude and Codex as Reviewer and Implementor",
    text: "I open-sourced the Claude Code skills I use daily. The cornerstone pairs Claude and OpenAI Codex as Reviewer and Implementor on one shared thread."
  }
];

/** Each idea is one line. The chapter shows when there is at least one. */
export const ideas: Item[] = [];
