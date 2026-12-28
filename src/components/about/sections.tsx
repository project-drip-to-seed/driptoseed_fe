import TilePhoto from "@/components/home/tile-photo";
import { aboutPictures, tilePictures } from "@/components/home/tile-pictures";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import type { CSSProperties } from "react";
import { stats } from "@/components/home/hero";
import CountUp from "./count-up";
import EnterSection from "./enter-section";

// The About page sections, laid out as in the Figma frame.

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const dots =
  "bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px]";

const button =
  "flex h-14 items-center gap-2.5 rounded-xl px-6 text-base sm:text-lg font-bold whitespace-nowrap transition hover:-translate-y-0.5 motion-reduce:hover:translate-y-0";

const Arrow = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

// Start time, in ms, of one piece of the hero's entrance.
const after = (delay: number) => ({ "--d": `${delay}ms` }) as CSSProperties;

// Headline words that rise into place one after another.
const Words = ({ text, from }: { text: string; from: number }) =>
  text.split(" ").map((word, index) => (
    <span key={word}>
      <span className="about-word" style={after(from + index * 70)}>
        {word}
      </span>{" "}
    </span>
  ));

// `animated` is for the hero: the stats arrive one by one and count up.
const Stats = ({
  second,
  onPurple = false,
  animated = false,
}: {
  second: string;
  onPurple?: boolean;
  animated?: boolean;
}) => (
  <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
    <h2
      style={animated ? after(900) : undefined}
      className={`${animated ? "about-rise " : ""}text-[34px] font-bold capitalize leading-[1.25] sm:text-[28px] sm:leading-[1.4] lg:text-[32px] ${onPurple ? "text-[#F7ECFE]" : ""}`}
    >
      Built to Amplify
      <span
        className={`block ${onPurple ? "max-w-[280px]" : "text-[#780AC1]"}`}
      >
        {second}
      </span>
    </h2>
    <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:flex sm:gap-11">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          style={animated ? after(1000 + index * 120) : undefined}
          className={`${animated ? "about-rise " : ""}flex flex-col-reverse`}
        >
          <dt
            className={`text-base font-medium sm:text-lg sm:font-normal xl:text-2xl ${onPurple ? "text-[#EED7FF]" : ""}`}
          >
            {stat.label}
          </dt>
          <dd
            className={`text-[28px] font-bold leading-[1.25] sm:text-[40px] xl:text-[48px] ${onPurple ? "text-white" : "text-[#54078F]"}`}
          >
            <CountUp
              value={stat.value}
              delay={(animated ? 1000 : 200) + index * 120}
            />
          </dd>
        </div>
      ))}
    </dl>
  </div>
);

// A clip-shaped tile: it flies in from --x/--y, then floats, with a light passing over it now and then.
const heroTile =
  "about-tile flex-1 rounded-3xl bg-[#D59EFB]/60 transition-[scale,background-color] duration-300 hover:scale-[1.04] hover:bg-[#D59EFB]/90 motion-reduce:transition-none";

// A tile that holds a photo: the white edge, and the photo kept inside the rounded corners.
const photoTile = "relative overflow-hidden border-4 border-white";

export const AboutIntro = () => (
  <section
    className={`${jakarta.className} ${dots} w-full overflow-x-clip px-5 pb-16 pt-32 text-black lg:px-20 lg:pb-[100px] lg:pt-[228px]`}
  >
    <div className="mx-auto flex max-w-[1120px] flex-col gap-14 lg:gap-20">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-20">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-10 lg:gap-20">
          <div className="flex flex-col gap-4">
            <h1 className="text-[48px] font-semibold leading-[1.25] sm:text-[40px] xl:text-[48px]">
              <Words text="We help great content find the" from={100} />
              <span className="text-[#780AC1]">
                <Words text="audience it deserves" from={520} />
              </span>
            </h1>
            <p
              style={after(650)}
              className="about-rise text-lg leading-[1.25]"
            >
              Upload your video. Our editor network turns it into short clips
              and posts them across social platforms.
            </p>
          </div>
          <div style={after(800)} className="about-rise flex flex-wrap gap-3">
            <Link
              href="/apply/creator"
              className={`${button} bg-[#780AC1] text-white hover:bg-[#6408A3]`}
            >
              Apply as a Creator
              <Arrow />
            </Link>
            <Link
              href="/apply/editor"
              className={`${button} border border-black bg-white hover:bg-[#F6EEFC]`}
            >
              Become an Editor
              <Arrow />
            </Link>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="flex h-[360px] w-full gap-3 sm:h-[400px] lg:w-[400px] lg:shrink-0 xl:w-[512px]"
        >
          <div className="flex flex-1 flex-col gap-3">
            <div
              style={after(250)}
              className={`${heroTile} [--x:-40px] [--y:-60px] ${photoTile}`}
            >
              <TilePhoto image={tilePictures.earnings} />
            </div>
            <div
              style={{ ...after(450), flex: "0 0 36%" }}
              className={`${heroTile} [--x:-40px] [--y:60px] ${photoTile}`}
            >
              <TilePhoto image={tilePictures.editing} />
            </div>
          </div>
          <div
            style={after(350)}
            className={`${heroTile} [--x:80px] [--y:0px] ${photoTile}`}
          >
            <TilePhoto image={tilePictures.outdoors} />
          </div>
        </div>
      </div>
      <Stats second="Creator Growth" animated />
    </div>
  </section>
);

