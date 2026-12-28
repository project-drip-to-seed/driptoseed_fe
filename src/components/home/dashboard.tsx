"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// `image` (a file under /public) shows in the window while that card is in front.
const features: { title: string; description: string; image?: string }[] = [
  {
    title: "Submit",
    description: "Upload Videos And Set Your Brief In Seconds",
    image: "/media/home/dash-submit.webp",
  },
  {
    title: "Review",
    description: "See Clips As They're Made And Give Feedback",
    image: "/media/home/dash-review.webp",
  },
  {
    title: "Track",
    description: "Watch Views Come In Live, By Clip And By Platform",
    image: "/media/home/dash-track.webp",
  },
  {
    title: "Insights",
    description: "Learn Which Moments And Niches Bring The Most New Viewers",
    image: "/media/home/dash-insights.webp",
  },
];

// When the screen is big enough the section stays put (see .dash-pin in globals.css) while scrolling steps through
// the cards. This query must match the one there.
const PINNED =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

// The four cards sit in a stack: the front one is sharp, the rest peek out below, blurred. The window beside them
// shows the front card's screen. Scrolling turns the cards on large screens; elsewhere they take turns by
// themselves, and hovering or tapping one holds it.
const Dashboard = () => {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [pinned, setPinned] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLElement>(null);

  useEffect(() => {
    const query = window.matchMedia(PINNED);
    const update = () => setPinned(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // where the page is inside the pinned stretch: how far it has travelled, and how far it can
  // Null once the section has left the page: a last scroll event can arrive before the listeners are removed.
  const measure = () => {
    if (!track.current || !pin.current) return null;
    const outer = track.current.getBoundingClientRect();
    const stickAt = parseFloat(getComputedStyle(pin.current).top);
    return {
      travelled: stickAt - outer.top,
      range: outer.height - pin.current.offsetHeight,
    };
  };

  useEffect(() => {
    if (!pinned) return;
    const follow = () => {
      const at = measure();
      if (!at) return;
      setActive(
        Math.min(
          features.length - 1,
          Math.max(0, Math.floor((at.travelled / at.range) * features.length)),
        ),
      );
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, [pinned]);

  useEffect(() => {
    if (
      pinned ||
      held ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % features.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, [pinned, held]);

  return (
    <div ref={track} className="dash-track">
      <section
        ref={pin}
        className={`dash-pin ${jakarta.className} w-full overflow-hidden rounded-[40px] bg-[#780AC1] px-5 py-14 text-white xl:px-20`}
      >
        <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-10 lg:min-h-[472px] lg:flex-row lg:justify-between">
          <div className="w-full max-w-[555px] lg:shrink">
            <h2 className="text-[34px] font-semibold leading-[1.28] max-lg:text-center sm:text-4xl sm:leading-[46px]">
              Your Growth, In One Dashboard
            </h2>
            <p className="mt-3.5 text-base leading-6 max-lg:text-center sm:text-lg xl:whitespace-nowrap">
              Everything From Upload To Results, With No Spreadsheets Or DMs
            </p>

            <ul
              className="relative mt-10 h-[262px] lg:h-[242px]"
              onMouseLeave={() => setHeld(false)}
            >
              {features.map((feature, index) => {
                const place =
                  (index - active + features.length) % features.length; // 0 = front
                const choose = () => {
                  if (pinned) {
                    // the scroll position owns the choice, so go to this card's part of the stretch
                    const at = measure();
                    if (at)
                      window.scrollBy({
                        top:
                          ((index + 0.5) / features.length) * at.range -
                          at.travelled,
                        behavior: "smooth",
                      });
                    return;
                  }
                  setActive(index);
                  setHeld(true);
                };
                return (
                  <li
                    key={feature.title}
                    className="absolute inset-x-0 top-0 transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
                    style={{
                      zIndex: features.length - place,
                      transform: `translateY(${place * 54}px) rotate(${place === 0 ? 0 : place % 2 ? 0.5 : -0.4}deg)`,
                      filter: place === 0 ? "none" : "blur(2.5px)",
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={pinned ? undefined : choose}
                      onClick={choose}
                      onFocus={pinned ? undefined : choose}
                      onBlur={() => setHeld(false)}
                      className={`flex h-[100px] w-full flex-col justify-center rounded-lg border border-[#780AC1] bg-[#FAF9FC] px-4 text-left lg:h-20`}
                    >
                      <span className="text-xl font-semibold leading-7 text-[#780AC1]">
                        {feature.title}
                      </span>
                      <span className="text-sm leading-5 text-[#383838] sm:text-base sm:leading-6">
                        {feature.description}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* On phones the window is taller and the screenshot zooms in past its side menu, so it can be read.
              The window from the design. Each card has its own, which slides in over the last as it comes to the front. */}
          <div
            aria-hidden="true"
            className="relative aspect-[3/2] w-full sm:aspect-[522/270] max-w-[522px] overflow-hidden rounded-[14px] border-[6px] border-[#EED7FF] bg-white lg:w-[46.6%]"
          >
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`dash-screen absolute inset-0 overflow-hidden rounded-2xl border-4 border-[#54078F] bg-white transition-[translate] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
                  index <= active ? "translate-y-0" : "translate-y-[105%]"
                }`}
              >
                {feature.image && (
                  <Image
                    src={feature.image}
                    alt=""
                    fill
                    sizes="522px"
                    className="object-cover max-sm:object-[89%_0]"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
