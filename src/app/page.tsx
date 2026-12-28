import Hero from "@/components/home/hero";
import CreatorStrip from "@/components/home/creator-strip";
import Followers from "@/components/home/followers";
import Steps from "@/components/home/steps";
import Dashboard from "@/components/home/dashboard";
import Reasons from "@/components/home/reasons";
import Niches from "@/components/home/niches";
import Testimonials from "@/components/home/testimonials";
import Comparison from "@/components/home/comparison";
import CtaBanner from "@/components/home/cta-banner";
import { tilePictures } from "@/components/home/tile-pictures";
import JoinCta from "@/components/creators/join-cta";
import Faq from "@/components/home/faq";
import AfterSplit from "@/components/shared/after-split";
import PageSchema from "@/components/shared/page-schema";
import Reveal from "@/components/shared/reveal";
import { metadataFor } from "@/lib/page-seo";

export const metadata = metadataFor("home");

export default function Home() {
  return (
    <main className="relative">
      <PageSchema page="home" />
      <Hero />
      <AfterSplit>
        <CreatorStrip />
        <Reveal>
          <Followers />
        </Reveal>
        <Reveal>
          <Steps />
        </Reveal>
        <Reveal>
          <Dashboard />
        </Reveal>
        <Reveal>
          <Reasons />
        </Reveal>
        <Reveal>
          <Niches />
        </Reveal>
        <Testimonials />
        <Reveal>
          <Comparison />
        </Reveal>
        <Reveal>
          <CtaBanner
            title="Your next 100K viewers haven't found you yet"
            text="Upload one video and let Drip do the rest"
            action="Sign up as a creator"
            href="/apply/creator"
            tiles={[
              tilePictures.cafe,
              tilePictures.atHome,
              tilePictures.outdoors,
            ]}
          />
        </Reveal>
        <Reveal>
          <Faq dotted />
        </Reveal>
        <Reveal>
          <JoinCta
            text="Start earning from the clips you make"
            action="Apply as an Editor"
            href="/apply/editor"
          />
        </Reveal>
      </AfterSplit>
    </main>
  );
}
