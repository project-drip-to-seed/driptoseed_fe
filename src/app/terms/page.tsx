import TermsHero from "@/components/terms/hero";
import TermsContent from "@/components/terms/content";
import PageSchema from "@/components/shared/page-schema";
import Reveal from "@/components/shared/reveal";
import { metadataFor } from "@/lib/page-seo";

export const metadata = metadataFor("terms");

const TermsPage = () => {
  return (
    <main className="relative">
      <PageSchema page="terms" />
      <TermsHero />
      <Reveal>
      <TermsContent />
      </Reveal>
    </main>
  );
};

export default TermsPage;
