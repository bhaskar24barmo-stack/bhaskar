export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: string;
  statusTone: "active" | "live" | "vision";
  category: "ai" | "web" | "brand";
  summary: string;
  vision?: string;
  workingNow?: string;
  planned?: string[];
  stack: string[];
  primaryLink: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
  accent: string;
  mediaType: "whisperflow" | "onlyus" | "barmo" | "looplab";
}

export interface SkillGroup {
  id: string;
  eyebrow: string;
  title: string;
  note: string;
  items: { name: string; context: string }[];
}

export interface JourneyStep {
  phase: string;
  title: string;
  period: string;
  description: string;
  active?: boolean;
}

export interface ExperimentItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  focus: string[];
  status: string;
}

export interface InterestItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export const PROFILE = {
  name: "Bhaskar",
  age: 17,
  title: "Student | AI Enthusiast | Independent Builder | Future Tech Entrepreneur",
  badge: "17 · Student · Independent Builder",
  headline: "Curious About AI. Driven to Build Big Things.",
  altHeadline: "17. Curious. Building the Future, One Idea at a Time.",
  description:
    "I'm Bhaskar, a student and independent builder passionate about artificial intelligence, software development, and creating meaningful digital products. I enjoy learning new technologies, experimenting with ambitious ideas, and turning imagination into real projects. My long-term vision is to build my own technology company.",
  identityLine:
    "I am young, curious, ambitious, and obsessed with building things that can make a difference.",
  manifestoStatement: "I don't want to just use the future. I want to help build it.",
  closingStatement: "Think Big. Learn Constantly. Build Fearlessly.",
  email: "gnbhaskar636@gmail.com",
  github: "https://github.com/bhaskar24barmo-stack",
  githubHandle: "bhaskar24barmo-stack",
  instagram: "https://www.instagram.com/buildwithbarmo/",
  instagramHandle: "@buildwithbarmo",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    eyebrow: "01 / Foundations",
    title: "Programming Languages",
    note: "Languages I use, learn, and build real experiments with.",
    items: [
      { name: "Kotlin", context: "Android UI & app logic" },
      { name: "Java", context: "Object-oriented & Android roots" },
      { name: "Python", context: "AI scripting & rapid prototypes" },
      { name: "HTML", context: "Semantic web structure" },
      { name: "CSS", context: "Responsive layout & motion" },
      { name: "JavaScript", context: "Interactive web & 3D canvas" },
    ],
  },
  {
    id: "interests",
    eyebrow: "02 / Focus Areas",
    title: "Technology Interests",
    note: "Domains I actively explore to design smarter digital products.",
    items: [
      { name: "Artificial Intelligence", context: "Core curiosity & system design" },
      { name: "AI-powered applications", context: "Turning models into useful tools" },
      { name: "Android development", context: "Native mobile experiences" },
      { name: "Web development", context: "Modern full-stack interfaces" },
      { name: "Voice AI", context: "Natural hold-to-talk interfaces" },
      { name: "Interactive user interfaces", context: "Fluid motion & tactile feedback" },
      { name: "Product development", context: "Going from concept to usable build" },
      { name: "Creative technology", context: "Blending code, 3D & visual craft" },
    ],
  },
  {
    id: "tools",
    eyebrow: "03 / Workbench",
    title: "Tools & Platforms",
    note: "Platforms and developer ecosystems supporting my daily workflow.",
    items: [
      { name: "GitHub", context: "Version control & shipping code" },
      { name: "Vercel", context: "Fast web deployments & previews" },
      { name: "AI development tools", context: "Accelerating research & iteration" },
      { name: "Groq / Whisper exploration", context: "Low-latency speech experimentation" },
      { name: "Antigravity", context: "Agentic engineering & prototyping" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "whisperflow",
    number: "01",
    title: "WhisperFlow AI / Flowba",
    subtitle: "Intelligent Android Voice Assistant Concept",
    status: "In Development",
    statusTone: "active",
    category: "ai",
    summary:
      "A personal AI assistant designed to live naturally inside an Android phone—centered around fast hold-to-talk voice interaction and an expressive floating interface.",
    vision:
      "Create a personal AI assistant that lives inside an Android phone and provides natural, frictionless interactions.",
    workingNow:
      "Early V1 sideload build explores the floating character overlay and hold-to-talk voice typing mechanics.",
    planned: [
      "Customizable 3D human-like AI character",
      "Floating assistant interface & press-and-hold voice interaction",
      "Voice typing, speech recognition & translation",
      "AI-powered conversations & screen understanding",
      "Hybrid on-device and cloud AI processing",
    ],
    stack: ["Kotlin", "Android", "Jetpack Compose", "AI APIs", "Speech & Whisper"],
    primaryLink: {
      label: "Visit WhisperFlow AI",
      href: "https://whisperflow-ai.vercel.app/",
    },
    accent: "#38BDF8",
    mediaType: "whisperflow",
  },
  {
    id: "onlyus",
    number: "02",
    title: "ONLYUS",
    subtitle: "A Digital Experience Designed for Couples",
    status: "Live Site",
    statusTone: "live",
    category: "web",
    summary:
      "An intimate, dedicated digital space crafted for couples to stay connected, track shared milestones, and preserve meaningful moments together.",
    vision:
      "Replace noisy social feeds with a calm, personal space built exclusively around one relationship.",
    planned: [
      "Days-together milestone rhythm & personal check-ins",
      "Heartbeat pulse interaction & private messaging",
      "Countdowns, date planner, bucket list & shared notes",
      "Private and shared relationship journal",
    ],
    stack: ["Web Experience", "Interactive UI", "Product Design"],
    primaryLink: {
      label: "Visit ONLYUS",
      href: "https://onlyus-nu.vercel.app/",
    },
    accent: "#F43F5E",
    mediaType: "onlyus",
  },
  {
    id: "barmo",
    number: "03",
    title: "BARMO",
    subtitle: "Creative & Entrepreneurial Technology Brand",
    status: "Brand & Vision",
    statusTone: "vision",
    category: "brand",
    summary:
      "My broader creative and entrepreneurial technology brand—an independent umbrella for exploring AI, digital products, experimental software, and future-facing ideas.",
    vision:
      "Grow BARMO into a home for ambitious products and experimental technology built from scratch.",
    planned: [
      "AI & experimental product research",
      "Creative software & human-centered tools",
      "Long-term foundation for a technology company",
    ],
    stack: ["AI Focus", "Product Vision", "Creative Development", "Brand Identity"],
    primaryLink: {
      label: "Visit BARMO",
      href: "https://barmo-mu.vercel.app/",
    },
    secondaryLink: {
      label: "Follow @buildwithbarmo",
      href: "https://www.instagram.com/buildwithbarmo/",
    },
    accent: "#818CF8",
    mediaType: "barmo",
  },
  {
    id: "looplab",
    number: "04",
    title: "Looplab",
    subtitle: "Interactive Motion & 3D Design Library",
    status: "Live Site",
    statusTone: "live",
    category: "web",
    summary:
      "An open interactive motion and 3D design library built for creative frontend experimentation—delivering lightweight visual systems that adapt cleanly to a site's brand.",
    vision:
      "Make expressive 3D and motion patterns effortless to drop into modern web projects.",
    planned: [
      "Interactive motion primitives & particle studies",
      "Zero-dependency frontend architecture",
      "Brand-adaptive color & performance tuning",
    ],
    stack: ["JavaScript", "HTML / CSS", "Motion Design", "3D Web"],
    primaryLink: {
      label: "Visit Looplab",
      href: "https://looplab-nu.vercel.app/",
    },
    accent: "#22D3EE",
    mediaType: "looplab",
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    phase: "01",
    title: "Sparking Curiosity",
    period: "Foundation",
    description:
      "Started by taking software apart mentally—learning HTML, CSS, JavaScript, and Python through self-study and small late-night builds.",
  },
  {
    phase: "02",
    title: "Mobile & Voice Exploration",
    period: "Learning Curve",
    description:
      "Stepped into Java, Kotlin, and Jetpack Compose while exploring how AI and speech models like Whisper can make phones feel more natural to talk to.",
  },
  {
    phase: "03",
    title: "Shipping Real Concepts",
    period: "Now · Age 17",
    description:
      "Actively developing WhisperFlow AI (Flowba) for Android alongside live web projects like ONLYUS, Looplab, and the BARMO studio identity.",
    active: true,
  },
  {
    phase: "04",
    title: "Building a Tech Company",
    period: "Long-Term Vision",
    description:
      "Turning years of hands-on experiments, product taste, and AI engineering into an independent company creating impactful digital products.",
  },
];

export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: "exp-voice",
    tag: "Voice AI Prototype",
    title: "Press-and-Hold Floating Voice Pipeline",
    description:
      "Testing low-latency speech capture and transcription workflows on Android with a non-intrusive floating trigger that stays out of the user's way.",
    focus: ["Kotlin", "Groq / Whisper", "Floating Overlay"],
    status: "Active Exploration",
  },
  {
    id: "exp-3d",
    tag: "Creative Frontend",
    title: "Real-Time 3D Particle & Motion Studies",
    description:
      "Building GPU-friendly WebGL particle fields, smooth scroll physics, and zero-dependency motion modules inside Looplab and this portfolio.",
    focus: ["Three.js", "Canvas", "Motion Systems"],
    status: "Iterating",
  },
  {
    id: "exp-ai-workflows",
    tag: "Product Engineering",
    title: "Rapid Concept-to-Interface Prototyping",
    description:
      "Using modern AI development tools and Antigravity to go from raw idea sketches to interactive interfaces quickly, then refining every detail by hand.",
    focus: ["AI Tools", "Antigravity", "Product Design"],
    status: "Daily Practice",
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    subtitle: "The Next Computing Shift",
    description:
      "Fascinated by how reasoning, voice, and multimodal models can turn software from static menus into intuitive companions.",
  },
  {
    id: "football",
    title: "Football",
    subtitle: "Pitch Mindset",
    description:
      "Love football for its pace, vision, teamwork, and composure under pressure—the same mindset I bring to building products.",
  },
  {
    id: "creativity",
    title: "Creative Technology",
    subtitle: "Where Taste Meets Code",
    description:
      "Caring deeply about typography, motion, lighting, and atmosphere so the things I build feel memorable instead of generic.",
  },
  {
    id: "entrepreneurship",
    title: "Large-Scale Products",
    subtitle: "Founder Ambition",
    description:
      "Studying how small, focused experiments grow into scalable products and enduring technology companies.",
  },
];
