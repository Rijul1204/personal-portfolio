import type { ShapeName } from "./components/shapes";

/** All text of the site. Change a text here, and the page changes. */

export const site = {
  url: "https://www.rashedulhasanrijul.com",
  name: "Rashedul Hasan Rijul",
  role: "Senior Software Engineer & Startup Founder",
  headline: "Jack of all trades, master of one: getting things done.",
  /** For Google and for shared links. */
  description:
    "Senior Software Engineer & Startup Founder. Delivering scalable cloud solutions for global enterprises and startups.",
  summary: "Senior Software Engineer & Startup Founder with over 10 years of experience delivering scalable cloud solutions for global enterprises and startups, including Amazon, PayPal, and Samsung. Proven expertise in distributed systems, microservices, and cloud-native architectures across AWS and GCP. A national champion in algorithmic programming, recognized for strong leadership, mentoring, and driving high-impact product launches adopted by paying customers.",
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

export interface Job {
  company: string;
  time: string;
  role: string;
  shape: ShapeName;
  points: Item[];
}

export const jobs: Job[] = [
  {
    company: "GlaceIt",
    time: "",
    role: "Co-founder",
    shape: "crystal",
    points: []
  },
  {
    company: "Samsung Electronics",
    time: "Jun 2024 - Present",
    role: "Senior Software Engineer",
    shape: "sync",
    points: [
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
    ]
  },
  {
    company: "Schrodinger Journey Labs, Inc. (Bagel)",
    time: "Jan 2024 - Jun 2024",
    role: "Founding Software Engineer / Engineering Lead",
    shape: "bagel",
    points: [
      {
        title: "Managed Vector Store Solution",
        text: "Built and launched a fully managed vector store platform with an intuitive console, REST API, and Python client library, enabling seamless vector data storage and retrieval for AI applications. Utilized Python, FastAPI, and Terraform to provision and manage AWS infrastructure (ELB, ASG, EC2, IAM, S3, DDB, OpenSearch). Authored comprehensive GitBook documentation and independently managed all domains via GoDaddy & Namecheap."
      },
      {
        title: "Team Leadership & Product Delivery",
        text: "Led a cross-functional team to deliver key features for an AI datasets marketplace, achieving on-time launches and positive user feedback. Actively contributed to codebase while overseeing architecture, conducting technical interviews, and refining product design to align with strategic business goals."
      }
    ]
  },
  {
    company: "Amazon.com, Inc.",
    time: "Dec 2020 - Jan 2024",
    role: "Software Development Engineer",
    shape: "boxes",
    points: [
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
    ]
  },
  {
    company: "PayPal Pte. Ltd.",
    time: "May 2018 - Dec 2020",
    role: "Software Engineer",
    shape: "fingerprint",
    points: [
      {
        title: "Compliance Optimization",
        text: "Enhanced customer identification processes at PayPal, benefiting both customers and agents through the introduction of simplified case management tools and an automated verification system, resulting in a 30% reduction in agent time per case. Leveraged a robust technology stack including Java, Spring Boot, Messaging, Spring Batch, and Oracle, facilitating seamless integration and project lifecycle management."
      }
    ]
  },
  {
    company: "Works Applications Singapore",
    time: "Oct 2015 - May 2018",
    role: "Software Engineer",
    shape: "bars",
    points: [
      {
        title: "Accounting automation",
        text: "Designed and implemented a core module to provide simplified journal creation process for all accounting services developed by our company. Also implemented a Spark Batch job to process around 2 million application offline within an hour. Main technology used in this projects are: Java, Spring, Cassandra, Apache Spark."
      }
    ]
  },
  {
    company: "Ashta IT",
    time: "Mar 2015 - Oct 2015",
    role: "Software Engineer",
    shape: "bowl",
    points: [
      {
        title: "Software development",
        text: "Designed and developed back-end solution for a multi-tenant food ordering application. Technology used in this project are: ASP.NET, Entity Framework."
      }
    ]
  }
];

export const education: Item = {
  title: "University Of Dhaka",
  text: "Bachelor of Science in Computer Science, 2014 (GPA: 3.60/4.00)"
};

export const achievements: Item[] = [
  {
    title: "SRCA Outstanding Contributor Award 2024",
    text: "Sole recipient from my team at Samsung for exceptional contributions."
  },
  {
    title: "Supercon Tokyo 2016",
    text: "Represented Works Applications as one of three members. Developed a genetic algorithm to find a minimum all-pair shortest path in a d-regular graph, utilizing the TSUBAME 2.5 supercomputer."
  },
  {
    title: "Champion in Quazi Azher Ali International Programming Contest-2014",
    text: "Team: Avengers"
  },
  {
    title: "Champion in 6th National IUT ICT FEST Programming Contest 2014",
    text: "Team: DU Avengers"
  },
  {
    title: "6th Position in ACM ICPC Dhaka Regional 2014",
    text: "Team: DU Avengers"
  },
  {
    title: "7th Position in ACM ICPC Dhaka Regional 2013",
    text: "Team: DU Lebur Shorbot"
  },
  {
    title: "8th Position in ACM ICPC Dhaka Regional 2011",
    text: "Team: DU Proxima Centauri"
  },
  {
    title: "Achieved max rating Master on Codeforces",
    text: "ID: silent coder"
  },
  {
    title: "Publication: Prioritized Medium Access Control in Cognitive Radio Ad Hoc Networks",
    text: "Second author on \"Protocol and Analysis\", Wireless Personal Communications, Springer US, Volume 79, Issue 3, pages 2383-2408, December 2014."
  }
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
