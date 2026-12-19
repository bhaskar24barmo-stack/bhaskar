export type DevelopmentStage =
  | "Live Product"
  | "V1 Live"
  | "Studio Brand"
  | "Active Prototype"
  | "Prototype";

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  officialName: string;
  category: string;
  status: string;
  developmentStage: DevelopmentStage;
  isPrimaryStatus?: boolean;
  featuredOnHome: boolean;
  summary: string;
  outcome: string;
  progress: string;
  problem: string;
  purpose: string;
  overview: string;
  features: string[];
  roadmap: string[];
  demonstrations: string[];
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

export interface FuturePillar {
  number: string;
  title: string;
  description: string;
}

export const SITE_URL = "https://bhaskar-reddy.in";

const DEFAULT_WHATSAPP_NUMBER = "918660124959";

export function getWhatsAppHref(prefilledText?: string): string | null {
  const source =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP_NUMBER;
  const digits = source.replace(/[^\d]/g, "");
  if (!digits) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const query = prefilledText ? `?text=${encodeURIComponent(prefilledText)}` : "";
  return `https://wa.me/${normalized}${query}`;
}

export const PROFILE = {
  name: "Bhaskar Reddy",
  role: "AI Builder & App Developer",
  founderTitle: "Founder, BARMO",
  combinedRole: "AI Builder & App Developer · Founder, BARMO",
  shortDescription:
    "Bhaskar Reddy is an AI Builder, App Developer, and founder of BARMO creating AI-powered applications, SaaS products, mobile apps, and business automation tools.",
  headlineTop: "Bhaskar Reddy",
  headlineBottom: "AI Builder, App Developer & Founder of BARMO.",
  intro:
    "Founder of BARMO—an independent AI and product studio building Flowba, ONLYUS, BARMO AR, BARMO VR, and practical software solutions for businesses.",
  aboutHeading: "Built to learn by shipping.",
  aboutParagraphs: [
    "I'm Bhaskar Reddy, an AI Builder, App Developer, and the founder of BARMO.",
    "I focus on artificial intelligence, Android and web software, SaaS products, and interactive prototypes—shipping products like Flowba, ONLYUS, BARMO AR (COME RA), BARMO VR, and Looplab.",
    "Through BARMO, I combine hands-on engineering and practical AI automation to build software products and custom digital solutions for real-world needs.",
  ],
  philosophy:
    "Learn by building. Experiment through ideas. Turn concepts into products.",
  fullAboutParagraphs: [
    "Hi, I'm Bhaskar Reddy.",
    "I'm an AI Builder, App Developer, and the founder of BARMO—focused on artificial intelligence, mobile applications, web software, SaaS products, and emerging interactive technology.",
    "My work is driven by curiosity and practical execution: building real software, testing ideas quickly, and improving products through hands-on engineering.",
    "Across products and R&D prototypes, my builds span voice-first Android companions (Flowba), private social spaces (ONLYUS), zero-dependency web motion tools (Looplab), camera multiplayer arenas (BARMO AR / COME RA), native mixed-reality shells (BARMO VR), and voice-powered SaaS workflows (Voice CRM).",
    "With BARMO, I'm channeling that same engineering discipline into an independent technology studio helping businesses adopt fast websites, AI chatbots, mobile apps, SaaS MVPs, and workflow automation.",
    "I believe the best way to understand technology is to build with it—and keep shipping.",
  ],
  facts: [
    { label: "Role", value: "AI Builder & Developer" },
    { label: "Founder Of", value: "BARMO Studio" },
    { label: "Focus", value: "AI, Apps & SaaS" },
  ],
  technologies: [
    "Kotlin",
    "Android",
    "Jetpack Compose",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "React",
    "Python",
    "Three.js & WebXR",
    "MediaPipe & OpenGL ES",
    "Supabase",
    "Voice AI & LLMs",
  ],
  barmo: {
    title: "BARMO",
    subtitle: "Technology & AI Innovation Studio",
    description:
      "BARMO is the independent technology and product studio founded by Bhaskar Reddy—focused on AI development, custom web and mobile applications, SaaS products, and business automation.",
    href: "https://barmo-mu.vercel.app/",
  },
  future: {
    heading: "Where BARMO is headed next.",
    subtitle:
      "Expanding from independent AI and spatial computing prototypes into reliable AI tools, custom apps, and SaaS products.",
    statement: "I don't want to just use the future. I want to help build it.",
    nowProjectSlug: "barmo-ar",
    nowEyebrow: "Active R&D · Camera & Spatial Multiplayer",
    nowSummary:
      "BARMO AR (COME RA) brings live camera person lock, WebXR / rear-camera HUD rendering, Three.js, Spatial Audio, QR room pairing, Supabase combat sync, and an Android APK together in real surroundings.",
  },
  contactHeading: "Start a project with Bhaskar Reddy × BARMO.",
  contactDescription:
    "Looking for a website, AI chatbot, mobile app, SaaS MVP, or workflow automation? Send your requirements and let's scope it clearly.",
  email: "gnbhaskar636@gmail.com",
  linkedin: "https://www.linkedin.com/in/bhaskar-gn-80aa083a8/",
  linkedinLabel: "LinkedIn",
  github: "https://github.com/bhaskar24barmo-stack",
  githubLabel: "GitHub",
  instagram: "https://www.instagram.com/_barmo_24/",
  instagramHandle: "@_barmo_24",
  instagramLabel: "Instagram (@_barmo_24)",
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
    developmentStage: "V1 Live",
    isPrimaryStatus: true,
    featuredOnHome: true,
    summary:
      "Flowba (also WhisperFlow AI) is a voice-first Android companion for hands-free speech input and AI conversations.",
    outcome: "V1 live on Android · Active roadmap",
    progress:
      "Published V1 includes the floating voice input shell, hold-to-talk speech recognition, and Next.js/Supabase backend integration. Deeper assistant context capabilities continue in active development.",
    problem:
      "Typing on mobile and switching between applications interrupts everyday workflows. Flowba explores a voice-first interface that works directly above Android apps.",
    purpose:
      "To make hands-free speech dictation, translation, and AI assistance feel natural and fast on Android devices.",
    overview:
      "Flowba is a privacy-conscious native Android voice companion built with Kotlin and Jetpack Compose, paired with a Next.js App Router backend and Supabase Postgres schema for syncing and speech APIs.",
    features: [
      "Floating assistant overlay with hold-to-talk speech capture",
      "Cross-app speech-to-text dictation powered by Groq Whisper via backend API",
      "Talk mode AI conversations with text-to-speech voice responses",
      "On-device translation, Room local dictation history, and optional cloud sync",
      "Automatic hiding on lock screens, password inputs, and sensitive apps",
    ],
    roadmap: [
      "Streamlined Android onboarding and smoother floating bubble ergonomics",
      "Expanded multilingual accuracy and lower-latency speech round-trips",
      "Optional customizable companion UI and structured quick commands",
    ],
    demonstrations: [
      "Live companion showcase web experience at whisperflow-ai.vercel.app",
      "Inspectable Kotlin + Jetpack Compose and Next.js source repository on GitHub",
    ],
    caveat:
      "Published V1 covers core floating voice input; some permissions-dependent features and cloud sync require explicit device permissions and backend configuration.",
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
    developmentStage: "Live Product",
    featuredOnHome: true,
    summary:
      "ONLYUS is a private digital space for couples built around shared memories and a calm two-person experience.",
    outcome: "Live web app · Open-source build",
    progress:
      "Live deployed web application with Supabase Row Level Security two-member pairing, shared memories, journaling, and real-time chat.",
    problem:
      "Mainstream social networks optimize for public feeds, algorithms, and followers rather than a private, focused space for two people.",
    purpose:
      "To give couples a calm, invitation-only digital space dedicated to shared memories and daily connection.",
    overview:
      "ONLYUS is an open-source couples web and PWA experience built with TypeScript, React, Tailwind CSS, Zustand, and Supabase Row Level Security (RLS).",
    features: [
      "Secure invitation-only two-member couple pairing",
      "Private real-time chat with media, reactions, and offline outbox queuing",
      "Shared photo albums, journaling, date planner, countdowns, and bucket list",
      "Daily connection prompts with optional WebRTC/LiveKit calling support",
    ],
    roadmap: [
      "Refined Android/Capacitor mobile packaging and push notification reliability",
      "Additional shared anniversary timelines and lightweight offline media caching",
    ],
    demonstrations: [
      "Live deployed web app at onlyus-nu.vercel.app",
      "Complete open-source frontend and database security policies on GitHub",
    ],
    caveat:
      "Real-time calling and push services require TURN/LiveKit and push credentials when self-hosted.",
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
      "ONLYUS couples web application screen built by Bhaskar Reddy showing days together counter",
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
    category: "Technology & AI Studio",
    status: "Studio",
    developmentStage: "Studio Brand",
    featuredOnHome: true,
    summary:
      "BARMO is Bhaskar Reddy's independent technology studio for AI products, business software, apps, and digital experiments.",
    outcome: "Active studio brand & business platform",
    progress:
      "Active studio umbrella uniting Bhaskar Reddy's consumer apps, developer tools, AI R&D, and client-facing software services.",
    problem:
      "Independent products and business software services need one cohesive technology identity connecting experimentation with dependable delivery.",
    purpose:
      "To build practical digital products under one studio roof and help businesses launch modern websites, AI workflows, and custom software.",
    overview:
      "Founded by Bhaskar Reddy, BARMO operates both as an experimental product lab and a focused software & AI services studio.",
    features: [
      "Home for original software products and AI/spatial R&D",
      "Business solutions in websites, AI chatbots, mobile apps, SaaS MVPs, and automation",
      "Clean, responsive engineering built on Next.js, Kotlin, TypeScript, and Supabase",
    ],
    roadmap: [
      "Deliver custom business websites, AI support assistants, and automation pipelines",
      "Spin standalone BARMO R&D prototypes into dedicated software releases",
    ],
    demonstrations: [
      "BARMO studio identity live at barmo-mu.vercel.app",
      "Dedicated studio overview and services hub at bhaskar-reddy.in/barmo",
    ],
    technologies: ["Next.js", "TypeScript", "AI Integrations", "Android", "Supabase"],
    tags: ["Studio", "AI Products", "Software"],
    image: "/assets/barmo.jpg",
    imageAlt:
      "BARMO technology and product innovation studio interface created by Bhaskar Reddy",
    href: "https://barmo-mu.vercel.app/",
    githubHref: "https://github.com/bhaskar24barmo-stack",
  },
  {
    id: "barmo-ar",
    slug: "barmo-ar",
    number: "04",
    title: "BARMO AR (COME RA)",
    officialName: "BARMO AR (COME RA)",
    category: "Camera Shooter / WebXR & Android",
    status: "Prototype · APK v1.7",
    developmentStage: "Active Prototype",
    isPrimaryStatus: true,
    featuredOnHome: true,
    summary:
      "Real-world camera multiplayer shooter where friends battle in physical surroundings using live person lock, WebXR, and QR pairing.",
    outcome: "Active prototype · Web app & Android APK v1.7",
    progress:
      "Working prototype across browser camera HUD, WebXR immersive-ar support, MediaPipe person detection, QR multiplayer lobbies, Supabase combat resolution, and landscape Android APK v1.7.",
    problem:
      "Most mobile multiplayer games disconnect players inside purely virtual maps instead of turning the real physical room around friends into the arena.",
    purpose:
      "To explore real-time camera computer vision, spatial audio, and low-latency multiplayer tag mechanics on phones.",
    overview:
      "COME RA (the BARMO AR camera arena) pairs a Next.js App Router + Three.js + WebXR frontend with MediaPipe EfficientDet-Lite0 person detection, QR room scanning, server-authoritative Next.js/Supabase pulse tag endpoints, and an Android APK wrapper.",
    features: [
      "WebXR immersive-ar mode on ARCore Chrome plus explicit live rear-camera HUD preview",
      "Real-time person sight lock powered by MediaPipe Tasks Vision (EfficientDet-Lite0)",
      "QR code multiplayer room creation, camera scanner join flow, and Solo Practice range",
      "Calibrated shared floor origin, 360° radar ring, Spatial Web Audio, and haptic recoil",
      "Server-authoritative HP, shield, energy regeneration, and tag hit validation via Supabase",
    ],
    roadmap: [
      "Cross-phone cloud anchor alignment exploration with native ARCore / ARKit bridges",
      "Low-light MediaPipe confidence tuning and tournament lobby modes",
    ],
    demonstrations: [
      "Includes Solo Range practice mode, QR friend rooms, and installable Android APK v1.7 build",
      "Source code and automated combat logic tests available on GitHub (come-ra)",
    ],
    caveat:
      "Prototype clearly distinguishes WebXR 6DoF AR tracking from camera-preview non-AR fallback. Online multiplayer rooms require HTTPS and Supabase configuration.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "WebXR",
      "MediaPipe Vision",
      "Supabase",
      "Android APK",
    ],
    tags: ["BARMO AR", "MediaPipe", "WebXR"],
    image: "/assets/come-ra.svg",
    imageAlt:
      "BARMO AR COME RA camera shooter HUD diagram showing reticle lock and 360-degree radar",
    githubHref: "https://github.com/bhaskar24barmo-stack/come-ra",
  },
  {
    id: "barmo-vr",
    slug: "barmo-vr",
    number: "05",
    title: "BARMO VR",
    officialName: "BARMO VR",
    category: "Mixed Reality / Native Android",
    status: "Prototype · APK",
    developmentStage: "Prototype",
    featuredOnHome: true,
    summary:
      "Native Kotlin Android mixed-reality headset shell with CameraX passthrough, MediaPipe hand pinch tracking, and OpenGL ES stereo rendering.",
    outcome: "Native Kotlin Android prototype · Debug APK built",
    progress:
      "Implemented native Kotlin modules for CameraX passthrough, MediaPipe hand-landmark cursor/pinch gestures, gaze fallback, floating browser/keyboard/app dock, Room workspace persistence, and OpenGL ES dual-eye rendering.",
    problem:
      "Affordable phone-based VR headsets rarely offer customizable floating multi-window workspaces with camera passthrough and bare-hand pinch controls.",
    purpose:
      "To prototype a lightweight native mixed-reality workspace shell directly on Android hardware without requiring expensive standalone XR headsets.",
    overview:
      "BARMO VR is a native Kotlin Android application targeting Shinecon-style phone headsets, combining CameraX rear passthrough, MediaPipe hand tracking, rotation-vector head tracking, and an OpenGL ES stereo lens-corrected renderer.",
    features: [
      "OpenGL ES dual-eye stereo viewport with adjustable IPD and barrel lens correction",
      "CameraX rear-camera passthrough and rotation-vector head tracking with recenter control",
      "MediaPipe hand-landmark cursor with thumb-index pinch click/drag and palm dock toggle",
      "Floating workspace windows: web browser shortcuts, virtual keyboard, launcher, and screen mirror",
      "1.5-second gaze-click and touch fallbacks stored locally with Room",
    ],
    roadmap: [
      "Per-device lens distortion presets and faster WebView texture capture",
      "Smoother hand-to-eye coordinate calibration profiles across different phone screens",
    ],
    demonstrations: [
      "Built native debug APK (`BarmoVR-Final-debug.apk`) with GitHub Actions APK workflow",
    ],
    caveat:
      "Experimental mixed-reality prototype designed for phone headsets; head tracking uses 3DoF orientation sensors and stereo passthrough uses a single rear camera.",
    technologies: [
      "Kotlin",
      "Android",
      "CameraX",
      "MediaPipe Hands",
      "OpenGL ES",
      "Room",
      "WebView",
    ],
    tags: ["Kotlin", "OpenGL ES", "Mixed Reality"],
    image: "/assets/barmo-vr.svg",
    imageAlt:
      "BARMO VR dual-eye stereo mixed-reality interface built with Kotlin and OpenGL ES",
  },
  {
    id: "looplab",
    slug: "looplab",
    number: "06",
    title: "Looplab",
    officialName: "Looplab",
    category: "Developer Tools / JavaScript",
    status: "Live",
    developmentStage: "Live Product",
    featuredOnHome: true,
    summary:
      "Looplab is a zero-dependency JavaScript motion library designed to add clean, lightweight animations to websites.",
    outcome: "Live, zero-dependency library",
    progress:
      "Live documentation and preview site running with lightweight, zero-dependency JavaScript motion presets.",
    problem:
      "Many animation libraries introduce heavy bundle sizes or complex setup just to add clean interactive motion to marketing and product pages.",
    purpose:
      "To give web developers an effortless, zero-dependency drop-in motion layer that adapts cleanly to existing themes.",
    overview:
      "Looplab focuses on minimal script integration, theme-adaptive presets, and smooth visual motion using vanilla JavaScript, HTML, and CSS.",
    features: [
      "Zero-dependency JavaScript integration with minimal footprint",
      "Configurable interactive motion presets for modern web pages",
      "Color-adaptive styling to match existing dark or light interfaces",
    ],
    roadmap: [
      "Package clean npm distribution alongside the CDN script snippet",
      "Expand accessible reduced-motion presets and interactive playground controls",
    ],
    demonstrations: [
      "Interactive product showcase and presets live at looplab-nu.vercel.app",
    ],
    technologies: ["JavaScript", "HTML", "CSS"],
    tags: ["JavaScript", "Motion", "Developer Tools"],
    image: "/assets/looplab.jpg",
    imageAlt:
      "Looplab zero-dependency JavaScript motion library interface built by Bhaskar Reddy",
    href: "https://looplab-nu.vercel.app/",
  },
  {
    id: "voice-crm",
    slug: "voice-crm",
    number: "07",
    title: "Voice CRM",
    officialName: "Voice CRM",
    category: "AI Application / SaaS",
    status: "Prototype",
    developmentStage: "Prototype",
    featuredOnHome: false,
    summary:
      "Voice CRM turns spoken updates into structured customer leads, meeting notes, and follow-up tasks.",
    outcome: "Working prototype · Landing page live",
    progress:
      "Landing page deployed and Next.js + Supabase RLS workspace implemented for voice-to-CRM extraction workflows.",
    problem:
      "Manually logging customer call summaries, leads, notes, and follow-up tasks after meetings slows down founders and small teams.",
    purpose:
      "To explore how speech-to-text and AI structuring can automatically turn voice notes into organized CRM records.",
    overview:
      "Voice CRM combines a Next.js and Tailwind CSS workspace with Supabase Row Level Security tables (contacts, leads, tasks, activities, calls) and OpenRouter + speech-to-text routing.",
    features: [
      "Voice-first note capture and speech-to-text transcription",
      "AI structuring of spoken updates into contacts, leads, meeting notes, and tasks",
      "Authenticated workspace backed by Supabase Row Level Security",
      "Activity feed and automated follow-up summaries",
    ],
    roadmap: [
      "WhatsApp/email digest connectors and calendar follow-up reminders",
      "Team workspace permissions and custom business pipeline fields",
    ],
    demonstrations: [
      "Live product overview at voice-crm-landing.vercel.app",
      "Full Next.js + Supabase workspace repository on GitHub",
    ],
    caveat:
      "Experimental SaaS prototype; full workspace parsing requires Supabase and OpenRouter API keys configured.",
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
      "Voice CRM workspace diagram showing voice notes structured into leads and tasks",
    href: "https://voice-crm-landing.vercel.app/",
    githubHref: "https://github.com/bhaskar24barmo-stack/voice-crm",
  },
];

export const FUTURE_PILLARS: FuturePillar[] = [
  {
    number: "01",
    title: "AI & Voice Products",
    description:
      "Advancing Flowba and practical voice workflows so speech and AI assistants remove daily friction on Android and web.",
  },
  {
    number: "02",
    title: "Camera AR & Mixed Reality",
    description:
      "Refining BARMO AR (COME RA) and BARMO VR with sharper on-device computer vision, spatial tracking, and native mobile performance.",
  },
  {
    number: "03",
    title: "BARMO Client Solutions",
    description:
      "Helping businesses launch fast websites, AI support chatbots, custom apps, SaaS MVPs, and automated internal tools.",
  },
];

export const HOME_PROJECTS = PROJECTS.filter((p) => p.featuredOnHome);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
