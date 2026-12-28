"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import type { CSSProperties } from "react";
import Appear from "@/components/shared/appear";
import useEnter from "@/components/shared/use-enter";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// Prices and plan features are as written in the design.
const plans = [
  {
    badge: "Starter",
    title: "1 month free",
    note: "then ₹999/month",
    action: "Try for free",
    premium: false,
    features: [
      "Over 50+ editors available",
      "Collaborate with your team in real time",
      "Keep every project organized in one place",
      "Share feedback with comments and annotations",
    ],
  },
  {
    badge: "Premium",
    title: "Professional creator",
    note: "Everything in starter, plus",
    action: "Start Premium",
    premium: true,
    features: [
      "Over 200+ editors available",
      "Work together with live updates",
      "Keep projects, files, and tasks organized",
      "Add comments and annotations to share feedback",
    ],
  },
];

const Pricing = () => {
  const ref = useEnter<HTMLElement>(".plan-card");

  return (
    <section ref={ref} className={`${jakarta.className} flex w-full flex-col items-center gap-10 bg-white px-5 py-14 lg:p-20`}>
      <Appear className="flex flex-col items-center gap-3 text-center text-black">
        <h2 className="text-[28px] font-semibold leading-[1.4] sm:text-4xl">Simple Pricing. Real Reach.</h2>
        <p className="text-lg font-medium leading-tight">Pick the plan that fits how often you create</p>
      </Appear>

      <div className="grid w-full max-w-[1120px] gap-8 lg:grid-cols-2 lg:gap-[60px]">
        {plans.map((plan, column) => (
          <div
            key={plan.badge}
            style={{ "--x": column ? "70px" : "-70px", "--d": `${column * 150}ms` } as CSSProperties}
            className={`plan-card relative flex flex-col gap-[18px] overflow-hidden rounded-[18px] border-[0.65px] border-black p-6 transition-[translate,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(120,10,193,0.28)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-10 ${plan.premium ? "plan-premium bg-[#780AC1] text-white" : "bg-white text-black"}`}
          >
            <p
              className={`plan-badge mx-auto -rotate-[1.55deg] rounded px-3 py-1 text-lg font-bold uppercase leading-[1.4] ${plan.premium ? "bg-white text-[#780AC1]" : "bg-[#780AC1] text-white"}`}
            >
              {plan.badge}
            </p>
            <div className="text-center">
              <h3 className="text-[26px] font-extrabold uppercase leading-tight tracking-[-0.03em] sm:text-[34px]">{plan.title}</h3>
              <p className="text-sm leading-[1.4]">{plan.note}</p>
            </div>
            <Link
              href="/apply/creator"
              className={`rounded-lg border p-3 text-center text-base font-bold leading-[1.4] transition-[scale,opacity] duration-200 hover:scale-[1.03] hover:opacity-90 active:scale-[0.98] motion-reduce:transition-none ${plan.premium ? "border-black bg-white text-black" : "border-[#780AC1] bg-[#780AC1] text-white"}`}
            >
              {plan.action}
            </Link>
            <ul className="flex flex-col gap-[18px]">
              {plan.features.map((feature, row) => (
                <li key={feature} style={{ "--row": row } as CSSProperties} className="plan-feature flex items-center gap-[7px] text-sm font-medium leading-tight">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                    <path className="plan-check" pathLength={1} d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
