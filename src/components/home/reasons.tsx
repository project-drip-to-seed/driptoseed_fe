"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import SectionHeading from "./section-heading";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// Where a card flies in from and how long it waits, read by the .reason-card rules in globals.css.
const enter = (x: number, y: number, delay: number) => ({ "--x": `${x}px`, "--y": `${y}px`, "--d": `${delay}ms` }) as CSSProperties;

const lift = "transition-[translate,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_18px_36px_rgba(120,10,193,0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const tones = {
  solid: { card: "bg-[#780AC1] text-white", title: "", text: "" },
  pale: { card: "bg-[#F8EFFF]", title: "text-[#780AC1]", text: "text-[#383838]" },
};

const SmallCard = ({ title, text, tone, style }: { title: string; text: string; tone: keyof typeof tones; style: CSSProperties }) => (
  <div style={style} className={`reason-card ${lift} flex min-w-0 flex-col gap-3 overflow-hidden rounded-xl p-4 capitalize leading-[1.35] sm:p-5 lg:px-4 ${tones[tone].card}`}>
    <h3 className={`text-2xl font-bold sm:text-4xl ${tones[tone].title}`}>{title}</h3>
    <p className={`text-sm font-medium sm:text-base ${tones[tone].text}`}>{text}</p>
  </div>
);

// A card with an app window at the design's size, shown whole on small screens and cut off by the card's bottom edge on wide ones, as in the design. The design shows the same screenshot in both.
const FrameCard = ({
  title,
  text,
  card,
  heading,
  body,
  outer,
  inner,
  style,
}: {
  title: string;
  text: string;
  card: string;
  heading: string;
  body: string;
  outer: string;
  inner: string;
  style: CSSProperties;
}) => (
  <div style={style} className={`reason-card group ${lift} flex flex-col gap-3 overflow-hidden rounded-xl p-5 capitalize sm:px-[30px] lg:min-h-0 lg:flex-1 ${card}`}>
    <h3 className={`text-2xl font-bold leading-[1.4] sm:text-4xl ${heading}`}>{title}</h3>
    <p className={`text-sm font-medium leading-tight sm:text-base ${body}`}>{text}</p>
    <div aria-hidden="true" className={`reason-frame shrink-0 overflow-hidden rounded-3xl border-[6px] lg:rounded-[14px] bg-white ${outer}`}>
      <div className={`overflow-hidden rounded-2xl border-4 lg:rounded-[12px] ${inner}`}>
        <Image src="/media/home/dashboard-submit.webp" alt="" width={1894} height={942} sizes="461px" className="block h-auto w-full max-sm:aspect-[147/100] max-sm:object-cover max-sm:object-[89%_0]" />
      </div>
    </div>
  </div>
);

const Reasons = () => {
  const ref = useRef<HTMLElement>(null);

  // Hide each card that is still below the fold, and play its entrance when it scrolls into view. The server
  // renders everything visible, so nothing is lost if scripts fail.
  useEffect(() => {
    const cards = [...(ref.current?.querySelectorAll<HTMLElement>(".reason-card") ?? [])];
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.anim = "shown";
          watcher.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );
    for (const card of cards) {
      if (card.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      card.dataset.anim = "pending";
      watcher.observe(card);
    }
    return () => watcher.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`${jakarta.className} flex w-full flex-col items-center gap-10 bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-5 py-14 lg:p-20`}
    >
      <SectionHeading title="Built for creators who want reach, not extra work" subtitle="You create. We handle the rest" />

      <div className="grid w-full max-w-[1120px] gap-5 lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col gap-5 lg:h-[591px] lg:gap-10">
          <div className="grid grid-cols-2 gap-5 lg:h-[243px] lg:shrink-0 lg:gap-10">
            <SmallCard style={enter(-60, 40, 0)} tone="solid" title="Zero editing workload" text="Editors cut, caption and post for you" />
            <SmallCard style={enter(0, 60, 120)} tone="pale" title="Many platforms, one upload" text="Instagram, YouTube Shorts and more" />
          </div>
          <FrameCard
            style={enter(-60, 40, 240)}
            title="Content you control"
            text="Set your guidelines, tone and do-nots"
            card="bg-[#F2E7F9]"
            heading="text-[#780AC1]"
            body="text-[#383838]"
            outer="border-[#54078F]"
            inner="border-[#D59EFB]"
          />
        </div>

        <div className="flex flex-col gap-5 lg:h-[591px] lg:gap-10">
          <FrameCard
            style={enter(60, 40, 180)}
            title="Real-time tracking"
            text="Know what's working while it's happening"
            card="bg-[#D59EFB]"
            heading="text-[#181818]"
            body="text-[#181818]"
            outer="border-[#EED7FF]"
            inner="border-[#54078F]"
          />
          <div className="grid grid-cols-2 gap-5 lg:h-[216px] lg:shrink-0 lg:gap-10">
            <SmallCard style={enter(0, 60, 360)} tone="pale" title="Results-driven" text="Editors are paid by views, so they're motivated to make clips that perform" />
            <SmallCard style={enter(60, 40, 480)} tone="solid" title="Reach new audiences" text="Clips land in front of people who don't follow you yet." />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reasons;
