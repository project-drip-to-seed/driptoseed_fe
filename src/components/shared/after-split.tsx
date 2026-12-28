"use client";

import { useEffect, useState, type ReactNode } from "react";

const EVENT = "hero-split";

// The home page shows only its opening until the hero video has split into clips: everything after the hero stays
// invisible (and scrolling is held) until then. It stays in the layout, not display:none, so the scroll animations below
// can still tell what is on screen and what is not. A timeout lets the page through if the opening never finishes.
const AfterSplit = ({ children }: { children: ReactNode }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const before = root.style.overflow;
    const open = () => {
      root.style.overflow = before;
      setReady(true);
    };
    if (root.dataset.heroSplit) {
      queueMicrotask(open);
      return;
    }
    root.style.overflow = "hidden";
    window.addEventListener(EVENT, open);
    const fallback = window.setTimeout(open, 12000);
    return () => {
      root.style.overflow = before;
      window.removeEventListener(EVENT, open);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <>
      <noscript>
        <style>{".after-split.invisible{visibility:visible}"}</style>
      </noscript>
      <div className={ready ? "after-split" : "after-split invisible"} inert={!ready}>
        {children}
      </div>
    </>
  );
};

export default AfterSplit;
