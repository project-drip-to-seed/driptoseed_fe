"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import type { CSSProperties } from "react";
import Appear from "@/components/shared/appear";
import useEnter from "@/components/shared/use-enter";
import SectionHeading from "./section-heading";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const columns = ["Do it yourself", "Agency", "Drip (software)"];

const rows = [
  ["Your effort", "High", "Medium", "Low"],
  ["Cost", "Your time", "High retainers", "Performance-based"],
  ["Reach beyond your followers", "Limited", "Varies", "Built in"],
  ["Live tracking", "Manual", "Reports", "Live dashboard"],
  ["Time to start", "Slow", "Slow", "Upload today"],
];

const cell = "h-[60px] border-l border-t border-[#780AC1]/20 px-3 py-2 xl:whitespace-nowrap sm:px-5 first:border-l-0";
const drip = "compare-drip border-white bg-[#780AC1] text-white group-hover:bg-[#8E16DB]";
// the other columns light up with the hovered row
const plain = "group-hover:bg-[#D59EFB]/25";
const order = (row: number) => ({ "--row": row }) as CSSProperties;

const Comparison = () => {
  const ref = useEnter<HTMLElement>(".compare-table");

  return (
    <section ref={ref} className={`${jakarta.className} flex w-full flex-col items-center gap-10 bg-white px-5 py-14 lg:p-20`}>
      <Appear>
        <SectionHeading title="Why not do it yourself, or hire an agency?" subtitle="See the difference we make" />
      </Appear>

      {/* on phones the table keeps its full width and scrolls sideways */}
      <div className="compare-table w-full max-w-[1120px] overflow-x-auto rounded-3xl border border-[#D59EFB]">
        <table className="w-full min-w-[800px] table-fixed sm:min-w-[560px] border-separate border-spacing-0 bg-[#D59EFB]/[0.06] text-left font-[family-name:var(--font-inter)] text-black">
          <thead>
            <tr className="bg-[#D59EFB]/[0.15]" style={order(0)}>
              <td className="h-[60px]" />
              {columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={`h-[60px] border-l border-[#780AC1]/20 px-3 text-sm font-medium uppercase sm:px-5 sm:text-xl ${index === 2 ? drip : ""}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm capitalize sm:text-lg">
            {rows.map(([label, ...values], row) => (
              <tr key={label} style={order(row + 1)} className="group">
                <th scope="row" className={`${cell} ${plain} font-normal transition-colors`}>
                  {label}
                </th>
                {values.map((value, index) => (
                  <td key={index} className={`${cell} transition-colors ${index === 2 ? drip : plain}`}>
                    <span className="inline-block transition-[translate] duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">{value}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Comparison;
