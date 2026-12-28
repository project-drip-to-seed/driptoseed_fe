import ChooseEditors from "@/components/about/choose-editors";
import { AboutIntro, BothSides } from "@/components/about/sections";
import CtaBanner from "@/components/home/cta-banner";
import { tilePictures } from "@/components/home/tile-pictures";
import Faq from "@/components/home/faq";
import Testimonials from "@/components/home/testimonials";
import PageSchema from "@/components/shared/page-schema";
import StackCards from "@/components/shared/stack-cards";
import { metadataFor } from "@/lib/page-seo";

export const metadata = metadataFor("about");

const AboutPage = () => {
  return (
    <main className="relative">
      <PageSchema page="about" />
      <AboutIntro />
      <StackCards
        title="Why we started Drip"
        subtitle="Long videos take days to make but only reach the people who already follow you"
        image="/media/about-low-reach.webp"
        cards={[
          {
            lead: "The problem:",
            image: "/media/about-low-reach.webp",
            text: "creators spend days on long-form content, but it only reaches the people who already follow them.",
          },
          {
            lead: "What you noticed:",
            image: "/media/about-clipping-time.webp",
            text: "clipping works, but creators either do it themselves or hand it to a stranger with no visibility.",
          },
          {
            lead: "The idea:",
            image: "/media/about-creator-control.webp",
            text: "a platform where creators keep control and editors are rewarded for real results.",
          },
        ]}
      />
      <BothSides />
      <ChooseEditors />
      <Testimonials />
      <CtaBanner
        title="Want to be part of Drip?"
        text="Upload one video and let Drip do the rest"
        action="Apply as a Creator"
        href="/apply/creator"
        second={{ action: "Become an Editor", href: "/apply/editor" }}
        tiles={[
          tilePictures.earnings,
          tilePictures.editing,
          tilePictures.outdoors,
        ]}
      />
      <Faq dotted />
    </main>
  );
};

export default AboutPage;
