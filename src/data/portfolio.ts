export interface ProjectItem {
  id: string;
  title: string;
  status: string;
  accent: "blue" | "rose" | "violet" | "cyan";
  summary: string;
  tags: string[];
  image: string;
  imageAlt: string;
  href: string;
}

export const PROFILE = {
  name: "Bhaskar",
  headlineLead: "Building ideas into",
  headlineAccent: "fast, useful software.",
  subheadline:
    "17-year-old builder creating AI tools, Android apps, and clean web products.",
  aboutLines: [
    "I learn by shipping real software instead of waiting around.",
    "Right now I focus on voice AI, Android apps, and modern web interfaces.",
    "Every build teaches me what it takes to create lasting products.",
  ],
  facts: [
    { label: "Age", value: "17", tone: "blue" as const },
    { label: "Building", value: "AI & web apps", tone: "cyan" as const },
    { label: "Goal", value: "Start a tech company", tone: "violet" as const },
  ],
  skills: [
    "Kotlin",
    "Java",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "Jetpack Compose",
    "Next.js",
    "Voice AI",
    "GitHub",
    "Vercel",
  ],
  github: "https://github.com/bhaskar24barmo-stack",
  githubLabel: "GitHub",
  instagram: "https://www.instagram.com/buildwithbarmo/",
  instagramLabel: "Instagram",
  mailParts: ["gnbhaskar636", "gmail.com"] as const,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "flowba",
    title: "Flowba",
    status: "V1 live, more coming",
    accent: "blue",
    summary: "Voice-first Android assistant. Hold to talk over any app.",
    tags: ["Kotlin", "Android", "Voice AI"],
    image: "/assets/flowba.svg",
    imageAlt: "Flowba voice-first Android assistant interface preview",
    href: "https://whisperflow-ai.vercel.app/",
  },
  {
    id: "onlyus",
    title: "ONLYUS",
    status: "Live",
    accent: "rose",
    summary: "Private space for couples. Built for memories, not noisy feeds.",
    tags: ["Web App", "UI Design", "Product"],
    image: "/assets/onlyus-home.jpg",
    imageAlt: "ONLYUS couples app home screen",
    href: "https://onlyus-nu.vercel.app/",
  },
  {
    id: "barmo",
    title: "BARMO",
    status: "Studio",
    accent: "violet",
    summary: "My creative tech brand. Where new AI experiments begin.",
    tags: ["AI Lab", "Brand", "Experiments"],
    image: "/assets/barmo.jpg",
    imageAlt: "BARMO creative technology studio website",
    href: "https://barmo-mu.vercel.app/",
  },
  {
    id: "looplab",
    title: "Looplab",
    status: "Live",
    accent: "cyan",
    summary: "Zero-dependency motion library. Add clean motion to any site.",
    tags: ["JavaScript", "Motion", "Open Library"],
    image: "/assets/looplab.jpg",
    imageAlt: "Looplab motion library interface",
    href: "https://looplab-nu.vercel.app/",
  },
];
