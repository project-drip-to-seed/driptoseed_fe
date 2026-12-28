"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// "Made for people who love short-form", as in the design: the title on the left; on the right a row of bars beside a
// column of white cards. The section is tall and stays pinned while you scroll: one card at a time is at full
// strength (the others sit at 20%) and its bar turns purple. Phones do the same with the title above the cards. Screens too short to
// hold it all (a phone on its side) get a plain list.
const ScrollList = ({ title, items }: { title: string; items: string[] }) => {
  const frame = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = frame.current;
    if (!root) return;
    let queued = 0;
    const paint = () => {
      queued = 0;
      const box = root.getBoundingClientRect();
      const progress = Math.min(
        Math.max(-box.top / Math.max(box.height - window.innerHeight, 1), 0),
        0.999,
      );
      setActive(Math.floor(progress * items.length));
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
  }, [items.length]);

  return (
    <section
      ref={frame}
      style={{ ["--n" as string]: items.length }}
      className={`${jakarta.className} w-full bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] text-black [@media(min-height:520px)]:h-[calc(var(--n)*55vh+45vh)]`}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col justify-center gap-8 px-5 py-14 sm:gap-10 [@media(min-height:520px)]:sticky [@media(min-height:520px)]:top-0 [@media(min-height:520px)]:h-svh [@media(min-height:520px)]:overflow-hidden [@media(min-height:520px)]:py-6 lg:flex-row lg:items-center lg:justify-start lg:px-0 [@media(min-height:520px)]:lg:h-screen [@media(min-height:520px)]:lg:py-20">
        <h2 className="w-full text-[34px] font-semibold capitalize leading-[1.3] sm:text-4xl lg:w-[492px] lg:shrink-0">
          {title}
        </h2>
        <div className="flex min-w-0 gap-3 lg:flex-1">
          <div
            aria-hidden="true"
            className="hidden w-[9px] shrink-0 flex-col gap-3 [@media(min-height:520px)]:flex"
          >
            {items.map((item, index) => (
              <span
                key={item}
                className={`flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${index === active ? "bg-[#780AC1]" : "bg-[#D59EFB]"}`}
              />
            ))}
          </div>
          <ul className="flex min-w-0 flex-1 flex-col gap-3">
            {items.map((item, index) => (
              <li
                key={item}
                className={`rounded-2xl bg-white px-5 py-3 text-xl font-semibold leading-[1.4] text-[#780AC1] transition-opacity duration-300 sm:px-6 sm:text-2xl border border-[#EEE] motion-reduce:transition-none ${
                  index === active ? "" : "[@media(min-height:520px)]:opacity-20"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ScrollList;
