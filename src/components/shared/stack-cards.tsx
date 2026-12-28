"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/home/section-heading";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// `image`: the picture in the window while this card is in front (otherwise the section's own `image`)
export type StackCard = { lead?: string; text: string; image?: string };

const TOP = 120; // px, where the first card sticks
const STEP = 18; // px, how far each later card sits below the one before

// Cards that stack as you scroll, as on dzinrstudio.com: each card sticks near the top, the next one slides up over
// it, and the card underneath shrinks a little as it is covered. The layout is the design's: three bars and the cards
// on the left, a framed picture on the right.
const StackCards = ({
  title,
  subtitle,
  cards,
  image,
}: {
  image: string;
  title: string;
  subtitle?: string;
  cards: StackCard[];
}) => {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const items = [...el.children] as HTMLElement[];
    let frame = 0;
    const paint = () => {
      frame = 0;
      // the lit bar is that of the last card to have come up to its resting place
      setActive(
        items.reduce(
          (last, item, index) =>
            item.getBoundingClientRect().top <= TOP + index * STEP + 80
              ? index
              : last,
          0,
        ),
      );
      items.forEach((item, index) => {
        const next = items[index + 1];
        if (!next) return;
        const gap =
          next.getBoundingClientRect().top -
          item.getBoundingClientRect().top -
          STEP;
        const covered = Math.min(
          Math.max(1 - gap / (item.offsetHeight + 24), 0),
          1,
        );
        const inner = item.firstElementChild as HTMLElement;
        inner.style.transform = `scale(${1 - covered * 0.06})`;
        inner.style.filter = `brightness(${1 - covered * 0.04})`;
      });
    };
    const queue = () => {
      frame ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <section
      className={`${jakarta.className} flex w-full flex-col items-center gap-10 bg-[#E7D3FB]/40 px-5 py-14 text-black lg:p-20`}
    >
      {subtitle ? (
        <SectionHeading title={title} subtitle={subtitle} />
      ) : (
        <h2 className="text-center text-[28px] font-semibold capitalize leading-[1.4] sm:text-4xl">
          {title}
        </h2>
      )}
      <div className="flex w-full max-w-[1120px] flex-col justify-between gap-3 lg:flex-row lg:gap-10">
        <div className="flex w-full gap-3 lg:max-w-[558px]">
          <div
            aria-hidden="true"
            style={{ top: TOP }}
            className="sticky flex h-[158px] w-[9px] shrink-0 flex-col gap-3"
          >
            {cards.map((_, index) => (
              <span
                key={index}
                className={`min-h-5 rounded-full transition-[flex-grow,background-color] duration-500 motion-reduce:transition-none ${
                  index === active ? "grow bg-[#780AC1]" : "bg-[#D59EFB]"
                }`}
              />
            ))}
          </div>
          <div ref={list} className="flex flex-1 flex-col gap-[28vh] pb-[12vh]">
            {cards.map((card, index) => (
              <div
                key={card.text}
                style={{ top: TOP + index * STEP }}
                className="sticky"
              >
                <div className="flex min-h-[158px] origin-top flex-col justify-center gap-1.5 rounded-2xl border border-[#EEE] bg-white p-4 shadow-[0_10px_30px_rgba(120,10,193,0.08)]">
                  {card.lead && (
                    <h3 className="text-2xl font-semibold leading-[1.4] text-[#780AC1]">
                      {card.lead}
                    </h3>
                  )}
                  <p className="text-sm leading-[1.4]">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="w-full max-w-[522px] max-lg:sticky max-lg:bottom-4 max-lg:z-10 max-lg:self-center"
        >
          <div
            style={{ top: TOP }}
            className="aspect-[522/290] rounded-[14px] lg:sticky lg:aspect-auto lg:h-[290px] border-[6px] border-[#54078F] bg-white"
          >
            <div className="relative size-full overflow-hidden rounded-lg border-4 border-[#D59EFB] bg-[#F7ECFE]">
              {/* the pictures lie on each other: the one for the card in front fades in */}
              {[...new Set(cards.map((card) => card.image ?? image))].map(
                (picture) => (
                  <Image
                    unoptimized={picture.endsWith(".svg")}
                    key={picture}
                    src={picture}
                    alt=""
                    fill
                    sizes="608px"
                    className={`scale-[1.18] object-cover transition-opacity duration-700 motion-reduce:transition-none ${picture === (cards[active].image ?? image) ? "opacity-100" : "opacity-0"}`}
                  />
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StackCards;
