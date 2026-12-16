import * as SVGKit from "@soumil4561/svg-kit";

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Soumil Singh",
  description:
    "Welcome to the personal portfolio of Soumil [Last Name]. Discover my featured projects, articles, thoughts, and what I am currently building.",
  navItems: [
    {
      label: "Resume",
      href: "/#experience",
      type: "label",
      hidden: false,
    },
    {
      label: "About",
      href: "/about",
      type: "label",
      hidden: false,
    },
    {
      label: "Blog",
      href: "/blog",
      type: "label",
      hidden: false,
    },
    {
      label: "Let's Talk",
      href: "/contact",
      type: "primary-btn",
      hidden: false,
    },
  ],
  navMenuItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Projects",
      href: "/projects",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ],
  links: {
    github: "https://github.com/soumil4561",
    linkedin: "https://linkedin.com/in/soumil4561",
    mail: "mailto:soumil4561@gmail.com",
    pgp: "/soumil4561-pubkey.asc",
    resume: "https://soumil4561.github.io/resume-forge/Soumil_Singh_Resume.pdf",
    // docs: "https://soumil4561.github.io",
  },
  extendedDescription: `I’m Soumil Singh, a software engineer currently based in Bangalore, who enjoys building efficient, scalable systems and exploring how things work under the hood.\n
I am a computer science graduate from the Indian Institute of Information Technology, Vadodara, where I developed a strong foundation in algorithms, data structures, and software design.\n
I work primarily with Node.js, Spring Boot, PostgreSQL, and Cloud — building services that balance reliability and performance. Lately, I’ve been exploring lower-level C/C++ to better understand system internals and performance optimization.\n
Outside of work, I enjoy building side projects that challenge my problem-solving skills — from creating an image-processor in go and  SDL-based graphics projects. I am also interested in system design and architecture\n
I am passionate about continuous learning, exploring new technologies, and sharing knowledge through writing and collaboration. I’m always excited to connect with like-minded engineers, contribute to open-source projects, and take on interesting challenges.`,
  // dates are "YYYY-MM"; a null endDate means ongoing
  education: [
    {
      degree: "B.Tech.",
      institution: "Indian Institute of Information Technology, Vadodara",
      major: "Computer Science and Engineering",
      startDate: "2021-08",
      endDate: "2025-06",
      cgpa: "8.31",
      coursework: [
        "Data Structures and Algorithms",
        "Information Retrieval",
        "Cryptography and Network Security",
        "Artificial Intelligence",
        "Computer Networks",
        "Operating Systems",
        "Database Management Systems",
        "OOPS Programming",
        "Software Engineering",
        "Linear Algebra",
        "Discrete Mathematics",
        "Probability and Statistics",
        "Numerical Techniques",
      ],
    },
  ],
  certifications: [
    {
      name: "Professional Cloud Developer",
      issuer: "Google",
      year: 2026,
      link: "https://www.credly.com/badges/af4da5b0-3235-40fd-8c4e-575617ff9051/public_url",
    },
    {
      name: "Cloud Digital Leader Certification",
      issuer: "Google",
      year: 2025,
      link: "https://www.credly.com/badges/3a84207e-28fa-44c9-a71c-a949b36a1ef1/public_url",
    },
    {
      name: "Fundamentals of Deep Learning",
      issuer: "NVIDIA",
      year: 2024,
      link: "https://learn.nvidia.com/certificates?id=yw664Ib5REiOmFnu3xobRw",
    },
  ],
  projects: [
    {
      backgroundImage: "images/projects/eos.webp",
      link: "https://www.google.com",
      subtitle: "Terminal App",
      title: "Eos",
      description: "A terminal editor written in Rust",
      techTags: ["Rust", "Crossterm", "redis", "postgressql", "GCP"],
      tag: "Ongoing",
    },
    {
      backgroundImage: "images/projects/atlas.webp",
      link: "https://github.com/soumil4561/soumil4561.github.io",
      subtitle: "portfolio",
      title: "Atlas",
      description: "This is the stone project",
      techTags: ["NextJS", "Tailwind CSS", "TypeScript", "Github Pages"],
      tag: "Ongoing",
    },
    {
      backgroundImage: "images/projects/athena.webp",
      link: "https://github.com/soumil4561/turnstile-email-proxy",
      subtitle: "serverless proxy",
      title: "Aegis",
      description:
        "A secure, serverless email proxy designed to protect contact forms from spam. Built on Cloudflare Workers, it seamlessly integrates Turnstile for robust bot validation and routes legitimate messages to providers like Brevo for reliable delivery.",
      techTags: [
        "Cloudflare Turnstile",
        "HonoJS",
        "Cloudflare Workers",
        "TypeScript",
      ],
    },
    {
      backgroundImage: "images/projects/hephaestus.webp",
      link: "https://github.com/soumil4561/hephasteus",
      subtitle: "Image Proc",
      title: "Hephaestus",
      description: "This is the stone project",
      techTags: ["NextJS", "NodeJS", "redis", "postgressql", "GCP"],
    },
  ],
  skills: [
    {
      name: "Languages",
      items: ["Java", "Go", "JavaScript", "TypeScript", "C++", "C", "Python"],
    },
    {
      name: "Databases",
      items: ["MySQL", "PostgreSQL", "Redis", "Elasticsearch", "MongoDB"],
    },
    {
      name: "Frameworks & APIs",
      items: [
        "Spring",
        "Node.js",
        "Next.js",
        "FastAPI",
        "REST API",
        "GraphQL",
        "Apache Beam",
      ],
    },
    {
      name: "Tooling",
      items: ["Docker", "Git", "Linux", "Shell", "Postman", "GitHub Actions"],
    },
    {
      name: "Cloud & Messaging",
      items: [
        "Cloud Run",
        "Dataflow",
        "Pub/Sub",
        "Artifact Registry",
        "Eventarc",
        "SQS/SNS",
        "AWS Lambda",
      ],
    },
  ],
  footer: {
    socialLinks: {
      github: {
        link: "https://github.com/soumil4561",
        hidden: false,
        logoSlug: "github",
      },
      linkedin: {
        link: "https://linkedin.com/in/soumil4561",
        hidden: false,
        logoSlug: "linkedin",
      },
      resume: {
        link: "https://soumil4561.github.io/resume-forge/Soumil_Singh_Resume.pdf",
        hidden: false,
        logoSlug: "pdf",
      },
    },
    pages: [
      {
        name: "home",
        href: "/",
      },
      {
        name: "about",
        href: "/about",
      },
      {
        name: "blog",
        href: "/blog",
      },
      {
        name: "contact",
        href: "/contact",
      },
    ],
  },
  experience: [
    {
      title: "Software Engineer (Full-time)",
      subtitle: "Searce",
      location: "Hybrid, Bangalore",
      startDate: "2025-07",
      endDate: null,
      description: [
        "Architected the core entitlement lifecycle service for an enterprise client's Google Cloud Marketplace listings, handling automated SaaS provisioning, usage tracking, tier transitions, and renewals.",
        "Architected a Go-based, DAG workflow/reconciliation engine to track dependent resource states across multi-step processes, implementing automated rollback and recovery logic that prevented state corruption during partial failures.",
        "Owned Vue 3 frontend work for core app workflows, building reusable UI components and using Figma MCP to cut down design-to-engineering handoff times.",
        "Worked on a large-scale GCP migration project for a B2B SaaS client, optimizing infrastructure for scalability and performance.",
        "Written event pipeline in dataflow and apache beam for event-routing across highly interconnected event-driven systems.",
        "Worked on an internal pre-sale solutioning tool to cut solutioning efforts by optimizing document and POC generation workflows.",
      ],
      timeline: "July 2025 - Present",
    },
    {
      title: "Associate Software Engineer (Intern)",
      subtitle: "Searce",
      location: "On-Site, Bangalore",
      timeline: "Jan 2025 - Jun 2025",
      description: [
        "Implemented features for a FastAPI backend on a client-facing healthcare platform, enabling geolocation-based clinician discovery and dynamic scheduling.",
        "Developed a Member Portal for an interbank network, enabling secure employee onboarding, document management, RBAC etc.",
      ],
      startDate: "2025-01",
      endDate: "2025-06",
    },
    {
      title: "Software Engineering Intern",
      subtitle: "Multiplayr",
      location: "Remote, Bangalore",
      timeline: "May 2024 - Jul 2024",
      description: [
        "Reconstructed the Discover Search API, resulting in a 30% reduction in API response times.",
        "Implemented endpoint caching using Redis to reduce server response times by upto 90%.",
        "Integration of Game APIs into backend logic for tournament management and bracket updates.",
      ],
      startDate: "2024-05",
      endDate: "2024-07",
    },
  ],
};

