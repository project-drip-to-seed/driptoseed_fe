"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Appear from "@/components/shared/appear";
import useAutoScroll from "@/components/shared/use-auto-scroll";
import SectionHeading from "./section-heading";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// Client reviews from the Phyo website. They are about working with Pyromedia, so the heading and the cards say so;
// the quotes are the clients' own words, shortened only where marked with "…".
const cards = [
  {
    name: "Komal",
    role: "Works with Pyromedia",
    photo: "/media/testimonials/komal-v1.webp",
    quote: "The whole team is very reliable, honest and takes the time to answer any question and explains everything very clearly.",
  },
  {
    name: "Jaydeep Patel",
    role: "With Pyromedia for 3 years",
    photo: "/media/testimonials/jaydeep-v1.webp",
    quote: "One of the best decision i've made, honesty and transparency keep the bond strong and makes us work towards the best possible outcomes for any brand out there.",
  },
  {
    name: "Amruta Kadam",
    role: "Marketing Manager, Country Delight",
    photo: "/media/testimonials/country-delight-v1.webp",
    quote: "The team is super easy to work with and completely understood what we were looking for from a brand's perspective.",
  },
  {
    name: "Nikhil Kumar",
    role: "Exclusive creator with Pyromedia",
    photo: "/media/testimonials/nikhil-v1.webp",
    quote: "… not only deal with your business but also work as your team, supporting my overall growth and providing the help every creator needs …",
  },
];
const strip = [...cards, ...cards, ...cards, ...cards]; // an even number of times: the strip loops at its half

// `simple`: no entrance and no hand scrolling; the cards only drift sideways by themselves, and lift a little when
// pointed at. Used on the For Creators page.
const Testimonials = ({ simple = true, title = "Real creators. Real reach", subtitle = "What creators and brands say about working with Pyromedia" }: { simple?: boolean; title?: string; subtitle?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useAutoScroll(ref, 30, 0, true); // hovering or touching the strip holds it still

  // Cards arrive one after another, left to right, the first time the strip scrolls into view.
  useEffect(() => {
    const strip = ref.current;
    if (simple || !strip || strip.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen
    strip.dataset.anim = "pending";
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        // The strip has been drifting, so the order is taken from where each card is now.
        for (const card of strip.querySelectorAll<HTMLElement>(".voice-card")) {
          const place = Math.min(Math.max(card.getBoundingClientRect().left / window.innerWidth, 0), 1);
          card.style.setProperty("--d", `${Math.round(place * 500)}ms`);
        }
        strip.dataset.anim = "shown";
        watcher.disconnect();
      },
      { threshold: 0.4 },
    );
    watcher.observe(strip);
    return () => watcher.disconnect();
  }, [simple]);

  return (
    <section
      className={`${jakarta.className} flex w-full flex-col items-center gap-10 bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] py-14 lg:py-20`}
    >
      {simple ? (
        <div className="px-5">
          <SectionHeading title={title} subtitle={subtitle} />
        </div>
      ) : (
        <Appear className="px-5">
          <SectionHeading title={title} subtitle={subtitle} />
        </Appear>
      )}

      <div
        ref={ref}
        {...(simple ? {} : handlers)}
        className={`voice-strip relative -my-4 flex w-full py-4 ${
          simple ? "overflow-x-hidden" : "overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }`}
      >
        {strip.map((card, index) => (
          <article
            key={index}
            aria-hidden={index >= cards.length}
            className="voice-card group mr-5 flex w-[300px] shrink-0 flex-col gap-2 rounded-2xl border border-[#9B9B9B] bg-white p-6 text-black transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-2 hover:border-[#780AC1] hover:shadow-[0_10px_14px_-4px_rgba(120,10,193,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:mr-10 sm:w-[348px]"
          >
            <div className="flex items-center gap-4 sm:gap-6">
              <Image src={card.photo} alt="" width={252} height={252} sizes="84px" className={`size-16 shrink-0 rounded-xl bg-[#EAD6FB] object-cover sm:size-[84px] ${simple ? "" : "transition-all duration-500 group-hover:rotate-6 group-hover:rounded-full group-hover:bg-[#D59EFB] motion-reduce:transition-none"}`} />
              <div className="flex min-w-0 flex-col gap-1 leading-[1.45]">
                <p className="text-lg font-bold transition-colors duration-300 group-hover:text-[#780AC1]">{card.name}</p>
                <p className="text-sm font-medium text-[#4A4A4A]">{card.role}</p>
              </div>
            </div>
            <p className="pt-2 text-base font-medium leading-[1.45]">{card.quote}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
