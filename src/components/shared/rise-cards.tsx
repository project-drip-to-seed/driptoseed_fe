"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useRef } from "react";
import SectionHeading from "@/components/home/section-heading";
import type { StackCard } from "./stack-cards";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const TILTS = [1.17, 1.91, -1.84]; // degrees, from the design
const STAGGER = 0.12; // as on dzinrstudio.com: each card starts a little after the one before
const ease = (t: number) => t * t * (3 - 2 * t);

// The scroll motion of the "We provide" cards on dzinrstudio.com: the section is tall and its content stays pinned;
// as you scroll, the cards rise from below the screen into one row, one after another (each tied to the scroll, not
// timed). They then stay put for the rest of the scroll. On phones the cards are a plain list.
const RiseCards = ({
  title,
  subtitle,
  cards,
}: {
  title: string;
  subtitle?: string;
  cards: StackCard[];
}) => {
  const frame = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = frame.current;
    const items = row.current
      ? ([...row.current.children] as HTMLElement[])
      : [];
    if (!root || !items.length) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let queued = 0;
    const paint = () => {
      queued = 0;
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      if (!desktop || reduced) {
        items.forEach((item) => (item.style.transform = ""));
        return;
      }
      const box = root.getBoundingClientRect();
      const progress = Math.min(
        Math.max(-box.top / Math.max(box.height - window.innerHeight, 1), 0),
        1,
      );
      const total = 1 + STAGGER * (items.length - 1);
      const time = Math.min(progress / 0.75, 1) * total; // the last quarter of the scroll holds still
      items.forEach((item, index) => {
        const done = ease(Math.min(Math.max(time - index * STAGGER, 0), 1));
        const from = window.innerHeight * 0.5 + item.offsetHeight; // fully below the screen
        item.style.transform = `translateY(${(1 - done) * from}px)`;
      });
    };
    const queue = () => {
      queued ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <section
      ref={frame}
      className={`${jakarta.className} w-full bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] text-black lg:h-[300vh]`}
    >
      <div className="flex flex-col items-center gap-10 px-5 py-14 lg:sticky lg:top-0 lg:h-screen lg:justify-center lg:overflow-hidden lg:p-20">
        {subtitle ? (
          <SectionHeading title={title} subtitle={subtitle} />
        ) : (
          <h2 className="text-center text-[28px] font-semibold capitalize leading-[1.4] sm:text-4xl">
            {title}
          </h2>
        )}
        <div
          ref={row}
          className="grid w-full max-w-[1120px] gap-4 sm:grid-cols-2 lg:flex lg:gap-6"
        >
          {cards.map((card, index) => (
            <div key={card.text} className="flex-1">
              {/* the card is tilted a little, as in the design; the wrapper above is what rises */}
              <div
                style={{ rotate: `${TILTS[index % TILTS.length]}deg` }}
                className="flex h-full min-h-[175px] flex-col gap-3.5 rounded-2xl border border-[#9B9B9B] bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#780AC1] hover:shadow-[0_10px_30px_rgba(120,10,193,0.12)] motion-reduce:transition-none"
              >
                {card.lead && (
                  <p className="whitespace-nowrap text-[26px] font-bold leading-[1.25] text-[#780AC1] sm:text-[28px] xl:text-[32px]">
                    {card.lead}
                  </p>
                )}
                <p className="text-xl leading-[1.4] lg:text-2xl">{card.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RiseCards;
