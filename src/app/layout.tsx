import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = getSiteUrl();
const SITE_TITLE = "Bhaskar | Young Tech Entrepreneur";
const SITE_DESCRIPTION =
  "17-year-old builder behind BARMO, creating Flowba (WhisperFlow AI), ONLYUS, and Looplab.";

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
        alt: "Bhaskar — Young Tech Entrepreneur",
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
        brand: {
          "@type": "Brand",
          name: "BARMO",
          url: "https://barmo-mu.vercel.app/",
        },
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
