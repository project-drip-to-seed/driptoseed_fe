import ContactHero from "@/components/contact/hero";
import GetInTouch from "@/components/contact/get-in-touch";
import JoinCta from "@/components/creators/join-cta";
import PageSchema from "@/components/shared/page-schema";
import { metadataFor } from "@/lib/page-seo";

export const metadata = metadataFor("contact");

export default function ContactPage() {
  return (
    <main>
      <PageSchema page="contact" />
      <ContactHero />
      <GetInTouch />
      <div className="hidden sm:block">
        <JoinCta
          title="Drip helping creators reach larger audience"
          text="Have you started your journey yet?"
          action="Apply as a creator"
          href="/apply/creator"
          second={{ action: "Apply as an editor", href: "/apply/editor" }}
        />
      </div>
    </main>
  );
}
