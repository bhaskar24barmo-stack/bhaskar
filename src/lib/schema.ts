import { PROFILE, SITE_URL } from "@/data/portfolio";
import { FAQS, SERVICES } from "@/data/business";

export function getGlobalGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        alternateName: [
          "Bhaskar",
          "Bhaskara Reddy",
          "Bhasker Reddy",
          "Baskar Reddy",
          "Bhaskar Reddi",
        ],
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        image: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#portrait`,
          url: `${SITE_URL}/assets/hero.jpg`,
          contentUrl: `${SITE_URL}/assets/hero.jpg`,
          width: 900,
          height: 1080,
          caption: "Bhaskar Reddy, AI Builder, App Developer & Founder of BARMO",
        },
        jobTitle: "AI Builder & App Developer · Founder, BARMO",
        worksFor: {
          "@id": `${SITE_URL}/#organization`,
        },
        knowsAbout: [
          "Artificial Intelligence",
          "Android Application Development",
          "Voice AI",
          "SaaS Product Development",
          "Business Automation",
          "Web Development",
          "WebXR & Computer Vision",
        ],
        description: PROFILE.shortDescription,
        sameAs: [
          PROFILE.github,
          PROFILE.linkedin,
          PROFILE.instagram,
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "BARMO",
        alternateName: ["BARMO Studio", "BARMO Technology", "BARMO AI Studio"],
        url: `${SITE_URL}/barmo`,
        logo: `${SITE_URL}/assets/og.jpg`,
        founder: {
          "@id": `${SITE_URL}/#person`,
        },
        description:
          "Independent technology and AI product innovation studio founded by Bhaskar Reddy, building apps, SaaS products, custom software, and AI automation.",
        sameAs: [
          "https://barmo-mu.vercel.app/",
          PROFILE.github,
          PROFILE.instagram,
          PROFILE.linkedin,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: PROFILE.name,
        url: SITE_URL,
        description: PROFILE.shortDescription,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
    ],
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BARMO Software & AI Services",
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.tagline,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: "Worldwide",
      },
    })),
  };
}
