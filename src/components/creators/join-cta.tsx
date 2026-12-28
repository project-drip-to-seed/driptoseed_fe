"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import useEnter from "@/components/shared/use-enter";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// sixteen cards round the ring: the five creator portraits over and over, shifted so neighbours differ
const niches = ["food", "travel", "finance", "fashion", "tech"];
const cards = Array.from({ length: 16 }, (_, index) => niches[(index * 2) % niches.length]);
const STEP = 360 / cards.length;
const RADIUS = 600; // px, how far the ring is from the middle
const PHONE_RADIUS = 520; // on phones: three cards show in full at a time, as close together as on wide screens
const SPEED = 7; // degrees a second

const Arrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
  </svg>
);

// "Want to be part of Drip?" with the curved, slowly turning ring of portrait cards from impactfloww.framer.website:
// the cards stand round the inside of a big circle, so the ones at the sides lean in towards you. Each frame the
// ring turns a little and every card is placed (and faded near the edges) straight on its element.
type Props = {
  title?: string;
  text?: string;
  action?: string;
  href?: string;
  second?: { action: string; href: string }; // the outlined button; "Explore Dashboard" unless given
};

const JoinCta = ({ title = "Want to be part of Drip?", text = "Upload one video and let Drip do the rest", action = "Apply as a Creator", href = "/apply/creator", second }: Props) => {
  const ref = useEnter<HTMLElement>(".cta-inner");
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const items = [...el.children] as HTMLElement[];
    const phone = window.matchMedia("(max-width: 639px)");
    const place = (turn: number) => {
      const radius = phone.matches ? PHONE_RADIUS : RADIUS;
      items.forEach((item, index) => {
        const angle = ((((index * STEP + turn + 180) % 360) + 360) % 360) - 180;
        item.style.transform = `rotateY(${angle}deg) translateZ(${-radius}px)`;
        item.style.opacity = String(Math.max(0, Math.min(1, (88 - Math.abs(angle)) / 22)));
      });
    };
    place(20);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = 0;
    let turn = 20;
    let visible = true;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(now - (last || now), 64);
      last = now;
      if (!visible) return;
      turn += (dt / 1000) * SPEED;
      place(turn);
    };
    frame = requestAnimationFrame(tick);
    const watcher = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    watcher.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
    };
  }, []);

  return (
    <section
      ref={ref}
      className={`${jakarta.className} relative w-full overflow-hidden rounded-[40px] bg-[#780AC1] px-5 py-14 text-white lg:p-20`}
    >
      <div aria-hidden="true" className="cta-glow -left-32 -top-40" />
      <div aria-hidden="true" className="cta-glow -bottom-40 right-10 [animation-delay:-6s]" />

      <div className="cta-inner relative mx-auto flex max-w-[1120px] flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-3 text-center capitalize leading-[1.4]">
          <h2 className={`cta-rise font-semibold sm:text-4xl ${second ? "text-[29px]" : "text-[28px]"}`}>{title}</h2>
          <p className="cta-rise text-base [--d:150ms] sm:text-lg">{text}</p>
        </div>

        <div className={`cta-rise flex flex-wrap justify-center gap-3 [--d:300ms] ${second ? "max-sm:flex-col max-sm:[&>a]:w-[238px] max-sm:[&>a]:justify-center" : ""}`}>
          <Link
            href={href}
            className="cta-button flex items-center rounded-xl border border-black bg-white gap-2 px-6 py-4 text-base font-bold leading-[1.4] sm:text-lg text-[#780AC1] transition-[scale,gap] duration-200 hover:scale-105 hover:gap-3 active:scale-95 motion-reduce:transition-none"
          >
            {action}
            <Arrow />
          </Link>
          <Link
            href={second?.href ?? "/login"}
            className={`${second ? "border-white text-white" : "border-black bg-white text-black"} flex items-center rounded-xl border gap-2 px-6 py-4 text-base font-bold leading-[1.4] sm:text-lg transition-[scale,gap] duration-200 hover:scale-105 hover:gap-3 active:scale-95 motion-reduce:transition-none`}
          >
            {second?.action ?? "Explore Dashboard"}
            <Arrow />
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="jc-stage relative -mx-5 h-[250px] w-[calc(100%+40px)] overflow-hidden [perspective:870px] sm:h-[340px] sm:[perspective:1000px] lg:-mx-20 lg:w-[calc(100%+160px)]"
        >
          <div ref={ring} className="absolute inset-0 [transform-style:preserve-3d]">
            {cards.map((niche, index) => (
              <div
                key={index}
                className="absolute left-1/2 top-1/2 -ml-[96px] -mt-[160px] h-[320px] w-[192px] overflow-hidden rounded-2xl bg-[#D59EFB]/65 sm:-ml-[110px] sm:-mt-[165px] sm:h-[330px] sm:w-[220px]"
                style={{ opacity: 0 }}
              >
                <Image src={`/media/creators/portrait-${niche}.webp`} alt="" width={540} height={960} sizes="220px" className="size-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinCta;
