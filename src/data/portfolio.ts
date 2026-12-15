export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  officialName: string;
  category: string;
  status: string;
  isPrimaryStatus?: boolean;
  featuredOnHome: boolean;
  summary: string;
  outcome: string;
  problem: string;
  purpose: string;
  overview: string;
  features: string[];
  caveat?: string;
  technologies: string[];
  tags: string[];
  image: string;
  imageAlt: string;
  href?: string;
  githubHref?: string;
  extraGithubHref?: string;
  extraGithubLabel?: string;
}

export const SITE_URL = "https://bhaskar-reddy.in";

export const PROFILE = {
  name: "Bhaskar Reddy",
  role: "Young Tech Entrepreneur | Android & AI Developer",
  shortDescription:
    "AI Builder & App Developer building digital products and exploring the future of technology.",
  headlineTop: "Building ideas into",
  headlineBottom: "fast, useful software.",
  intro:
    "I'm Bhaskar Reddy, an AI Builder and App Developer creating Android apps, voice AI tools, and clean web products.",
  aboutHeading: "Built to learn by shipping.",
  aboutParagraphs: [
    "I enjoy building software and learning through real projects. My interests include voice AI, Android applications, web development and creative technology.",
    "I explore ideas, build prototypes, test concepts and continuously improve my work.",
    "Every project is an opportunity to understand technology better and create something useful.",
  ],
  philosophy:
    "Learn by building. Experiment through ideas. Turn concepts into products.",
  fullAboutParagraphs: [
    "Hi, I'm Bhaskar Reddy.",
    "I'm an AI Builder and App Developer interested in creating useful digital products and exploring emerging technologies.",
    "My journey is driven by curiosity and a desire to turn ideas into working software.",
    "I work on different types of projects, from voice-first AI applications and Android software to web products, developer tools and creative technology experiments.",
    "Some of my projects include Flowba, ONLYUS, Looplab and Voice CRM. I also use BARMO as my creative technology identity for exploring new ideas and products.",
    "I enjoy experimenting with technologies, learning through practical development and continuously improving the products I build.",
    "For me, the best way to understand technology is to build something with it.",
    "I believe in learning by building, experimenting and sharing the journey.",
  ],
  facts: [
    { label: "Focus", value: "Android & AI" },
    { label: "Brand", value: "BARMO" },
    { label: "Approach", value: "Learn by building" },
  ],
  technologies: [
    "Kotlin",
    "Android",
    "JavaScript",
    "TypeScript",
    "Python",
    "HTML",
    "CSS",
    "Next.js",
    "Jetpack Compose",
    "Supabase",
    "AI integrations",
    "Voice technology",
  ],
  barmo: {
    title: "BARMO",
    subtitle: "Creative Technology Brand & Studio",
    description:
      "BARMO is Bhaskar Reddy's creative technology brand and studio—a space for exploring AI experiments, digital product concepts, software development, and new application ideas.",
    href: "https://barmo-mu.vercel.app/",
  },
  contactHeading: "Let's build something.",
  contactDescription:
    "Open to meaningful collaborations, feedback, and interesting technology ideas.",
  email: "gnbhaskar636@gmail.com",
  linkedin: "https://www.linkedin.com/in/bhaskar-gn-80aa083a8/",
  linkedinLabel: "LinkedIn",
  github: "https://github.com/bhaskar24barmo-stack",
  githubLabel: "GitHub",
  instagram: "https://www.instagram.com/_barmo_24/",
  instagramLabel: "Instagram",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "flowba",
    slug: "flowba",
    number: "01",
    title: "Flowba",
    officialName: "Flowba",
    category: "AI Application / Android / Voice AI",
    status: "V1 live, more coming",
    isPrimaryStatus: true,
    featuredOnHome: true,
    summary:
      "Flowba (also WhisperFlow AI) is a voice-first Android companion for hands-free speech input and AI conversations.",
    // TODO: add real metric
    outcome: "V1 live on Android",
    problem:
      "Typing and switching between applications can interrupt a user's workflow. Flowba explores a voice-first interface that works directly over Android apps.",
    purpose:
      "To explore how voice interaction and artificial intelligence can make everyday mobile workflows more natural and convenient.",
    overview:
      "Flowba is a privacy-first native Android voice companion built with Kotlin and Jetpack Compose, paired with a Next.js App Router backend and Supabase Postgres schema. It explores floating radial controls, hold-to-talk speech-to-text, Talk mode conversations, and cross-app text insertion.",
    features: [
      "Floating assistant interface with hold-to-talk speech input",
      "Cross-app speech-to-text dictation powered by Groq Whisper via backend API",
      "AI-powered Talk mode conversations and text-to-speech playback",
      "On-device translation, local Room dictation history, and optional cloud sync",
      "Sensitive-context auto-hide on lock screen, password fields, and blocklisted apps",
    ],
    caveat:
      "Published V1 build covers core floating voice input; some assistant, permission-based, and cloud sync capabilities depend on device permissions and backend configuration.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Android",
      "Material 3",
      "Room",
      "ML Kit",
      "Next.js",
      "TypeScript",
      "Supabase",
    ],
    tags: ["Kotlin", "Android", "Voice AI"],
    image: "/assets/flowba.svg",
    imageAlt:
      "Flowba voice-first Android companion interface showing hold-to-talk waveform",
    href: "https://whisperflow-ai.vercel.app/",
    githubHref: "https://github.com/bhaskar24barmo-stack/flow",
  },
  {
    id: "onlyus",
    slug: "onlyus",
    number: "02",
    title: "ONLYUS",
    officialName: "ONLYUS",
    category: "Web Application / Product Design",
    status: "Live",
    featuredOnHome: true,
    summary:
      "ONLYUS is a private digital space for couples built around shared memories and a focused two-person experience.",
    // TODO: add real metric
    outcome: "Live web app",
    problem:
      "Many social platforms are built around public feeds, followers, and noise rather than private connection between two people.",
    purpose:
      "To explore a calm, private alternative to public social feeds centered around shared memories and daily moments.",
    overview:
      "ONLYUS is an open-source couples application built with TypeScript, React, Tailwind CSS, and Supabase with Row Level Security (RLS) so each couple shares a private, invitation-only space.",
    features: [
      "Account signup with secure invitation-only two-member couple pairing",
      "Private real-time chat with media, reactions, and offline outbox sync",
      "Shared memories, photo albums, journaling, date planner, countdowns, and bucket list",
      "Daily check-in prompts and optional WebRTC/LiveKit calling support",
    ],
    caveat:
      "Real-time calling and push services require project-specific TURN/LiveKit and environment configuration when self-hosted.",
    technologies: [
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Zustand",
      "Supabase",
      "PWA / Capacitor",
    ],
    tags: ["TypeScript", "Web App", "Product"],
    image: "/assets/onlyus-home.jpg",
    imageAlt:
      "ONLYUS couples application home screen showing days together counter and pulse interaction",
    href: "https://onlyus-nu.vercel.app/",
    githubHref: "https://github.com/bhaskar24barmo-stack/clean-repo",
    extraGithubHref: "https://github.com/bhaskar24barmo-stack/us",
    extraGithubLabel: "Source Repo (us)",
  },
  {
    id: "barmo",
    slug: "barmo",
    number: "03",
    title: "BARMO",
    officialName: "BARMO",
    category: "Creative Technology / Studio",
    status: "Studio",
    featuredOnHome: true,
    summary:
      "BARMO is Bhaskar Reddy's creative technology brand exploring AI experiments, digital products, and new ideas.",
    // TODO: add real metric
    outcome: "Creative tech studio brand",
    problem:
      "Independent software experiments need a unified creative identity as ideas grow from prototypes into focused digital products.",
    purpose:
      "To provide a central creative studio identity for Bhaskar Reddy's AI experiments, software builds, and product concepts.",
    overview:
      "BARMO serves as Bhaskar Reddy's creative technology brand and experimental umbrella—bringing together voice AI prototypes, web experiences, and human-centered software design.",
    features: [
      "Creative identity connecting AI experiments and digital products",
      "Exploration of interactive interfaces and software ergonomics",
      "Home for new application concepts before they spin into standalone tools",
    ],
    technologies: ["AI experiments", "Web development", "Product design"],
    tags: ["AI Lab", "Studio", "Creative Tech"],
    image: "/assets/barmo.jpg",
    imageAlt:
      "BARMO creative technology studio landing interface featuring Build The Unknown headline",
    href: "https://barmo-mu.vercel.app/",
    githubHref: "https://github.com/bhaskar24barmo-stack",
  },
  {
    id: "looplab",
    slug: "looplab",
    number: "04",
    title: "Looplab",
    officialName: "Looplab",
    category: "Developer Tools / JavaScript",
    status: "Live",
    featuredOnHome: true,
    summary:
      "Looplab is a zero-dependency JavaScript motion library designed to add clean, lightweight animations to websites.",
    // TODO: add real metric
    outcome: "Live, zero-dependency library",
    problem:
      "Developers often want clean, brand-adaptive animations without adding heavy dependency trees or bloated runtimes.",
    purpose:
      "To make introducing lightweight motion and interactive visuals straightforward for web developers.",
    overview:
      "Looplab is a lightweight JavaScript motion library focused on zero-dependency integration and smooth interactive visual presets for websites.",
    features: [
      "Zero-dependency JavaScript script integration",
      "Lightweight interactive motion presets for web pages",
      "Color-adaptive styling to blend with existing site themes",
    ],
    technologies: ["JavaScript", "HTML", "CSS"],
    tags: ["JavaScript", "Motion", "Developer Tools"],
    image: "/assets/looplab.jpg",
    imageAlt:
      "Looplab JavaScript motion library mobile preview showing Motion and 3D for any website",
    href: "https://looplab-nu.vercel.app/",
  },
  {
    id: "voice-crm",
    slug: "voice-crm",
    number: "05",
    title: "Voice CRM",
    officialName: "Voice CRM",
    category: "AI Application / Voice CRM",
    status: "In Development",
    featuredOnHome: false,
    summary:
      "Voice CRM turns spoken updates into structured customer leads, meeting notes, and follow-up tasks.",
    // TODO: add real metric
    outcome: "In development",
    problem:
      "Manually logging meeting notes, customer updates, leads, and follow-up tasks interrupts everyday work.",
    purpose:
      "To explore how speech-to-text and AI structuring can turn spoken updates directly into organized CRM records.",
    overview:
      "Voice CRM combines a Next.js and Tailwind CSS web workspace with Supabase Row Level Security tables (contacts, leads, tasks, activities, calls) and OpenRouter/speech-to-text integrations.",
    features: [
      "Voice-powered information entry and speech-to-text transcription",
      "AI-assisted structuring of spoken input into notes, leads, tasks, and contacts",
      "Authenticated CRM workspace backed by Supabase Row Level Security",
      "Activity tracking and AI-assisted conversation summaries",
    ],
    caveat:
      "Full workspace authentication, AI parsing, and speech integrations require Supabase and OpenRouter environment configuration.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "OpenRouter AI",
      "Speech-to-text",
    ],
    tags: ["Next.js", "Supabase", "Voice AI"],
    image: "/assets/voice-crm.svg",
    imageAlt:
      "Voice CRM workspace diagram showing voice notes structured into CRM tasks and leads",
    href: "https://voice-crm-landing.vercel.app/",
    githubHref: "https://github.com/bhaskar24barmo-stack/voice-crm",
  },
];

export const HOME_PROJECTS = PROJECTS.filter((p) => p.featuredOnHome);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
