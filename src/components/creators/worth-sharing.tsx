"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// The design lists "Streamers" twice; it is shown once here.
const defaultTypes = ["Podcasters", "YouTubers", "Coaches and educators", "Streamers", "Interview and talk-show hosts", "Journalists"];

// Same behaviour as the niche list on the home page: scroll, and the pill at the middle of the screen is picked out
// (bold purple, full strength) while the others fade away from it. Pointing at one previews it; tapping scrolls it
// to the middle. The title stays in view meanwhile: beside the pills on wide screens, above them on phones, where they
// slip away under it.
const WorthSharing = ({ title = "Built for every creators with something worth sharing", types = defaultTypes }: { title?: string; types?: string[] }) => {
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
        (row as HTMLElement).style.opacity = String(Math.max(0.25, 1 - away / (window.innerHeight * 0.5)));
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
      className={`${jakarta.className} w-full bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-5 py-14 text-black lg:p-20`}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 lg:flex-row lg:items-start lg:gap-10">
        <h2 className="w-full text-[34px] font-semibold capitalize leading-[1.3] sm:text-4xl [@media(max-width:1023px)_and_(min-height:520px)]:sticky [@media(max-width:1023px)_and_(min-height:520px)]:top-0 [@media(max-width:1023px)_and_(min-height:520px)]:z-10 [@media(max-width:1023px)_and_(min-height:520px)]:bg-[linear-gradient(white_calc(100%-24px),transparent)] [@media(max-width:1023px)_and_(min-height:520px)]:pb-8 [@media(max-width:1023px)_and_(min-height:520px)]:pt-5 lg:sticky lg:top-[calc(50vh-50px)] lg:w-[492px] lg:shrink-0">
          {title}
        </h2>

        <ul ref={list} className="flex w-full min-w-0 flex-col items-center gap-6 sm:gap-8 lg:flex-1 lg:gap-10 lg:py-10">
          {types.map((type, index) => (
            <li key={type} className="flex max-w-full transition-opacity duration-200 ease-out motion-reduce:transition-none">
              <button
                type="button"
                aria-pressed={index === active}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                onClick={(event) => event.currentTarget.scrollIntoView({ block: "center", behavior: "smooth" })}
                className="max-w-full rounded-[14px] bg-[#D59EFB] px-3 py-3 transition-transform duration-300 hover:scale-[1.03] motion-reduce:transition-none lg:py-4"
              >
                <span
                  // the bold width is reserved by an invisible copy, so picking a pill never changes its size
                  data-text={type}
                  className={`block truncate rounded-xl bg-white px-5 py-4 text-lg leading-[1.4] transition-colors duration-300 before:invisible before:block before:h-0 before:overflow-hidden before:font-bold before:content-[attr(data-text)] sm:px-10 sm:py-5 sm:text-2xl motion-reduce:transition-none ${
                    index === active ? "font-bold text-[#780AC1]" : "font-medium text-black"
                  }`}
                >
                  {type}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WorthSharing;
