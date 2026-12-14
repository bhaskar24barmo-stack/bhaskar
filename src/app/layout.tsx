import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = getSiteUrl();
const SITE_TITLE = "Bhaskar | Young Tech Entrepreneur";
const SITE_DESCRIPTION =
  "Bhaskar is a 17-year-old student, independent builder, and young tech entrepreneur behind BARMO, building software and AI projects including Flowba (WhisperFlow AI), ONLYUS, and Looplab.";

export const viewport: Viewport = {
  themeColor: "#040507",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Bhaskar",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: "BARMO",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/assets/favicon.svg",
  },
  alternates: {
    canonical: "/",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Bhaskar",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/assets/og.jpg",
        width: 1200,
        height: 630,
        alt: "Bhaskar — Young Tech Entrepreneur and Independent Builder",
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
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        image: `${SITE_URL}/assets/og.jpg`,
        jobTitle: "Young Tech Entrepreneur",
        description: SITE_DESCRIPTION,
        email: `mailto:${PROFILE.email}`,
        brand: {
          "@type": "Brand",
          name: "BARMO",
          url: "https://barmo-mu.vercel.app/",
        },
        knowsAbout: [
          "Artificial Intelligence",
          "Android Development",
          "Kotlin",
          "Python",
          "Web Development",
          "Voice AI",
        ],
        sameAs: [
          PROFILE.instagram,
          PROFILE.github,
          "https://whisperflow-ai.vercel.app/",
          "https://onlyus-nu.vercel.app/",
          "https://barmo-mu.vercel.app/",
          "https://looplab-nu.vercel.app/",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#040507] text-[#F4F6FB] antialiased selection:bg-sky-400/25 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
