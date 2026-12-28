"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./section-heading";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const niches = [
  "Fitness",
  "Finance",
  "Tech",
  "Fashion",
  "Food",
  "Gaming",
  "Education",
  "Podcast",
  "Business",
  "Entertainment",
];

// Portrait artwork from the design, filling the card. A niche without one shows its drawn illustration.
const covers: Record<string, string> = {
  Finance: "/niche_images/finance-reel-new.webp",
};

// A long list you scroll through: the niche at the middle of the screen is picked out, the others fade away from it,
// and a tilted card that stays beside the list swaps to the picked niche's picture. Pointing at a name previews its
// picture; tapping one scrolls it to the middle.
const Niches = () => {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      let nearest = 0;
      let best = Infinity;
      [...ul.children].forEach((row, index) => {
        const box = row.getBoundingClientRect();
        const away = Math.abs(box.top + box.height / 2 - middle);
        // written straight to the element: it changes on every scroll step
        (row as HTMLElement).style.opacity = String(
          Math.max(0.45, 1 - away / (window.innerHeight * 0.8)),
        );
        if (away < best) {
          best = away;
          nearest = index;
        }
      });
      setActive(nearest);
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
      className={`${jakarta.className} flex w-full flex-col items-center gap-10 bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-5 py-14 lg:gap-[60px] lg:p-20`}
    >
      <SectionHeading
        title="Made for your niche"
        subtitle="Our editors specialize, so your clips sound like you"
      />

      <div className="relative w-full max-w-[1120px]">
        <ul
          ref={list}
          className="flex w-full flex-col items-center gap-6 max-sm:pr-[88px] sm:gap-10 lg:py-10"
        >
          {niches.map((niche, index) => (
            <li
              key={niche}
              className={`flex h-[43px] items-center ${index === active ? "max-sm:self-start" : ""}`}
            >
              <button
                type="button"
                aria-pressed={index === active}
                onPointerEnter={(event) =>
                  event.pointerType === "mouse" && setActive(index)
                }
                onClick={(event) =>
                  event.currentTarget.scrollIntoView({
                    block: "center",
                    behavior: "smooth",
                  })
                }
                className={`whitespace-nowrap font-semibold uppercase leading-[1.25] transition-colors duration-300 motion-reduce:transition-none ${
                  index === active
                    ? "text-[28px] text-[#780AC1] sm:text-[34px]"
                    : "text-[28px] text-[#A4A4A4] sm:text-[34px]"
                }`}
              >
                {niche}
              </button>
            </li>
          ))}
        </ul>

        {/* the card rides along at the middle of the screen while the names pass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 sm:left-[calc(50%+170px)] sm:right-auto"
        >
          <div
            className={`sticky top-[calc(50vh-64px)] h-[128px] w-[72px] overflow-hidden rounded-xl bg-[#EED7FF] shadow-[0_18px_36px_rgba(120,10,193,0.22)] transition-[rotate] duration-500 motion-reduce:transition-none sm:top-[calc(50vh-125px)] sm:h-[250px] sm:w-[140px] ${
              active % 2 ? "rotate-[9.73deg]" : "rotate-[4deg]"
            }`}
          >
            {niches.map((niche, index) => (
              <Image
                key={niche}
                src={
                  covers[niche] ?? `/niche_images/${niche.toLowerCase()}.svg`
                }
                alt=""
                width={420}
                height={747}
                unoptimized
                className={`absolute inset-0 size-full transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none ${
                  covers[niche] ? "object-cover" : "object-contain p-1.5 sm:p-3"
                } ${
                  index === active
                    ? "translate-y-0 scale-100 opacity-100"
                    : `scale-75 opacity-0 ${index < active ? "-translate-y-full" : "translate-y-full"}`
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <Link
        href="/apply/creator"
        className="rounded-xl bg-[#780AC1] px-6 py-4 text-base font-semibold leading-[1.45] text-white transition-opacity hover:opacity-90"
      >
        Find editors for your niche
      </Link>
    </section>
  );
};

export default Niches;
