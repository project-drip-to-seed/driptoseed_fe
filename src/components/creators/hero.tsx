import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const button =
  "flex h-14 items-center gap-2.5 rounded-xl px-6 text-base sm:text-lg font-bold whitespace-nowrap transition hover:-translate-y-0.5 motion-reduce:hover:translate-y-0";

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

// The fanned cards, left to right: the creator's niche, each one's tilt and how far it overlaps the card before it
// (in card widths).
const cards = [
  { niche: "Food", tilt: 4.91, overlap: 0 },
  { niche: "Travel", tilt: -6.54, overlap: -0.167 },
  { niche: "Finance", tilt: 3, overlap: -0.192 },
  { niche: "Fashion", tilt: 6.39, overlap: -0.194 },
  { niche: "Tech", tilt: -11.37, overlap: -0.087 },
];

// When a piece of the entrance starts, in ms (read by the .about-* and .cr-* rules in globals.css).
const after = (delay: number) => ({ "--d": `${delay}ms` }) as CSSProperties;

// Headline words that rise into place one after another.
const Words = ({ text, from }: { text: string; from: number }) =>
  text.split(" ").map((word, index) => (
    <span key={index}>
      <span className="about-word" style={after(from + index * 70)}>
        {word}
      </span>{" "}
    </span>
  ));

type HeroProps = { title?: string; highlight?: string; text?: string; action?: string; href?: string; stats?: { value: string; label: string }[] };

const CreatorsHero = ({
  title = "Turn every long video into a new audience",
  highlight,
  text = "Upload once. Editors clip it, you approve it, and it goes live. You track every view in one dashboard",
  action = "Apply as a Creator",
  href = "/apply/creator",
  stats,
}: HeroProps) => (
  <section
    className={`${jakarta.className} flex w-full flex-col items-center gap-10 overflow-hidden bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-5 pb-14 pt-32 text-center text-black lg:px-20 lg:pb-20 lg:pt-[208px]`}
  >
    <div className="flex max-w-[976px] flex-col gap-3 leading-[1.25]">
      <h1 className="leading-[1.25] text-[48px] font-semibold sm:text-[40px] xl:text-[48px]">
        <Words text={title} from={100} />
        {highlight && (
          <span className="block text-[#540C8C] max-sm:inline max-sm:text-[#780AC1]">
            <Words text={highlight} from={100 + title.split(" ").length * 70} />
          </span>
        )}
      </h1>
      <p style={after(650)} className="about-rise text-base sm:text-lg">
        {text}
      </p>
    </div>

    <div style={after(800)} className="about-rise flex flex-wrap justify-center gap-3">
      <Link href={href} className={`${button} bg-[#780AC1] text-white hover:bg-[#6408A3]`}>
        {action}
        <Arrow />
      </Link>
      <Link href="/login" className={`${button} border border-black bg-white hover:bg-[#F6EEFC]`}>
        Explore Dashboard
        <Arrow />
      </Link>
    </div>

    <div aria-hidden="true" className="flex w-full items-center justify-center py-5 [--card:min(250px,20vw)]">
      {cards.map((card, index) => (
        <div
          key={card.niche}
          className="cr-card group relative h-[calc(var(--card)*1.6)] w-[var(--card)] shrink-0 rotate-[var(--tilt)] overflow-hidden rounded-2xl bg-[#D59EFB]/60 transition-[rotate,scale] duration-500 hover:z-10 hover:rotate-0 hover:scale-[1.07] sm:rounded-3xl motion-reduce:transition-none"
          style={
            {
              // the middle card comes first, and the others slide out from under it
              ...after(300 + Math.abs(index - 2) * 140),
              "--from": `calc(var(--card) * ${(2 - index) * 0.83})`,
              "--tilt": `${card.tilt}deg`,
              marginLeft: `calc(var(--card) * ${card.overlap})`,
            } as CSSProperties
          }
        >
          <Image
            src={`/media/creators/portrait-${card.niche.toLowerCase()}.webp`}
            alt=""
            width={540}
            height={960}
            sizes="250px"
            priority
            className="absolute inset-x-0 top-1/2 h-[111%] w-full -translate-y-1/2 object-cover mix-blend-luminosity transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
          />
        </div>
      ))}
    </div>

    {stats && (
      <div className="flex w-full flex-col gap-8 text-left lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-[28px] font-bold leading-[1.4] lg:text-[32px]">
          Built To Amplify
          <span className="block text-[#780AC1]">Creator Growth</span>
        </h2>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:flex sm:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-lg lg:text-[22px]">{stat.label}</dt>
              <dd className="text-[40px] font-bold leading-[1.2] text-[#540C8C] lg:text-[48px]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    )}
  </section>
);

export default CreatorsHero;
