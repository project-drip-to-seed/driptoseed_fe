"use client";

import { useEffect, useRef } from "react";

/**
 * Marks each element matching `selector` under the returned ref with data-anim="pending" while it is below the fold,
 * and "shown" when it scrolls into view; the motion itself is CSS. The server renders everything visible, so
 * nothing is lost if scripts fail, and what is already on screen at load is left alone.
 */
export default function useEnter<T extends HTMLElement>(selector: string) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.anim = "shown";
          watcher.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );
    for (const element of ref.current?.querySelectorAll<HTMLElement>(selector) ?? []) {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      element.dataset.anim = "pending";
      watcher.observe(element);
    }
    return () => watcher.disconnect();
  }, [selector]);

  return ref;
}
