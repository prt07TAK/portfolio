export const SITE = {
  name: "Pulkit Raj Tak",
  tagline: "Builder",
  location: "Rajasthan, India",
  email: "pulkitrajtak19@gmail.com",
  phone: "9785935276",
  github: "https://github.com/prt07TAK",
  linkedin: "https://www.linkedin.com/in/pulkit-tak/",
} as const;

export const ROLES = ["Builder", "Founder", "Thinker", "Maker"] as const;
export const TAGLINE_WORDS = ["Builder", "Founder", "Engineer", "Dreamer"] as const;
export const LOADING_WORDS = ["Build.", "Ship.", "Impact.", "Repeat."] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const PROJECTS = [
  {
    id: "readscan",
    title: "ReadScan AI",
    subtitle: "Road Safety & Pothole Detection",
    tags: ["Computer Vision", "Road Safety", "Python", "Drone (Coming)"],
    description:
      "Detects potholes and road hazards from images. A live web app today — autonomous drone infrastructure tomorrow.",
    liveUrl: "https://road-damage-ai.vercel.app/login",
    colSpan: 7,
    accent: "amber",
  },
  {
    id: "sarthi",
    title: "Sarthi AI",
    subtitle: "Career & Resume Advisor",
    tags: ["Generative AI", "LLM", "React", "Career Tech"],
    description:
      "Honest AI career guidance for students who don't have the right connections. Resume analysis, skill-gap detection, job-match scoring.",
    colSpan: 5,
    accent: "blue",
  },
  {
    id: "nexus",
    title: "Nexus",
    subtitle: "AI Fashion Storefront",
    tags: ["Full-Stack", "E-Commerce", "React", "Supabase"],
    description:
      "A complete AI-powered fashion storefront with virtual try-on, product discovery, and full checkout. Every screen a real user would encounter.",
    liveUrl: "https://prt07tak.github.io/Nexus/index.html",
    colSpan: 5,
    accent: "purple",
  },
  {
    id: "drone",
    title: "ReadScan Drone",
    subtitle: "Physical AI Infrastructure — In Progress",
    tags: ["Hardware", "Drone", "Edge AI", "Computer Vision"],
    description:
      "A physical drone prototype that autonomously surveys roads, captures footage, and feeds it into the ReadScan AI pipeline. Turning software into field infrastructure.",
    status: "In Development",
    colSpan: 7,
    accent: "amber",
  },
] as const;

export const SERVICES = [
  {
    title: "AI Product Development",
    description:
      "I build AI-powered products end to end — from idea validation to deployed web app. Computer vision, LLM integrations, recommendation systems.",
    features: [
      "Computer Vision Systems",
      "LLM / ChatBot Integration",
      "Resume & Career AI Tools",
      "Custom AI Pipelines",
    ],
    icon: "brain",
  },
  {
    title: "Web & Full-Stack Dev",
    description:
      "Complete web products built with React, Supabase, and Vercel. Fast, clean, deployed — from landing page to full-featured SaaS.",
    features: [
      "React / Next.js Apps",
      "Supabase Backend",
      "E-Commerce Storefronts",
      "API Integrations",
    ],
    icon: "code",
  },
  {
    title: "AI Consulting & Rapid Prototyping",
    description:
      "Got an idea? I'll help you validate it, build a prototype fast, and figure out where AI actually adds value (and where it doesn't).",
    features: [
      "Idea to Prototype in Days",
      "Prompt Engineering",
      "Use-Case Analysis",
      "MVP Scoping",
    ],
    icon: "lightbulb",
  },
] as const;

export const BLOG_ENTRIES = [
  {
    num: "01",
    title: "Why I built ReadScan before I knew how to build",
    readTime: "3 min read",
    date: "Jan 2026",
  },
  {
    num: "02",
    title: "What Sarthi AI taught me about my own career",
    readTime: "4 min read",
    date: "Feb 2026",
  },
  {
    num: "03",
    title: "Building a drone when you've never touched hardware",
    readTime: "5 min read",
    date: "Mar 2026",
  },
  {
    num: "04",
    title: "Why tier-2 cities will produce India's best builders",
    readTime: "6 min read",
    date: "Apr 2026",
  },
] as const;

export const STATS = [
  { value: 3, label: "Live projects deployed", display: "3" },
  { value: 1, label: "Drone prototype in progress", display: "1" },
  { value: null, label: "Problems left to solve", display: "∞" },
] as const;
