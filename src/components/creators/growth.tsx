"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import SectionHeading from "@/components/home/section-heading";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import useEnter from "@/components/shared/use-enter";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// "Your growth, in one dashboard" on the For Creators page: a line with its bars on the left, a framed window on the
// right. Everything eases in once, gently, as the section comes into view (".gr-*" in globals.css; only movement and
// fading, which the browser draws smoothly).
// With `points` (For Creators) the section is tall and stays pinned while you scroll: the words, the bars and the
// picture change from one point to the next. Without them, `text` is one large line.
type Point = { heading: string; text: string; image?: string };
type GrowthProps = {
  title?: string;
  subtitle?: string;
  text?: string;
  points?: Point[];
  image?: string; // the picture in the window when there are no `points`
};

const Growth = ({
  title = "Your growth, in one dashboard",
  subtitle = "Everything from upload to results, with no spreadsheets or DMs.",
  text = "creators can report an issue or request a Redo",
  points,
  image,
}: GrowthProps) => {
  const words = text.split(" ");
  const ref = useEnter<HTMLElement>(".gr-root");

  const frame = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!points) return;
    const update = () => {
      const box = frame.current?.getBoundingClientRect();
      if (!box) return;
      const progress = Math.min(
        Math.max(-box.top / Math.max(box.height - window.innerHeight, 1), 0),
        0.999,
      );
      setActive(Math.floor(progress * points.length));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [points]);
  // a point without its own picture shows the first one
  const picture = points ? (points[active].image ?? points[0].image) : image;
  const pictures = points
    ? [...new Set(points.flatMap((point) => point.image ?? []))]
    : image
      ? [image]
      : [];

  return (
    <section
      ref={(node) => {
        ref.current = node;
        frame.current = node;
      }}
      style={points ? { height: `${points.length * 70 + 30}vh` } : undefined}
      className={`${jakarta.className} w-full ${points ? "overflow-x-clip" : "overflow-hidden px-5 py-14 lg:p-20"} bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] text-black`}
    >
      <div
        className={`gr-root mx-auto flex max-w-[1120px] flex-col items-center gap-10 ${points ? "sticky top-0 h-screen justify-center px-5 pb-6 pt-28 max-sm:gap-6 max-sm:pt-16 lg:px-20" : ""}`}
      >
        <div className="gr-head">
          <SectionHeading title={title} subtitle={subtitle} />
        </div>
        <div className="flex w-full flex-col items-stretch gap-6 sm:gap-10 lg:flex-row lg:items-center">
          <div className="flex flex-1 gap-4">
            {points ? (
              <div
                aria-hidden="true"
                className="flex h-[180px] w-[9px] shrink-0 flex-col gap-1 self-center"
              >
                {points.map((point, index) => (
                  <span
                    key={point.heading}
                    className={`min-h-4 rounded-full transition-[flex-grow,background-color] duration-500 motion-reduce:transition-none ${index === active ? "grow bg-[#780AC1]" : "bg-[#D59EFB]"}`}
                  />
                ))}
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="flex w-[9px] shrink-0 flex-col justify-center gap-1"
              >
                <span className="gr-bar h-[66px] rounded-full bg-[#780AC1] [--d:400ms]" />
                <span className="gr-bar h-5 rounded-full bg-[#D59EFB] [--d:550ms]" />
                <span className="gr-bar h-5 rounded-full bg-[#D59EFB] [--d:700ms]" />
              </div>
            )}
            {points ? (
              // the points share one cell, so the block keeps the height of the longest while they cross-fade
              <div className="grid flex-1 items-center text-[#181818]">
                {points.map((point, index) => (
                  <div
                    key={point.heading}
                    aria-hidden={index !== active}
                    className={`flex flex-col gap-2 transition-[opacity,translate] duration-500 [grid-area:1/1] motion-reduce:transition-none ${index === active ? "opacity-100" : "translate-y-4 opacity-0"}`}
                  >
                    <h3 className="text-[28px] font-semibold leading-[1.25]">
                      {point.heading}
                    </h3>
                    <p className="text-xl leading-[1.4] sm:text-2xl">
                      {point.text}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="flex-1 text-2xl font-bold capitalize leading-[1.4] text-[#181818] sm:text-4xl">
                {words.map((word, index) => (
                  <span key={index}>
                    <span
                      className="gr-word"
                      style={
                        { "--d": `${600 + index * 90}ms` } as CSSProperties
                      }
                    >
                      {word}
                    </span>{" "}
                  </span>
                ))}
              </p>
            )}
          </div>
          <div aria-hidden="true" className="gr-window flex-1">
            <div className="rounded-xl bg-[#D59EFB] p-3 sm:p-10">
              <div className="gr-frame flex w-full items-center justify-center rounded-3xl border-[6px] border-[#EED7FF] bg-white">
                <div className="gr-inner relative aspect-[1100/547] w-full [@media(max-width:639px)_and_(min-height:660px)]:aspect-[147/100] overflow-hidden rounded-2xl border-4 border-[#54078F]">
                  {pictures.map((source) => (
                    <Image
                      key={source}
                      src={source}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 480px, 130vw"
                      className={`object-cover [@media(max-width:639px)_and_(min-height:660px)]:object-[89%_0] transition-opacity duration-500 motion-reduce:transition-none ${source === picture ? "opacity-100" : "opacity-0"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Growth;
