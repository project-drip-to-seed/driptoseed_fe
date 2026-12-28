"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import type { CSSProperties } from "react";
import TilePhoto from "@/components/home/tile-photo";
import { aboutPictures } from "@/components/home/tile-pictures";
import SectionHeading from "@/components/home/section-heading";
import useEnter from "@/components/shared/use-enter";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// The motion is CSS (globals.css, ".choose-*"): each card flips in from its own side, its words follow, and a light
// passes over it now and then.
const tile =
  "choose-item choose-shine relative overflow-hidden rounded-xl p-5 text-4xl font-bold leading-[1.25] sm:text-2xl transition-[translate,scale,box-shadow] duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_18px_28px_-10px_rgba(120,10,193,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 xl:text-[34px]";

// Where a card comes from, and when it starts and its light first passes.
const from = (x: number, y: number, delay: number) =>
  ({ "--x": `${x}px`, "--y": `${y}px`, "--d": `${delay}ms` }) as CSSProperties;

const ChooseEditors = () => {
  const ref = useEnter<HTMLElement>(".choose-item");

  return (
    <section
      ref={ref}
      className={`${jakarta.className} flex w-full flex-col items-center gap-10 overflow-hidden bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-5 py-14 text-black lg:p-20`}
    >
      <div className="choose-item choose-heading">
        <SectionHeading
          title="How we choose our editors"
          subtitle="The people editing your content matter. Here's how we make sure they're good."
        />
      </div>

      <div className="grid w-full max-w-[1120px] gap-5 lg:grid-cols-2 lg:gap-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-rows-[285px_1fr] lg:gap-10">
          <div
            style={from(-70, 40, 0)}
            className={`${tile} border border-[#780AC1] bg-[#F8EFFF] text-[#780AC1]`}
          >
            <p className="choose-text">Quality standards and guidelines</p>
          </div>
          <div
            style={from(0, 90, 160)}
            className={`${tile} bg-[#780AC1] text-white`}
          >
            <p className="choose-text">
              Editors are selected through portfolio review
            </p>
          </div>
          <div
            style={from(-90, 0, 320)}
            className={`${tile} border sm:col-span-2 border-[#780AC1] bg-[#F2E7F9] text-[#780AC1] sm:p-10`}
          >
            <p className="choose-text">
              Clips can be flagged if doesn&apos;t meet your standards
            </p>
          </div>
        </div>

        <div
          style={from(100, 30, 240)}
          className="choose-item flex h-[460px] flex-col gap-3 overflow-hidden rounded-xl bg-[#D59EFB] px-6 pt-6 sm:px-10 sm:pt-10 lg:h-[591px]"
        >
          <h3 className="choose-text text-4xl font-bold leading-[1.25] text-[#181818] sm:text-2xl xl:text-[34px]">
            Creators can report an issue or request a Redo
          </h3>
          <div
            aria-hidden="true"
            className="choose-window flex h-[525px] shrink-0 rounded-3xl border-[6px] border-[#EED7FF] bg-white"
          >
            <div className="choose-shine choose-screen relative flex-1 overflow-hidden rounded-2xl border-4 border-[#54078F] bg-[#EED7FF]">
              <TilePhoto image={aboutPictures.review} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseEditors;
