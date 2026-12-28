"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Scrolls a horizontal strip by itself in a loop, while still allowing swipe and manual scrolling.
 * The strip's content must be rendered twice. Spread the returned handlers on the scrolling element.
 */
export default function useAutoScroll(ref: RefObject<HTMLElement | null>, speed = 40, start = 0, enabled = true) {
  const paused = useRef(false);

  useEffect(() => {
    const strip = ref.current;
    if (!enabled || !strip || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let position = start;
    strip.scrollLeft = start;
    let previous = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const half = strip.scrollWidth / 2;
      const elapsed = Math.min(now - previous, 100) / 1000;
      previous = now;
      // While the visitor is in control, follow their position instead of pushing it.
      position = paused.current ? strip.scrollLeft : position + speed * elapsed;
      if (position >= half) position -= half;
      else if (position < 1) position += half;
      strip.scrollLeft = position;
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [ref, speed, start, enabled]);

  const pause = () => {
    paused.current = true;
  };
  const resume = () => {
    paused.current = false;
  };

  return {
    onPointerEnter: pause,
    onPointerLeave: resume,
    onPointerDown: pause,
    onPointerUp: resume,
    onPointerCancel: resume,
    onFocus: pause,
    onBlur: resume,
  };
}
