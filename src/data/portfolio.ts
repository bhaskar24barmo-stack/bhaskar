export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  categoryLabel: string;
  subtitle: string;
  status: string;
  statusTone: "active" | "live" | "vision";
  category: "ai" | "web" | "brand";
  summary: string;
  workingNow?: string;
  plannedNote?: string;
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
  title: "Young Tech Entrepreneur · Student · Independent Builder",
  badge: "BHASKAR // BARMO",
  heroHeadline: "Building Ideas Into Digital Experiences.",
  altHeadline: "17. Curious. Building the Future, One Idea at a Time.",
  description:
    "I'm Bhaskar—a 17-year-old student and independent builder exploring AI, Android, and expressive web software. Under BARMO, I turn raw ideas into real products.",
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
    title: "Flowba / WhisperFlow AI",
    categoryLabel: "Voice AI · Android",
    subtitle: "Intelligent Android Assistant Concept",
    status: "Experimental · In Development",
    statusTone: "active",
    category: "ai",
    summary:
      "A voice-first personal AI assistant living inside Android—built around a floating interface and press-and-hold voice interaction.",
    workingNow:
      "Live V1 sideload build: floating character overlay + hold-to-talk voice typing.",
    plannedNote:
      "Planned (not live yet): customizable 3D character, translation, screen understanding, and hybrid on-device/cloud AI.",
    highlights: [
      "Floating assistant overlay",
      "Hold-to-talk voice typing",
      "Translation & speech AI (planned)",
      "Screen understanding (planned)",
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
    categoryLabel: "Consumer Web · Product",
    subtitle: "Private Digital Space for Couples",
    status: "Live Site",
    statusTone: "live",
    category: "web",
    summary:
      "An intimate couples experience focused on personal connection, shared memories, and daily moments without social feed noise.",
    highlights: [
      "Days-together milestone rhythm",
      "Interactive heartbeat pulse",
      "Date planner & bucket list",
      "Private shared journal",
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
    categoryLabel: "Brand Ecosystem · Studio",
    subtitle: "Creative & Entrepreneurial Tech Brand",
    status: "Brand & Vision",
    statusTone: "vision",
    category: "brand",
    summary:
      "My creative technology ecosystem exploring AI, experimental digital products, and the early foundation for a future company.",
    highlights: [
      "AI & experimental product lab",
      "Creative software direction",
      "Long-term company umbrella",
    ],
    stack: ["AI Focus", "Product Vision", "Creative Development"],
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
    categoryLabel: "Open Library · Motion",
    subtitle: "Interactive Motion & 3D Design Library",
    status: "Live Site",
    statusTone: "live",
    category: "web",
    summary:
      "A zero-dependency interactive motion and 3D design library built for fast, expressive creative frontend experimentation.",
    highlights: [
      "Interactive motion primitives",
      "Brand-adaptive color themes",
      "Zero-dependency drop-in script",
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
    description:
      "Self-taught HTML, CSS, JavaScript, and Python through hands-on experiments.",
  },
  {
    phase: "02",
    title: "Mobile & Voice AI",
    period: "Exploration",
    description:
      "Moved into Java, Kotlin, Jetpack Compose, and Whisper speech pipelines.",
  },
  {
    phase: "03",
    title: "Shipping Live Builds",
    period: "Now · Age 17",
    description:
      "Building Flowba / WhisperFlow AI alongside ONLYUS, BARMO, and Looplab.",
    active: true,
  },
  {
    phase: "04",
    title: "Tech Company",
    period: "Vision",
    description:
      "Growing independent experiments into meaningful, large-scale digital products.",
  },
];

export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: "exp-voice",
    tag: "Voice AI",
    title: "Hold-to-Talk Floating Pipeline",
    description:
      "Low-latency Android voice capture and transcription over any active app.",
    focus: ["Kotlin", "Groq / Whisper"],
    status: "Experimental",
  },
  {
    id: "exp-3d",
    tag: "Motion & WebGL",
    title: "PBR Chrome & Glass Shaders",
    description:
      "Studio-lit reflective geometry and smooth scroll choreography without bloat.",
    focus: ["Three.js", "GSAP"],
    status: "Iterating",
  },
  {
    id: "exp-ai-workflows",
    tag: "Product Lab",
    title: "Rapid AI Prototyping",
    description:
      "Turning raw concepts into interactive products with Antigravity & AI tools.",
    focus: ["Antigravity", "Product UI"],
    status: "Daily",
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    subtitle: "Future Interface",
    description: "Voice, reasoning, and software that feels genuinely intuitive.",
  },
  {
    id: "football",
    title: "Football",
    subtitle: "Pitch Mindset",
    description: "Vision, pace, teamwork, and composure under pressure.",
  },
  {
    id: "creativity",
    title: "Creative Tech",
    subtitle: "Craft + Code",
    description: "Editorial typography, lighting, and motion with intent.",
  },
  {
    id: "entrepreneurship",
    title: "Big Products",
    subtitle: "Founder Drive",
    description: "Turning focused builds into enduring technology companies.",
  },
];
