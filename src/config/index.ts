import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Neil Justin Mallari — Software Engineer",
  author: "Neil Justin Mallari",
  description:
    "Software Engineer based in Cavite, Philippines, building full-stack products with TypeScript, Python, PostgreSQL, and MongoDB.",
  lang: "en",
  siteLogo: "/neil-profile.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "LinkedIn", href: "https://www.linkedin.com/in/neil-mallari/" },
    { text: "Github", href: "https://github.com/neil-justin" },
  ],
  socialImage: "/neil-profile.jpg",
  canonicalURL: "https://portfolio-three-mu-53.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Neil Justin Mallari",
    specialty: "Software Engineer",
    summary:
      "Software Engineer based in Cavite, Philippines, specializing in full-stack development with Next.js, NestJS, TypeScript, Python, PostgreSQL, and MongoDB.",
    email: "neiljustin.mallari@proton.me",
  },
  experience: [
    {
      company: "Freelance (Remote) — Consulting",
      position: "Consultant",
      startDate: "2026",
      endDate: "Present",
      summary: [
        "Reviewed in-progress client projects, then reported back on architecture, code quality, UX, and delivery risk.",
        "Built and shipped a career readiness assessment platform for a client, from database schema to Render deployment.",
      ],
    },
    {
      company: "Thorne Consulting (US, Remote) — Contract",
      position: "Founding Software Engineer",
      startDate: "Mar 2026",
      endDate: "Sept 2026",
      summary: [
        "Second engineer on the founding team of a career-readiness startup, growing into an interim lead role.",
        "Planned features end-to-end — specifying database schemas, API contracts, and frontend component breakdowns that mentored engineers built against — then reviewed the code they shipped.",
        "Wrote and shipped code, ran deployments and releases, and handled day-to-day support between engineering and non-technical staff.",
        "Conducted ~55 technical interviews covering system design and culture fit, directly mentored 2 interns, and onboarded new engineers onto the codebase's architecture and engineering process."
      ],
    },
    {
      company: "Career Team Enterprises (US, Remote)",
      position: "Software Engineer",
      startDate: "May 2025",
      endDate: "Jun 2026",
      summary: [
        "Built features on a multi-tenant workforce platform used by thousands of users across 9 government and school organizations.",
        "Shipped the admin dashboard, profile management, and configurable workforce forms for client organizations.",
        "Sped up the dashboard by fixing slow MongoDB queries.",
        "Ran daily standups for a 15-person cross-functional team, bridged developers and product to keep sprint goals on track, interviewed ~40 engineering candidates, and onboarded 2 new engineers as their onboarding buddy."
      ],
    },
  ],
  projects: [
    {
      name: "Clinic Booking Platform",
      summary:
        "Multi-clinic booking system: slots, bookings and a waitlist, served to an Angular client over a versioned REST API. Built with a .NET API, PostgreSQL, Redis, OpenTelemetry and SLO-gated deploys on Render.",
      linkPreview: "/",
    },
    {
      name: "MarkNote",
      summary: "Full-stack markdown note-taking app built with the MERN stack, containerized with Docker and deployed on Render.",
      linkPreview: "/",
      linkSource: "https://github.com/neil-justin/marknote",
      image: "/marknote.jpeg",
    },
  ],
  about: {
    description: `
      Full-stack developer based in Cavite, open to relocation. I work mainly in TypeScript and Python:
      React and Next.js on the front end, Node, NestJS, FastAPI, and PostgreSQL or MongoDB on the back.

      At Career Team I built features on a multi-tenant workforce platform serving nine government and school
      organizations, including the admin dashboard, which I later sped up by fixing slow MongoDB queries.

      Alongside that I joined Thorne Consulting as an early engineer, where I planned features, reviewed code,
      ran releases, interviewed candidates, and mentored interns before handing the lead role to a replacement.
    `,
    image: "/neil-profile.jpg",
  },
};