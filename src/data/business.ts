export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  problem: string;
  audience: string;
  deliverables: string[];
  benefits: string[];
  typicalTimeline: string;
  engagementModel: string;
}

export interface ExperimentItem {
  id: string;
  number: string;
  title: string;
  status: string;
  category: string;
  summary: string;
  whatItTests: string;
  stack: string[];
  image: string;
  imageAlt: string;
  caveat: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  relatedProjectSlug?: string;
}

export const BARMO_FOCUS_AREAS = [
  "AI development",
  "Website development",
  "Mobile application development",
  "SaaS product development",
  "Business automation",
  "AI-powered business solutions",
  "Custom software development",
  "Digital product design",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "websites",
    number: "01",
    title: "Business Websites & High-Converting Landing Pages",
    shortTitle: "Business Websites & Landing Pages",
    tagline:
      "Fast, mobile-first Next.js websites engineered for Google visibility and clear customer conversion.",
    problem:
      "Outdated, slow, or template-heavy websites fail to explain what a business actually does, rank poorly on Google, and lose mobile visitors before they reach out.",
    audience:
      "Founders, local businesses, agencies, educators, and startups needing a credible online storefront or product launch page.",
    deliverables: [
      "Custom responsive UI/UX built with Next.js App Router, TypeScript, and Tailwind CSS",
      "Technical SEO foundation: Schema.org structured data, sitemap, robots.txt, canonical URLs, and Open Graph metadata",
      "Core Web Vitals optimization for fast mobile loading and high contrast accessibility",
      "Direct lead capture via inquiry form, email routing, or WhatsApp CTA",
    ],
    benefits: [
      "Stronger first impression that builds immediate visitor trust",
      "Cleaner search engine indexing for brand and service queries",
      "Higher inquiry clarity without bloated site builders or monthly lock-in",
    ],
    typicalTimeline: "1–3 weeks",
    engagementModel: "Custom quote based on scope",
  },
  {
    id: "ai-chatbots",
    number: "02",
    title: "AI Chatbots & Customer-Support Automation",
    shortTitle: "AI Chatbots & Support Automation",
    tagline:
      "Grounded AI assistants trained on your actual business FAQs, documentation, and intake rules.",
    problem:
      "Teams spend hours answering the same pricing, availability, and onboarding questions manually—while after-hours website visitors leave without a response.",
    audience:
      "Service businesses, clinics, coaching centers, SaaS products, and online stores handling repetitive customer questions.",
    deliverables: [
      "Custom AI chat interface integrated into your website or web portal",
      "Structured knowledge grounding so answers reflect your real services and policies",
      "Lead qualification & handoff flow capturing customer details cleanly",
      "Fallback routing to email or WhatsApp when human support is needed",
    ],
    benefits: [
      "24/7 instant responses to common customer inquiries",
      "Reduced manual support workload for small teams",
      "Structured lead capture instead of lost website traffic",
    ],
    typicalTimeline: "1–2 weeks",
    engagementModel: "Custom quote based on scope",
  },
  {
    id: "mobile-apps",
    number: "03",
    title: "Custom Mobile Applications (Android & Cross-Platform)",
    shortTitle: "Custom Mobile Applications",
    tagline:
      "Practical Android apps in Kotlin and Jetpack Compose, or rapid mobile builds wired to modern cloud backends.",
    problem:
      "Off-the-shelf tools rarely match specialized workflows on mobile, especially when hardware features like voice, camera, offline storage, or clean gestures matter.",
    audience:
      "Startups, creators, and businesses launching a dedicated Android app or companion mobile experience.",
    deliverables: [
      "Native Android interfaces with Kotlin, Jetpack Compose, and Material 3 (or Capacitor mobile wrappers)",
      "Authentication, local offline storage (Room), and cloud API integration (Supabase / Next.js)",
      "Camera, speech-to-text, or background overlay capabilities tailored to your use case",
      "Signed APK/AAB build pipeline ready for testing or store submission",
    ],
    benefits: [
      "Fast, responsive native feel tailored around real mobile ergonomics",
      "Reliable offline-aware data handling and clean API architecture",
      "Direct path from clickable prototype to testable Android builds",
    ],
    typicalTimeline: "3–6 weeks",
    engagementModel: "Custom quote based on scope",
  },
  {
    id: "saas-mvp",
    number: "04",
    title: "SaaS MVP Development for Startups",
    shortTitle: "SaaS MVP Development",
    tagline:
      "Go from product idea to a clean, usable full-stack web MVP with authentication, database, and core AI features.",
    problem:
      "Founders often lose months over-engineering infrastructure or waiting on agencies before putting a working product in front of early users.",
    audience:
      "Early-stage founders and solo builders validating a new software or AI-powered product.",
    deliverables: [
      "Full-stack Next.js App Router + TypeScript application",
      "PostgreSQL database schema with Row Level Security (RLS) and auth via Supabase",
      "Core product dashboard, user flows, and integrated LLM/voice APIs",
      "Clean, maintainable codebase ready to hand off or scale iteratively",
    ],
    benefits: [
      "Ship a testable V1 fast to validate real user feedback",
      "Avoid fragile no-code ceilings with clean TypeScript architecture",
      "Built-in security boundaries and clear deployment on Vercel",
    ],
    typicalTimeline: "3–6 weeks",
    engagementModel: "Custom quote based on scope",
  },
  {
    id: "workflow-automation",
    number: "05",
    title: "Workflow Automation for Small Businesses",
    shortTitle: "Workflow Automation",
    tagline:
      "Connect forms, CRM records, follow-ups, and internal notifications so manual copy-paste work disappears.",
    problem:
      "Small teams waste hours copying leads between forms, spreadsheets, chat apps, and email—leading to slow follow-ups and missed inquiries.",
    audience:
      "Small businesses, agencies, and operations teams wanting cleaner digital handoffs without hiring extra admin staff.",
    deliverables: [
      "Audit of your current manual intake, spreadsheet, or follow-up bottlenecks",
      "Automated webhooks, API connectors, structured lead routing, and notification triggers",
      "Voice or form-to-structured-record pipelines inspired by Voice CRM architecture",
      "Simple documentation so your team stays in control of every workflow",
    ],
    benefits: [
      "Faster customer response times with fewer dropped inquiries",
      "Hours saved weekly on repetitive administrative data entry",
      "Cleaner, organized records across sales and support",
    ],
    typicalTimeline: "1–3 weeks",
    engagementModel: "Custom quote based on scope",
  },
  {
    id: "internal-ai-tools",
    number: "06",
    title: "AI-Powered Internal Business Tools",
    shortTitle: "AI Internal Business Tools",
    tagline:
      "Custom dashboards, document/voice intake helpers, and domain tools tailored to how your team actually works.",
    problem:
      "Generic AI chat windows don't fit structured team workflows—staff still need to clean, validate, and store outputs inside internal systems.",
    audience:
      "Growing teams and operators wanting purpose-built internal tools powered by AI without complex enterprise overhead.",
    deliverables: [
      "Focused internal web dashboards with role-scoped login",
      "Structured AI extraction, summarization, or voice-to-data tools with human review",
      "Exportable records and clean audit trails for team accountability",
      "Privacy-first API integration keeping sensitive credentials server-side",
    ],
    benefits: [
      "Consistent output formatting across every team member",
      "AI assistance embedded directly inside your workflow instead of separate tabs",
      "Full ownership of your custom tool and data store",
    ],
    typicalTimeline: "2–4 weeks",
    engagementModel: "Custom quote based on scope",
  },
];

