import type { Metadata } from "next";
import StackCards from "@/components/shared/stack-cards";
import AfterApply from "@/components/creators/after-apply";
import JoinCta from "@/components/creators/join-cta";
import Growth from "@/components/creators/growth";
import CreatorsHero from "@/components/creators/hero";
import WorthSharing from "@/components/creators/worth-sharing";
import CtaBanner from "@/components/home/cta-banner";
import { tilePictures } from "@/components/home/tile-pictures";
import CreatorStrip from "@/components/home/creator-strip";
import Testimonials from "@/components/home/testimonials";
import Faq from "@/components/home/faq";
import Steps from "@/components/home/steps";
import Reveal from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "For Creators",
  description:
    "Upload once. Editors clip your long video, you approve it, and it goes live. Track every view in one Drip dashboard.",
  alternates: { canonical: "/for-creators" },
};

// Built so far: the hero, the creator strip, "Built for creators with something worth sharing" "What Drip does for you" "From upload to new audience in 4 steps" "Your growth, in one dashboard" "Real creators. Real reach" "Simple pricing. Real reach." and "What happens after you apply". The rest of the Figma page follows.
const ForCreatorsPage = () => (
  <main>
    <CreatorsHero />
    <CreatorStrip />
    <WorthSharing />
    <StackCards
      title="What Drip does for you"
      subtitle="Long videos take days to make but only reach the people who already follow you"
      image="/media/creators/more-reach.webp"
      cards={[
        {
          lead: "More reach:",
          text: "your best moments get in front of people who don't follow you",
        },
        {
          lead: "Time back:",
          image: "/media/creators/time-back.svg",
          text: "no cutting, captioning or posting",
        },
        {
          lead: "Full control:",
          image: "/media/creators/full-control.svg",
          text: "approve every clip",
        },
        {
          lead: "Clear results:",
          image: "/media/creators/clear-results.svg",
          text: "see which clips and platforms bring views",
        },
      ]}
    />
    <Steps />
    <Growth
      points={[
        {
          heading: "Home Page",
          text: "Total views, clips live, clips awaiting approval, recent activity",
          image: "/media/home/dashboard-overview.webp",
        },
        {
          heading: "Submit",
          text: "Upload or link a video, set brief, tone, dos and don'ts, preferred platforms",
          image: "/media/creators/dash-submit-v1.webp",
        },
        {
          heading: "Review & approve",
          text: "Clip previews with approve, request-changes and reject, plus comments",
          image: "/media/home/dash-review.webp",
        },
        {
          heading: "Track",
          text: "Views by clip, platform and day, with the editor attached to each clip",
          image: "/media/home/dash-track.webp",
        },
        {
          heading: "Insights",
          text: "Top moments, best platforms, best-performing hooks and niches",
          image: "/media/home/dash-insights.webp",
        },
      ]}
    />
    <Testimonials />
    <Reveal>
      <CtaBanner
        title="Want to be part of Drip?"
        text="Upload one video and let Drip do the rest"
        action="Apply as a Creator"
        href="/apply/creator"
        second={{ action: "Explore Dashboard", href: "/login" }}
        tiles={[tilePictures.cafe, tilePictures.atHome, tilePictures.outdoors]}
      />
    </Reveal>
    <AfterApply />
    <Faq />
    <Reveal>
      <JoinCta />
    </Reveal>
  </main>
);

export default ForCreatorsPage;
