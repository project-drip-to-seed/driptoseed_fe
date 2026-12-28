"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import type { CSSProperties } from "react";
import TilePhoto from "./tile-photo";
import { type TileImage } from "./tile-pictures";
import useEnter from "@/components/shared/use-enter";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// One clip-shaped tile: it flies in from its own side (x, y: where it starts), then bobs gently. --d staggers both.
const Tile = ({
  delay,
  x,
  y,
  image,
}: {
  delay: number;
  x: number;
  y: number;
  image?: TileImage;
}) => (
  <div
    style={
      {
        "--d": `${delay}ms`,
        "--x": `${x}px`,
        "--y": `${y}px`,
        ...(image?.height ? { flex: `0 0 ${image.height}px` } : {}),
      } as CSSProperties
    }
    className={`cta-tile relative flex-1 overflow-hidden rounded-3xl bg-[#D59EFB]/60 transition-[scale,background-color] duration-300 hover:scale-105 hover:bg-[#D59EFB]/90 motion-reduce:transition-none ${
      image ? `border-4 ${image.border ?? "border-white"}` : ""
    }`}
  >
    {image && <TilePhoto image={image} />}
  </div>
);

const Arrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
  </svg>
);

// The purple sign-up block. The tiles on the right are space for artwork or clips.
// `tiles` are the pictures for the three tiles: top left, bottom left, then the tall one on the right.
type Props = {
  title: string;
  text: string;
  action: string;
  href: string;
  second?: { action: string; href: string };
  tiles?: [TileImage?, TileImage?, TileImage?];
};

const CtaBanner = ({
  title,
  text,
  action,
  href,
  second,
  tiles = [],
}: Props) => {
  const ref = useEnter<HTMLElement>(".cta-inner");

  return (
    <section
      ref={ref}
      className={`${jakarta.className} relative flex w-full items-center gap-10 overflow-hidden rounded-[40px] bg-[#780AC1] px-5 py-14 text-white lg:p-20`}
    >
      {/* two soft lights that drift behind the words and tiles */}
      <div aria-hidden="true" className="cta-glow -left-32 -top-40" />
      <div
        aria-hidden="true"
        className="cta-glow -bottom-40 right-10 [animation-delay:-6s]"
      />

      <div className="cta-inner relative mx-auto flex w-full max-w-[1120px] flex-col items-stretch gap-10 md:flex-row md:items-center">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-10">
          <div className="flex flex-col gap-3 capitalize leading-[1.4]">
            <h2 className="cta-rise text-4xl font-semibold">
              {title}
            </h2>
            <p className="cta-rise text-base [--d:150ms] sm:text-lg">{text}</p>
          </div>
          <div className="cta-rise flex flex-wrap gap-3 [--d:300ms]">
            {[{ action, href }, ...(second ? [second] : [])].map(
              (link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${index === 0 ? "cta-button " : ""}flex items-center rounded-xl border border-black bg-white px-6 py-4 text-lg leading-[1.4] transition-[scale,gap] duration-200 gap-2 hover:gap-3 hover:scale-105 active:scale-95 motion-reduce:transition-none ${second ? "font-bold" : "font-medium"} ${second && index === 0 ? "text-[#780AC1]" : "text-black"}`}
                >
                  {link.action}
                  <Arrow />
                </Link>
              ),
            )}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="flex h-[380px] w-full shrink-0 gap-3 sm:h-[300px] md:h-[400px] md:w-[320px] md:gap-[18px] xl:w-[512px]"
        >
          <div className="flex flex-1 flex-col gap-3 md:gap-[18px]">
            <Tile delay={150} x={0} y={-220} image={tiles[0]} />
            <Tile delay={350} x={0} y={220} image={tiles[1]} />
          </div>
          <div className="flex flex-1 flex-col">
            <Tile delay={250} x={260} y={0} image={tiles[2]} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