export const AI_EXPERIMENTS: ExperimentItem[] = [
  {
    id: "barmo-ai-os",
    number: "EXP 01",
    title: "BARMO AI OS (Personal OS + Sarvam Voice)",
    status: "Experiment",
    category: "Voice OS UI · Conversational AI",
    summary:
      "An experimental browser-based Personal AI OS interface wired with a live Sarvam voice agent session and fallback widget.",
    whatItTests:
      "Testing custom voice-first OS chrome around real-time conversational speech sessions directly inside a web workspace.",
    stack: ["Vite", "JavaScript", "Sarvam Voice Agent SDK", "Custom Web UI"],
    image: "/assets/barmo-ai-os.svg",
    imageAlt:
      "BARMO AI OS experimental voice orb interface connected to Sarvam Voice",
    caveat:
      "Prototype built to test live voice-session UI ergonomics; requires configured Sarvam agent credentials.",
  },
  {
    id: "chemvision-ai",
    number: "EXP 02",
    title: "ChemVision AI",
    status: "Prototype",
    category: "EdTech AI · Chemistry Prompting & Voice",
    summary:
      "Organic chemistry reaction classifier and AI tutor prototype built for JEE/NEET students—turning reactions into structured product predictions, tutor explanations, and ChemDraw-style diagram prompts.",
    whatItTests:
      "Combining deterministic domain rules (JEE/NCERT reaction library) with optional NVIDIA NIM LLM, Riva gRPC speech, and visual diagram generation.",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Zustand", "NVIDIA NIM & Riva"],
    image: "/assets/chemvision.svg",
    imageAlt:
      "ChemVision AI prototype diagram showing organic chemistry molecular reaction prediction",
    caveat:
      "Educational AI prototype; core prompt generation and named reaction library work offline, while live prediction and voice require NVIDIA NIM API keys.",
  },
  {
    id: "proofai",
    number: "EXP 03",
    title: "ProofAI",
    status: "Hackathon Prototype",
    category: "AI Observability · Cryptographic Receipts",
    summary:
      "A cryptographically verifiable evidence layer that seals before/after AI configuration changes into offline-verifiable receipts with tamper detection.",
    whatItTests:
      "Demonstrating how AI configuration audits (prompts, models, policies) can be hashed and verified via the CooL SDK (`cool-nwc`) instead of relying on mutable plain logs.",
    stack: ["Node.js", "CooL SDK (cool-nwc)", "ML-DSA-65 + Ed25519", "3D Twin UI"],
    image: "/assets/proofai.svg",
    imageAlt:
      "ProofAI prototype showing before-state AI config sealed into a signed verification receipt",
    caveat:
      "Hackathon MVP prototype defaulting to local CooL simulator mode unless hardware attestation endpoints are attached.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Who is Bhaskar Reddy?",
    answer:
      "Bhaskar Reddy is an independent AI builder, Android and web application developer, and the founder of BARMO. He builds consumer apps, voice AI tools, interactive spatial prototypes, and custom business software.",
  },
  {
    question: "What is BARMO?",
    answer:
      "BARMO is Bhaskar Reddy's independent technology studio and product innovation lab. It serves both as the home for original apps and R&D prototypes and as a software studio offering websites, AI chatbots, mobile apps, SaaS MVPs, and workflow automation for businesses.",
  },
  {
    question: "Who founded BARMO?",
    answer:
      "BARMO was founded by Bhaskar Reddy as a dedicated studio identity to turn independent software experiments and AI ideas into real digital products and practical business solutions.",
  },
  {
    question: "What does Bhaskar Reddy build?",
    answer:
      "Bhaskar Reddy builds AI-powered tools, Android apps (Kotlin and Jetpack Compose), full-stack Next.js and TypeScript web applications, developer tools, and experimental AR/VR prototypes—including Flowba, ONLYUS, BARMO AR (COME RA), BARMO VR, Looplab, and Voice CRM.",
  },
  {
    question: "What services does BARMO offer?",
    answer:
      "BARMO offers business websites and landing pages, AI chatbots and customer-support automation, custom mobile applications, SaaS MVP development for startups, workflow automation for small businesses, and AI-powered internal business tools.",
  },
  {
    question: "What projects has Bhaskar Reddy developed?",
    answer:
      "His documented projects include Flowba (formerly WhisperFlow AI, V1 live on Android), ONLYUS (live couples web app), BARMO (technology studio brand), BARMO AR / COME RA (camera multiplayer shooter prototype + Android APK), BARMO VR (native Kotlin mixed-reality shell prototype), Looplab (live zero-dependency JS motion library), and Voice CRM (voice-to-CRM prototype).",
  },
  {
    question: "How can businesses work with BARMO?",
    answer:
      "Businesses and founders can explore services at bhaskar-reddy.in/services and submit a project brief on bhaskar-reddy.in/contact or via email at gnbhaskar636@gmail.com. Projects are scoped cleanly around your exact requirements with a custom quote.",
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "why-i-built-flowba-voice-first-on-android",
    title: "Why I Built Flowba Voice-First on Android",
    category: "Android & Voice AI",
    readTime: "3 min read",
    publishedLabel: "Product Note",
    excerpt:
      "Lessons from designing a floating hold-to-talk Android companion in Kotlin and Jetpack Compose that stays out of the way until you speak.",
    relatedProjectSlug: "flowba",
    sections: [
      {
        heading: "The friction in mobile typing",
        body: [
          "On a phone, switching back and forth between messaging apps, notes, and separate AI chat apps breaks focus. Most voice keyboards feel rigid, while standalone AI apps force you to leave whatever screen you are on.",
          "Flowba started as an experiment to test whether a small floating overlay could turn hold-to-talk speech into accurate cross-app text and quick AI answers without hijacking your workflow.",
        ],
      },
      {
        heading: "Why native Kotlin + Compose mattered",
        body: [
          "To live smoothly above Android apps, overlay permissions, microphone audio capture, and sensitive-context detection (like auto-hiding over password fields or lock screens) needed native Android APIs with Kotlin, Jetpack Compose, and Room local storage.",
          "Pairing the native client with a Next.js API layer and Groq Whisper transcription kept the phone responsive while letting the speech pipeline evolve independently.",
        ],
      },
      {
        heading: "What V1 taught me",
        body: [
          "Shipping V1 reinforced how much reliability matters over flashy AI promises. Clear permission guidance, graceful handling when a screen cannot accept inserted text, and keeping local history visible make a voice tool genuinely useful day to day.",
        ],
      },
    ],
  },
  {
    slug: "camera-multiplayer-in-the-browser-with-come-ra",
    title: "Building Real-World Camera Multiplayer with BARMO AR (COME RA)",
    category: "Computer Vision & WebXR",
    readTime: "4 min read",
    publishedLabel: "Engineering Note",
    excerpt:
      "How COME RA combines MediaPipe person detection, WebXR/camera preview honesty, spatial audio, and server-authoritative Supabase tag validation.",
    relatedProjectSlug: "barmo-ar",
    sections: [
      {
        heading: "Respecting browser capabilities honestly",
        body: [
          "While building COME RA (BARMO AR), one of the first engineering lessons was separating true WebXR `immersive-ar` 6DoF sessions on supported ARCore Android Chrome devices from standard `getUserMedia` camera preview fallback on browsers like iOS Safari.",
          "Labeling fallback clearly as Camera Preview mode—while still making aiming, gyro movement, and the 360° radar fun—creates an honest experience instead of pretending every browser has full cloud anchors.",
        ],
      },
      {
        heading: "Adding on-device MediaPipe person lock",
        body: [
          "Running `EfficientDet-Lite0` via MediaPipe Tasks Vision locally in the browser lets the reticle recognize real people in frame and lock targets dynamically without shipping video frames to a remote server.",
          "Combined with Spatial Web Audio, haptic recoil, and landscape APK packaging, small mobile optimizations made the HUD feel immediate.",
        ],
      },
      {
        heading: "Never trust client-only HP",
        body: [
          "Even in a fast camera prototype, multiplayer state breaks quickly if browsers self-report hits. Moving tag validation, 900ms energy cooldowns, distance cones, and HP/shield updates behind a server route backed by Supabase kept matches consistent.",
        ],
      },
    ],
  },
  {
    slug: "native-stereo-passthrough-lessons-from-barmo-vr",
    title: "Prototyping Mixed Reality on an Ordinary Phone with BARMO VR",
    category: "Mixed Reality & Kotlin",
    readTime: "3 min read",
    publishedLabel: "R&D Note",
    excerpt:
      "Inside the BARMO VR prototype: combining CameraX passthrough, MediaPipe hand-tracking pinch clicks, and OpenGL ES dual-eye lens correction.",
    relatedProjectSlug: "barmo-vr",
    sections: [
      {
        heading: "Why build a native Android shell",
        body: [
          "Most phone headset apps only play 360 videos. BARMO VR explored whether a single standard Android phone placed inside a Shinecon-style visor could render a floating multi-window workspace over live rear-camera passthrough.",
          "Built purely in native Kotlin with CameraX, OpenGL ES, and MediaPipe Hand Landmarker, the prototype renders left-eye and right-eye views with adjustable IPD and barrel lens correction.",
        ],
      },
      {
        heading: "Designing fallbacks alongside hand tracking",
        body: [
          "Hand-tracking pinch gestures work naturally when the hand stays clearly in view of the rear camera, while an open palm toggles the floating BARMO dock. Because phone sensors vary in real lighting, adding a 1.5-second gaze timer and touch fallback ensured navigation never stalled.",
        ],
      },
    ],
  },
  {
    slug: "practical-ai-automation-for-small-businesses",
    title: "Where Small Businesses Actually Win with Websites & AI Automation",
    category: "BARMO Studio · Business",
    readTime: "3 min read",
    publishedLabel: "Studio Guide",
    excerpt:
      "Skip the hype: why fast websites, grounded FAQ chatbots, and structured lead workflows deliver faster returns than complicated AI projects.",
    sections: [
      {
        heading: "Start with bottlenecks, not buzzwords",
        body: [
          "Small businesses rarely need a complex custom AI model from day one. Most immediate gains come from three grounded places: a fast mobile website that explains your offer clearly, an assistant that answers repetitive visitor questions cleanly, and automated lead routing so no inquiry sits unread.",
        ],
      },
      {
        heading: "Keep humans in the loop",
        body: [
          "Through BARMO, every chatbot, SaaS MVP, or internal tool is designed with explicit guardrails: structured outputs, verified business facts, and direct handoff to email or WhatsApp when a real conversation is needed.",
        ],
      },
    ],
  },
];
