import { ReelHome } from "@/components/ReelHome";
import { getFaqJsonLd } from "@/lib/schema";

export default function HomePage() {
  const faqJsonLd = getFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ReelHome />
    </>
  );
}
