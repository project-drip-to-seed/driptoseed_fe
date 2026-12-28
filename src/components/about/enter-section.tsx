"use client";

import type { ReactNode } from "react";
import useEnter from "@/components/shared/use-enter";

// A section whose items (those matching `selector`) play their CSS entrance when they scroll into view.
const EnterSection = ({ selector, className, children }: { selector: string; className: string; children: ReactNode }) => {
  const ref = useEnter<HTMLElement>(selector);
  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
};

export default EnterSection;
