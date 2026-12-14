export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: string;
  statusTone: "active" | "live" | "vision";
  category: "ai" | "web" | "brand";
  summary: string;
  workingNow?: string;
  highlights: string[];
  stack: string[];
  primaryLink: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
  mediaType: "whisperflow" | "onlyus" | "barmo" | "looplab";
}

export interface SkillGroup {
  id: string;
  eyebrow: string;
  title: string;
  items: string[];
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
    "17-year-old student & independent builder exploring AI, software, and digital products—turning bold ideas into real builds toward my own tech company.",
  identityLine:
    "Young, curious, ambitious—obsessed with building things that make a difference.",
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
    eyebrow: "01 / Code",
    title: "Programming Languages",
    items: ["Kotlin", "Java", "Python", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "interests",
    eyebrow: "02 / Focus",
    title: "Technology Interests",
    items: [
      "Artificial Intelligence",
      "AI-powered applications",
      "Android development",
      "Web development",
      "Voice AI",
      "Interactive user interfaces",
      "Product development",
      "Creative technology",
    ],
  },
  {
    id: "tools",
    eyebrow: "03 / Stack",
    title: "Tools & Platforms",
    items: [
      "GitHub",
      "Vercel",
      "AI development tools",
      "Groq / Whisper exploration",
      "Antigravity",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "whisperflow",
    number: "01",
    title: "WhisperFlow AI / Flowba",
    subtitle: "Voice-First Android Assistant Concept",
    status: "In Development",
    statusTone: "active",
    category: "ai",
    summary:
      "Personal AI assistant living inside Android with a floating character and press-and-hold voice interaction.",
    workingNow: "V1 sideload: floating character + hold-to-talk voice typing.",
    highlights: [
      "Customizable 3D AI character",
      "Voice typing & translation",
      "Screen understanding",
      "On-device + cloud AI",
    ],
    stack: ["Kotlin", "Android", "Jetpack Compose", "AI & Speech APIs"],
    primaryLink: {
      label: "Visit WhisperFlow AI",
      href: "https://whisperflow-ai.vercel.app/",
    },
    mediaType: "whisperflow",
  },
  {
    id: "onlyus",
    number: "02",
    title: "ONLYUS",
    subtitle: "Private Digital Space for Couples",
    status: "Live Site",
    statusTone: "live",
    category: "web",
    summary:
      "A calm, intimate couples app built around connection, shared memories, and daily moments together.",
    highlights: [
      "Days-together milestone & mood check-ins",
      "Interactive heartbeat pulse",
      "Countdowns, date planner & bucket list",
      "Shared notes & private journal",
    ],
    stack: ["Web Experience", "Interactive UI", "Product Design"],
    primaryLink: {
      label: "Visit ONLYUS",
      href: "https://onlyus-nu.vercel.app/",
    },
    mediaType: "onlyus",
  },
  {
    id: "barmo",
    number: "03",
    title: "BARMO",
    subtitle: "Creative & Entrepreneurial Tech Brand",
    status: "Brand & Vision",
    statusTone: "vision",
    category: "brand",
    summary:
      "My creative technology umbrella for AI, experimental software, and future-facing digital products.",
    highlights: [
      "AI & experimental product lab",
      "Human-centered creative software",
      "Long-term company foundation",
    ],
    stack: ["AI Focus", "Product Vision", "Creative Dev"],
    primaryLink: {
      label: "Visit BARMO",
      href: "https://barmo-mu.vercel.app/",
    },
    secondaryLink: {
      label: "@buildwithbarmo",
      href: "https://www.instagram.com/buildwithbarmo/",
    },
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
      "Zero-dependency motion and 3D design library built for fast, expressive web interfaces.",
    highlights: [
      "Interactive motion & particle studies",
      "Brand-adaptive color themes",
      "Drop-in zero-dependency script",
    ],
    stack: ["JavaScript", "HTML / CSS", "Motion & 3D"],
    primaryLink: {
      label: "Visit Looplab",
      href: "https://looplab-nu.vercel.app/",
    },
    mediaType: "looplab",
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    phase: "01",
    title: "Sparking Curiosity",
    period: "Foundation",
    description: "Self-taught HTML, CSS, JavaScript, and Python through hands-on builds.",
  },
  {
    phase: "02",
    title: "Mobile & Voice AI",
    period: "Exploration",
    description: "Moved into Java, Kotlin, Jetpack Compose, and Whisper speech experiments.",
  },
  {
    phase: "03",
    title: "Shipping Live Builds",
    period: "Now · Age 17",
    description: "Building WhisperFlow AI alongside ONLYUS, Looplab, and BARMO.",
    active: true,
  },
  {
    phase: "04",
    title: "Tech Company",
    period: "Vision",
    description: "Scaling AI experiments into a real, impactful technology company.",
  },
];

export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: "exp-voice",
    tag: "Voice AI",
    title: "Hold-to-Talk Floating Pipeline",
    description: "Low-latency Android voice capture and transcription over any app.",
    focus: ["Kotlin", "Groq / Whisper"],
    status: "Active",
  },
  {
    id: "exp-3d",
    tag: "3D & Motion",
    title: "Interactive WebGL Systems",
    description: "Touch-responsive 3D particle lattices and lightweight motion tools.",
    focus: ["Three.js", "Looplab"],
    status: "Iterating",
  },
  {
    id: "exp-ai-workflows",
    tag: "Product Lab",
    title: "Rapid AI Prototyping",
    description: "Going from concept sketch to working UI with Antigravity & AI tools.",
    focus: ["Antigravity", "Product UI"],
    status: "Daily",
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    subtitle: "Future Interface",
    description: "Voice, reasoning, and multimodal software that feels alive.",
  },
  {
    id: "football",
    title: "Football",
    subtitle: "Pitch Mindset",
    description: "Speed, vision, teamwork, and composure under pressure.",
  },
  {
    id: "creativity",
    title: "Creative Tech",
    subtitle: "Taste + Code",
    description: "Typography, lighting, and 3D craft that make products memorable.",
  },
  {
    id: "entrepreneurship",
    title: "Big Products",
    subtitle: "Founder Drive",
    description: "Turning focused ideas into scalable tech companies.",
  },
];
