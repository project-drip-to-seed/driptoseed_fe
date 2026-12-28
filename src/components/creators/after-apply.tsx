"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import type { CSSProperties } from "react";
import useEnter from "@/components/shared/use-enter";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// The words are the design's.
const steps = [
  {
    title: "Apply:",
    text: "Tell us about your channel and niche",
    tilt: "lg:rotate-1",
  },
  {
    title: "Get your dashboard:",
    text: "access after quick review",
    tilt: "lg:rotate-2",
  },
  {
    title: "Upload your first video:",
    text: "and see clips in 2 days",
    tilt: "lg:-rotate-[1.5deg]",
  },
];

// "What happens after you apply": three cards that rise one after another (".ap-*" in globals.css).
const AfterApply = () => {
  const ref = useEnter<HTMLElement>(".why-inner");

  return (
    <section
      ref={ref}
      className={`${jakarta.className} w-full bg-white px-5 py-14 text-black lg:p-20`}
    >
      <div className="why-inner mx-auto flex max-w-[1120px] flex-col items-center gap-10">
        <div className="why-heading">
          <h2 className="text-center text-[28px] font-semibold capitalize leading-[1.4] sm:text-4xl">
            What happens after you apply
          </h2>
        </div>
        <div className="grid w-full gap-4 lg:grid-cols-3 lg:gap-6">
          {steps.map((step, index) => (
            <div
              key={step.title}
              style={{ "--d": `${300 + index * 180}ms` } as CSSProperties}
              className={`ap-card ${step.tilt} flex flex-col gap-3.5 rounded-2xl border border-[#9B9B9B] bg-white p-6 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#780AC1] hover:shadow-[0_14px_24px_-8px_rgba(120,10,193,0.35)] motion-reduce:transition-none`}
            >
              <p
                className="ap-title text-[28px] font-bold leading-[1.25] text-[#780AC1] lg:text-[34px]"
              >
                {step.title}
              </p>
              <p className="text-xl leading-[1.4] lg:text-2xl">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AfterApply;
