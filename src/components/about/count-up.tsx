"use client";

import { useEffect, useRef } from "react";

// Counts a stat such as "40+" or "100M +" up from zero the first time it is on screen. The server renders the final
// value, so it is still right without scripts, and it is left alone for people who ask for reduced motion.
const CountUp = ({ value, delay = 0 }: { value: string; delay?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parts = value.match(/^(\d+)(.*)$/);
    if (!el || !parts || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, digits, suffix] = parts;
    const target = Number(digits);
    let frame = 0;
    let timer = 0;

    el.textContent = `0${suffix}`;
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      timer = window.setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / 1600, 1);
          el.textContent = `${Math.round(target * (1 - (1 - progress) ** 3))}${suffix}`;
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      }, delay);
    });
    watcher.observe(el);

    return () => {
      watcher.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
};

export default CountUp;
