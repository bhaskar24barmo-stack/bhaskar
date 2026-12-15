import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PROFILE, SITE_URL } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_TITLE = "Bhaskar Reddy | AI Builder & App Developer";
const SITE_DESCRIPTION =
  "Meet Bhaskar Reddy, an AI Builder and App Developer creating AI-powered tools, Android applications, web products, and creative technology experiments.";

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/favicon.svg",
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "9Ps0ICNjFHDmearxERBCq0dWF4CQ680PhmIKJ74UPNM",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: PROFILE.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/assets/og.jpg",
        width: 1200,
        height: 630,
        alt: "Bhaskar Reddy — AI Builder & App Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/assets/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        url: `${SITE_URL}/`,
        mainEntityOfPage: `${SITE_URL}/`,
        image: `${SITE_URL}/assets/hero.jpg`,
        jobTitle: PROFILE.role,
        description:
          "Bhaskar Reddy is an independent AI builder and app developer creating AI-powered tools, Android applications, web products, and creative technology experiments.",
        knowsAbout: [
          "Artificial Intelligence",
          "Voice AI",
          "Android Development",
          "Kotlin",
          "Jetpack Compose",
          "Next.js",
          "TypeScript",
          "JavaScript",
        ],
        sameAs: [
          PROFILE.linkedin,
          PROFILE.github,
          PROFILE.instagram,
          "https://whisperflow-ai.vercel.app/",
          "https://onlyus-nu.vercel.app/",
          "https://barmo-mu.vercel.app/",
          "https://looplab-nu.vercel.app/",
          "https://voice-crm-landing.vercel.app/",
        ],
      },
    ],
  };

  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-transparent text-zinc-50 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
