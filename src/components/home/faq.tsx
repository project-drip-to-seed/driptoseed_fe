"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { useState, type CSSProperties } from "react";
import useEnter from "@/components/shared/use-enter";
import { faqs } from "@/lib/faqs";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const PlusIcon = ({ open }: { open: boolean }) => (
  <span
    className="flex items-center justify-center shrink-0 size-8 rounded-full bg-[#EED7FF] text-[#780AC1] transition-transform duration-300"
    style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
  >
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M7 0V14M0 7H14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

const FaqCard = ({
  question,
  answer,
  open,
  onToggle,
  index,
  animated,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
  index: number;
  animated: boolean;
}) => (
  <div
    style={{ "--d": `${index * 80}ms` } as CSSProperties}
    className={`w-full rounded-3xl border border-[#D59EFB] overflow-hidden transition-[background-color,border-color,box-shadow,translate] duration-300 ${
      open ? "bg-[#FAF3FF]" : "bg-white"
    } ${animated ? "faq-enter hover:-translate-x-2 hover:border-[#780AC1] hover:shadow-[0_10px_24px_rgba(120,10,193,0.16)] motion-reduce:transition-none motion-reduce:hover:translate-x-0" : ""}`}
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex items-center justify-between gap-4 w-full px-5 py-5 text-left"
    >
      <p className="font-[family-name:var(--font-inter)] font-medium capitalize text-[24px] leading-[1.2] text-black">
        {question}
      </p>
      <PlusIcon open={open} />
    </button>
    <div
      className="grid transition-[grid-template-rows] duration-300 ease-out"
      style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
    >
      <div className="overflow-hidden">
        <p className={`font-[family-name:var(--font-inter)] font-normal capitalize text-[16px] leading-[1.6] text-[#686868] px-5 pb-5 transition-[opacity,translate] duration-500 motion-reduce:transition-none ${open ? "opacity-100" : "translate-y-3 opacity-0"}`}>
          {answer}
        </p>
      </div>
    </div>
  </div>
);

// `dotted` is the home page look: dot grid behind, and its heading face.
const Faq = ({ dotted = true }: { dotted?: boolean }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useEnter<HTMLElement>(".faq-enter"); // only the home page marks anything with it

  return (
    <section
      ref={ref}
      className={`w-full py-12 px-5 sm:px-8 md:px-12 lg:py-20 lg:px-20 bg-white ${dotted ? "bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px]" : ""}`}
    >
      <div className="mx-auto flex flex-col gap-10 items-start w-full max-w-[1280px] lg:flex-row">
        <div className={`${dotted ? "faq-enter faq-title" : ""} lg:sticky lg:top-10 flex flex-col gap-1 items-start w-full flex-1 min-w-0 lg:max-w-[620px]`}>
          <h2 className={`${dotted ? `${jakarta.className} font-semibold` : "font-kugile"} capitalize text-[36px] sm:text-[30px] lg:text-[36px] leading-[1.2] lg:leading-[1.6] text-black`}>
            {`Frequently `}
            <span className="text-[#780AC1]">asked questions</span>
          </h2>
          <p className="font-[family-name:var(--font-inter)] font-normal capitalize text-[16px] leading-[1.6] text-[#686868]">
            Everything creators and editors ask before getting started. Can&apos;t find your answer? Reach out and we&apos;ll walk you
            through it.
          </p>
        </div>

        <div className="flex flex-col gap-3 items-start w-full flex-1 min-w-0 lg:max-w-[620px]">
          {faqs.map((faq, index) => (
            <FaqCard
              key={index}
              index={index}
              animated={dotted}
              question={faq.question}
              answer={faq.answer}
              open={openIndex === index}
              onToggle={() =>
                setOpenIndex((current) => (current === index ? null : index))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