export const skillIcons: Record<
  string,
  React.FC<React.SVGProps<SVGSVGElement>>
> = {
  JavaScript: SVGKit.JavascriptPlain,
  Java: SVGKit.JavaPlain,
  "C++": SVGKit.CplusplusPlain,
  Go: SVGKit.GoPlain,
  TypeScript: SVGKit.TypescriptPlain,
  C: SVGKit.COriginal,
  Python: SVGKit.PythonPlain,
  MySQL: SVGKit.MysqlOriginal,
  PostgreSQL: SVGKit.PostgresqlPlain,
  Redis: SVGKit.RedisPlain,
  Elasticsearch: SVGKit.ElasticsearchPlain,
  MongoDB: SVGKit.MongodbPlain,
  Spring: SVGKit.SpringOriginal,
  "Node.js": SVGKit.NodejsPlain,
  "Next.js": SVGKit.NextjsPlain,
  FastAPI: SVGKit.FastapiPlain,
  GraphQL: SVGKit.GraphqlPlain,
  Docker: SVGKit.DockerPlain,
  Git: SVGKit.GitPlain,
  Linux: SVGKit.LinuxPlain,
  Shell: SVGKit.BashPlain,
  Postman: SVGKit.PostmanPlain,
  "GitHub Actions": SVGKit.GithubactionsPlain,
  "Cloud Run": SVGKit.CloudrunOriginal,
};
