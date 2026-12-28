"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import SectionHeading from "@/components/home/section-heading";
import useEnter from "@/components/shared/use-enter";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// The motion is CSS (globals.css, ".why-*"): the heading rises, the bars grow, the problem card swings in from the
// left and the window from the right.
// `image`: the picture the window shows while this point is the current one
type Point = { lead: string; text: string; image?: string };
type Props = {
  title?: string;
  subtitle?: string;
  lead?: string;
  text?: string;
  points?: Point[];
};

// Also used on the For Creators page ("What Drip does for you"), with its own words.
const WhyDrip = ({
  title = "Why we started Drip",
  subtitle = "Long videos take days to make but only reach the people who already follow you",
  lead = "The problem:",
  text = "creators spend days on long-form content, but it only reaches the people who already follow them.",
  points,
}: Props) => {
  const ref = useEnter<HTMLElement>(".why-inner");

  // With several `points`, the section is tall and its content stays pinned while you scroll: the card (and the bars
  // beside it) change from one point to the next as you go, and the last step shows all the points together.
  // On phones that last step shrinks the picture (or drops it on short screens), so everything still fits.
  const list = points && points.length > 1 ? points : null;
  const [active, setActive] = useState(0);
  const frame = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!list) return;
    const update = () => {
      const box = frame.current?.getBoundingClientRect();
      if (!box) return;
      const progress = Math.min(
        Math.max(-box.top / Math.max(box.height - window.innerHeight, 1), 0),
        0.999,
      );
      // one step for each point, then a last step that shows them all
      setActive(Math.floor(progress * (list.length + 1)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [list]);

  // on the last step (all points open) the last bar stays lit
  const shown = list ? Math.min(active, list.length - 1) : 0;
  const small = list !== null && active === list.length;

  return (
    <section
      ref={(node) => {
        ref.current = node;
        frame.current = node;
      }}
      style={list ? { height: `${(list.length + 1) * 85 + 15}vh` } : undefined}
      className={`${jakarta.className} relative w-full ${list ? "overflow-x-clip" : "overflow-hidden"} bg-[#E7D3FB]/40 text-black ${list ? "" : "px-5 py-14 lg:p-20"}`}
    >
      {/* two soft purple lights drifting behind */}
      <div aria-hidden="true" className="why-glow -left-40 top-10" />
      <div
        aria-hidden="true"
        className="why-glow -right-32 bottom-0 [animation-delay:-7s]"
      />

      <div
        className={`why-inner relative mx-auto flex max-w-[1120px] flex-col items-center gap-10 ${list ? "sticky top-0 h-svh justify-center px-5 pb-6 pt-28 max-lg:pt-6 max-sm:gap-5 lg:px-20" : ""}`}
      >
        <div className="why-heading">
          <SectionHeading title={title} subtitle={subtitle} />
        </div>
        <div className="flex w-full flex-col items-center gap-10 max-sm:gap-5 lg:flex-row lg:justify-between">
          <div className="flex min-h-[158px] w-full max-w-[473px] gap-3">
            <div
              aria-hidden="true"
              className="flex w-[9px] shrink-0 flex-col gap-3"
            >
              {list ? (
                // one bar for each point: the bar of the point being shown stretches and turns dark
                list.map((_, index) => (
                  <span
                    key={index}
                    style={
                      {
                        flexGrow: index === shown ? 1 : 0,
                        "--d": `${400 + index * 150}ms`,
                      } as CSSProperties
                    }
                    className={`why-bar ${index === shown ? "why-bar-main" : ""} min-h-5 rounded-full transition-[flex-grow,background-color] duration-700 ease-out motion-reduce:transition-none ${
                      index === shown ? "bg-[#780AC1]" : "bg-[#D59EFB]"
                    }`}
                  />
                ))
              ) : (
                <>
                  <span className="why-bar why-bar-main flex-1 rounded-full bg-[#780AC1] [--d:400ms]" />
                  <span className="why-bar h-5 rounded-full bg-[#D59EFB] [--d:550ms]" />
                  <span className="why-bar h-5 rounded-full bg-[#D59EFB] [--d:700ms]" />
                </>
              )}
            </div>
            {list ? (
              // each point is its own card: it opens when it is the one being shown, and all open on the last step
              <div className="flex flex-1 flex-col">
                {list.map((point, index) => {
                  const all = active === list.length;
                  const open = all || index === active;
                  return (
                    <div
                      key={point.lead}
                      aria-hidden={!open}
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out motion-reduce:transition-none ${
                        open
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`flex min-h-[110px] flex-col justify-center gap-1.5 rounded-2xl bg-white p-4 max-sm:py-3 transition-[margin,translate,box-shadow] duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_14px_24px_-8px_rgba(120,10,193,0.35)] motion-reduce:transition-none ${
                            all && index < list.length - 1 ? "mb-4 max-sm:mb-2" : ""
                          }`}
                        >
                          <h3 className="text-2xl max-sm:text-xl font-semibold leading-[1.4] text-[#780AC1]">
                            {point.lead}
                          </h3>
                          <p className="text-base max-sm:text-sm leading-[1.4]">
                            {point.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="why-card relative flex flex-1 rounded-2xl bg-white transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_24px_-8px_rgba(120,10,193,0.35)] motion-reduce:transition-none">
                <div className="flex flex-1 flex-col justify-center gap-1.5 p-4">
                  <h3 className="why-line text-2xl font-semibold leading-[1.4] text-[#780AC1] [--d:650ms]">
                    {lead}
                  </h3>
                  <p className="why-line text-base leading-[1.4] [--d:800ms]">
                    {text}
                  </p>
                </div>
              </div>
            )}
          </div>
          <div
            aria-hidden="true"
            className={`why-window w-full max-w-[522px] transition-[max-width,opacity] duration-700 ease-out motion-reduce:transition-none ${small ? "max-sm:max-w-[240px] [@media(max-width:639px)_and_(max-height:719px)]:opacity-0" : ""}`}
          >
            <div
              className={`why-float ${small ? "h-[124px] [@media(max-width:639px)_and_(max-height:719px)]:h-0" : "h-[220px]"} overflow-hidden transition-[height] duration-700 ease-out motion-reduce:transition-none rounded-[14px] border-[6px] border-[#54078F] bg-white sm:h-[290px]`}
            >
              <div className="why-screen relative size-full overflow-hidden rounded-lg border-4 border-[#D59EFB] bg-[#F7ECFE]">
                {/* one picture for each point, stacked: the current point's fades in over the others */}
                {(list?.some((point) => point.image)
                  ? list.map((point) => point.image)
                  : ["/media/about-low-reach.webp"]
                ).map(
                  (image, index) =>
                    image && (
                      <Image
                        key={image}
                        src={image}
                        alt=""
                        fill
                        sizes="584px"
                        className={`scale-110 object-cover transition-opacity duration-700 motion-reduce:transition-none ${index === shown ? "opacity-100" : "opacity-0"}`}
                      />
                    ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyDrip;