// The creator card carries its picture on top and the editor card underneath, so the two mirror each other.
const sides = [
  {
    title: "Become a Creator",
    action: "Apply as a Creator",
    href: "/apply/creator",
    imageFirst: true,
    text: "Plug your content into a system built to keep it working after upload day. We clip your long-form videos, place them across our partner network, and show you exactly how they perform.",
    look: "bg-[#780AC1] text-white hover:bg-[#6408A3]",
  },
  {
    title: "Become an Editor",
    action: "Become an Editor",
    href: "/apply/editor",
    imageFirst: false,
    text: "Join the team turning long-form footage into the clips creators need. Work remotely on real creator content and earn based on how your edits perform.",
    look: "border border-black bg-white text-black hover:bg-[#F6EEFC]",
  },
];

// The motion is CSS (globals.css, ".both-*"): the cards swing in from their own sides, their contents follow one by
// one, and a light passes over the picture boxes.
export const BothSides = () => (
  <EnterSection
    selector=".both-item"
    className={`${jakarta.className} w-full overflow-hidden rounded-[40px] bg-[#780AC1] px-5 py-14 lg:p-20`}
  >
    <div className="mx-auto flex max-w-[1120px] flex-col gap-10">
      <h2 className="both-item both-heading text-[32px] font-bold leading-[1.25] text-white xl:text-[48px]">
        A Platform that works for both sides
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
        {sides.map((side, index) => {
          const image = (
            <div
              aria-hidden="true"
              className={`both-part both-picture relative w-full overflow-hidden rounded-xl bg-[#EED7FF] ${side.imageFirst ? "h-[200px] shrink-0 sm:h-[160px] lg:h-[218px]" : "min-h-[200px] flex-1"}`}
              style={after(side.imageFirst ? 350 : 800)}
            >
              <TilePhoto
                image={
                  side.imageFirst ? aboutPictures.creator : aboutPictures.editor
                }
              />
            </div>
          );
          const step = side.imageFirst ? 150 : 0; // the picture comes first on one card and last on the other
          return (
            <div
              key={side.title}
              style={
                {
                  ...after(index * 180),
                  "--x": `${index ? 120 : -120}px`,
                  "--turn": `${index ? -22 : 22}deg`,
                } as CSSProperties
              }
              className="both-item both-card flex h-full flex-col rounded-3xl border-[6px] border-[#EED7FF] bg-white text-black transition-[translate,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_24px_40px_-12px_rgba(20,0,40,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="flex flex-1 flex-col items-start gap-4 rounded-[18px] border-4 border-[#54078F] px-5 py-8 lg:py-10">
                {side.imageFirst && image}
                <h3
                  style={after(350 + step)}
                  className="both-part text-[34px] font-bold leading-[1.25] text-[#57078C] sm:text-[28px] xl:text-[34px]"
                >
                  {side.title}
                </h3>
                <p
                  style={after(470 + step)}
                  className={`both-part text-lg leading-[1.4] xl:text-2xl`}
                >
                  {side.text}
                </p>
                <div style={after(590 + step)} className="both-part">
                  <Link href={side.href} className={`${button} ${side.look}`}>
                    {side.action}
                    <Arrow />
                  </Link>
                </div>
                {!side.imageFirst && image}
              </div>
            </div>
          );
        })}
      </div>
      <div className="both-item both-stats">
        <Stats second="Creators & Editors Growth" onPurple />
      </div>
    </div>
  </EnterSection>
);
