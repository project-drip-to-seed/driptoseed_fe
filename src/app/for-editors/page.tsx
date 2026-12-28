import type { Metadata } from "next";
import Earnings from "@/components/creators/earnings";
import Growth from "@/components/creators/growth";
import CreatorsHero from "@/components/creators/hero";
import JoinCta from "@/components/creators/join-cta";
import Needs from "@/components/creators/needs";
import ScrollList from "@/components/shared/scroll-list";
import CtaBanner from "@/components/home/cta-banner";
import CreatorStrip from "@/components/home/creator-strip";
import Faq from "@/components/home/faq";
import { stats } from "@/components/home/hero";
import { tilePictures } from "@/components/home/tile-pictures";
import Steps, { stepIcons } from "@/components/home/steps";
import Testimonials from "@/components/home/testimonials";
import Reveal from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "For Editors",
  description:
    "Pick up creators' long videos, cut short clips, post them on your pages, and get paid for the views they earn.",
  alternates: { canonical: "/for-editors" },
};

// the design shows the same dashboard screenshot in every step
const preview = "/media/home/dashboard-submit.webp";

const steps = [
  {
    title: "Apply:",
    icon: stepIcons.upload,
    description: "Share your portfolio or a sample clip",
    width: "xl:w-[172px]",
    image: preview,
  },
  {
    title: "Get approved:",
    icon: stepIcons.pencil,
    description: "Quick review, then access to the editor dashboard",
    width: "xl:w-[172px]",
    image: preview,
  },
  {
    title: "Pick a video:",
    icon: stepIcons.sparkles,
    description: "Browse available creator videos by niche",
    width: "xl:w-[172px]",
    image: preview,
  },
  {
    title: "Cut and submit clips:",
    icon: stepIcons.check,
    description: "The creator reviews and approves each clip",
    width: "xl:w-[172px]",
    image: preview,
  },
  {
    title: "Post and earn:",
    icon: stepIcons.check,
    description: "Post approved clips on your pages and track earnings",
    width: "xl:w-[172px]",
    image: preview,
  },
];

const ForEditorsPage = () => (
  <main>
    <CreatorsHero
      title="Turn your editing skills into"
      highlight="steady earnings"
      text="Pick up creators' long videos, cut short clips, post them on your pages, and get paid for the views they earn"
      action="Apply as an Editor"
      href="/apply/editor"
      stats={stats}
    />
    <CreatorStrip />
    <ScrollList
      title="Made for people who love short-form"
      items={[
        "Freelance video editors",
        "Clip page and meme page owners",
        "Social media managers",
        "Students building a portfolio",
      ]}
    />
    <Earnings />
    <Steps
      title="From sign-up to payout in 5 steps"
      subtitle="How it works"
      steps={steps}
    />
    <Growth
      title="Your workspace, in one dashboard"
      subtitle="Everything you need to find work, submit clips and get paid"
      points={[
        {
          heading: "Home Page",
          text: "Earnings this month, active clips, pending approvals, recent activity",
          image: "/media/editors/dash-home-v1.webp",
        },
        {
          heading: "Available videos",
          text: "A feed of creator videos by niche, with brief, guidelines and clip requirements",
          image: "/media/home/dash-submit.webp",
        },
        {
          heading: "My clips",
          text: "Clips in progress, submitted, approved, rejected, with creator feedback",
          image: "/media/home/dash-review.webp",
        },
        {
          heading: "Post and track",
          text: "Approved clips, where to post, live view counts per clip and platform",
          image: "/media/home/dash-insights.webp",
        },
      ]}
    />
    <Testimonials title="Trusted by creators and brands" />
    <Reveal>
      <CtaBanner
        title="Want to be part of Drip?"
        text="Upload one video and let Drip do the rest"
        action="Apply as an Editor"
        href="/apply/editor"
        second={{ action: "Explore Dashboard", href: "/login" }}
        tiles={[
          tilePictures.earnings,
          tilePictures.editing,
          tilePictures.postProduction,
        ]}
      />
    </Reveal>
    <Needs />
    <Reveal>
      <JoinCta
        text="Start earning from the clips you make"
        action="Apply as an Editor"
        href="/apply/editor"
      />
    </Reveal>
    <Faq />
  </main>
);

export default ForEditorsPage;
