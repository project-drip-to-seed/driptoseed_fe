"use client";

import { useEffect, useRef, useState } from "react";
import useAutoScroll from "@/components/shared/use-auto-scroll";

export type Reel = { video?: string; poster?: string };

// The hero video: a small fast-start file served straight from /public (cached, no server hop).
// On load the whole video plays, uncut, in a rounded rectangle (1144 x 732 at most) that the video fills, which
// then splits into five cards; after that each card plays its own part of the
// video, over and over.
const SRC = "/media/home/hero-video.mp4";
const SEGMENT = 6; // seconds each card loops
const reels: Reel[] = [
  { video: SRC },
  { video: SRC },
  { video: SRC },
  { video: SRC },
  { video: SRC },
];
const COLUMNS = reels.length;
const DURATION = 4600; // ms, the whole opening

// The loop needs each half of the strip to be wider than the screen, so a short list is repeated.
const loop = [...reels, ...reels, ...reels, ...reels];

// Scrolls by itself and can also be swiped or scrolled by hand.
const ReelStrip = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [introDone, setIntroDone] = useState(false);
  const [clipsOn, setClipsOn] = useState(false); // the five middle cards' own videos are loading, hidden until they appear
  const [start, setStart] = useState(65);
  const [duration, setDuration] = useState(0);
  const [broken, setBroken] = useState(false); // the video could not be loaded: the cards show their stills

  const master = useRef<HTMLVideoElement | null>(null);
  const box = useRef<HTMLDivElement>(null);

  // where in the video a card's own clip starts
  const clipStart = (column: number) =>
    duration
      ? Math.max(
          0,
          Math.min(duration - SEGMENT - 0.4, (duration / COLUMNS) * column),
        )
      : 0;

  // The one player in the big rectangle is in the page's HTML, so the browser starts fetching the video straight away,
  // before any script has run. Here we only pick up its length and a failure (which may have happened already).
  useEffect(() => {
    const video = master.current;
    if (!video) return;
    const read = () =>
      Number.isFinite(video.duration) && setDuration(video.duration);
    const fail = () => setBroken(true);
    if (video.readyState >= 1) read();
    if (video.error) fail();
    video.addEventListener("loadedmetadata", read);
    video.addEventListener("error", fail);
    video.play().catch(() => {});
    return () => {
      video.removeEventListener("loadedmetadata", read);
      video.removeEventListener("error", fail);
    };
  }, []);

  // On load the reels play as a single-row collage of tiles, split apart, then grow into the strip.
  useEffect(() => {
    const strip = ref.current;
    if (!strip) return;
    delete document.documentElement.dataset.heroSplit; // a new visit to the page plays the opening again
    const end = () => {
      delete strip.dataset.intro;
      setStart(strip.scrollLeft);
      setIntroDone(true);
      document.documentElement.dataset.heroSplit = "1";
      window.dispatchEvent(new Event("hero-split"));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      delete strip.dataset.intro;
      queueMicrotask(() => setIntroDone(true));
      document.documentElement.dataset.heroSplit = "1";
      window.dispatchEvent(new Event("hero-split"));
      return;
    }

    const all = Array.from(strip.querySelectorAll<HTMLElement>(".reel-card"));
    const columns = COLUMNS;
    const cards = all.slice(columns, columns * 2); // the second run, so there are reels on both sides of it
    // scroll so the middle of these cards is the middle of the screen: they then open out evenly to both sides
    const first = cards[0].getBoundingClientRect();
    const last = cards[columns - 1].getBoundingClientRect();
    strip.scrollLeft = Math.max(
      0,
      strip.scrollLeft + (first.left + last.right) / 2 - window.innerWidth / 2,
    );

    let animations: Animation[] = [];
    let cancelled = false;
    const cleanups: (() => void)[] = [];
    // the opening starts at once: the video's first frame (the poster) is already on the page while it loads
    const ready = Promise.resolve();

    const run = () => {
      if (cancelled) return;
      // the five clips start loading a moment after the big video, so that one gets the connection first
      const clipTimer = window.setTimeout(() => setClipsOn(true), 900);
      cleanups.push(() => window.clearTimeout(clipTimer));
      animations = [];
      // The video's rectangle: 1144 x 732 (smaller only when the screen is), the video filling it
      const frame = box.current;
      const player = master.current;
      const shape = 1144 / 732;
      const width = Math.min(
        1144,
        window.innerWidth * 0.92,
        (window.innerHeight - 170) * shape,
      );
      const boxHeight = width / shape;
      // in the middle of the screen, but never up under the menu bar
      const centreY = Math.max(window.innerHeight * 0.48, 140 + boxHeight / 2);
      const easing = "cubic-bezier(0.7, 0, 0.2, 1)";
      const centre = "translate(-50%, -50%)";
      if (frame && player) {
        frame.style.width = `${width}px`;
        frame.style.height = `${boxHeight}px`;
        frame.style.top = `${centreY}px`;
        animations.push(
          frame.animate(
            [
              {
                offset: 0,
                opacity: 0,
                transform: `${centre} scale(0.94)`,
                easing,
              },
              { offset: 0.08, opacity: 1, transform: `${centre} scale(1)` },
              {
                offset: 0.43,
                opacity: 1,
                transform: `${centre} scale(1)`,
                easing,
              }, // one video, held
              { offset: 0.55, opacity: 0, transform: `${centre} scale(0.4)` }, // it breaks into the cards
              { offset: 1, opacity: 0, transform: `${centre} scale(0.4)` },
            ],
            { duration: DURATION, fill: "both" },
          ),
        );
      }
      cards.forEach((card, column) => {
        const rect = card.getBoundingClientRect();
        const tile = Math.min(150, (window.innerWidth * 0.92) / columns);
        const scale = tile / rect.width;
        // stacked: all five in the middle, small; spread: the grid of separate clips
        const at = (spread: boolean) => {
          const x =
            window.innerWidth / 2 +
            (spread
              ? (column - (columns - 1) / 2) * (rect.width * scale + 10)
              : 0);
          return `translate(${x - (rect.left + rect.width / 2)}px, ${(spread ? window.innerHeight * 0.48 : centreY) - (rect.top + rect.height / 2)}px) scale(${scale})`;
        };
        const split = `${10 / scale}px`;
        animations.push(
          card.animate(
            [
              {
                offset: 0,
                opacity: 0,
                transform: at(false),
                borderRadius: split,
              },
              {
                offset: 0.45,
                opacity: 0,
                transform: at(false),
                borderRadius: split,
                easing,
              },
              {
                offset: 0.47,
                opacity: 1,
                transform: at(false),
                borderRadius: split,
                easing,
              },
              {
                offset: 0.68,
                opacity: 1,
                transform: at(true),
                borderRadius: split,
              }, // out into the grid
              {
                offset: 0.74,
                opacity: 1,
                transform: at(true),
                borderRadius: split,
                easing,
              }, // hold the grid a moment
              {
                offset: 1,
                opacity: 1,
                transform: "none",
                borderRadius: getComputedStyle(card).borderTopLeftRadius,
              },
            ],
            { duration: DURATION, fill: "both" },
          ),
        );
      });
      Promise.all(animations.map((animation) => animation.finished)).then(
        end,
        () => {},
      );
    };
    ready.then(run);
    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  // Each card jumps to its own part of the video (as soon as the video's length is known).
  useEffect(() => {
    if (introDone) master.current?.pause();
    ref.current
      ?.querySelectorAll<HTMLVideoElement>("video[data-column]")
      .forEach((video) => {
        if (video.readyState >= 1)
          video.currentTime = clipStart(Number(video.dataset.column));
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clipsOn, introDone, duration]);

  // Only the reels on screen load and play, so adding many of them does not slow the page down.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement;
        if (isIntersecting) video.play().catch(() => {});
        else video.pause();
      }
    });
    ref.current
      ?.querySelectorAll("video")
      .forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [introDone, clipsOn]);

  const handlers = useAutoScroll(ref, 40, start, introDone);

  return (
    <>
      {!introDone && (
        <div
          ref={box}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none fixed left-1/2 top-[48%] z-10 overflow-hidden rounded-3xl shadow-[0_24px_60px_-16px_rgba(84,12,140,0.45)]"
        >
          <video
            ref={master}
            src={SRC}
            poster="/media/home/hero-poster.webp"
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      )}
      <div
        ref={ref}
        role="region"
        aria-label="Reels"
        tabIndex={0}
        {...handlers}
        data-intro=""
        className="reel-row w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max">
          {loop.map((reel, index) => (
            <div
              key={index}
              aria-hidden={index >= reels.length}
              // a still from the card's clip lies under the video, so a slow or failed video never leaves the card empty
              style={{ backgroundImage: `url(/media/home/hero-clip-${index % COLUMNS}.webp)` }}
              className="reel-card relative mr-4 h-[288px] w-[180px] shrink-0 overflow-hidden rounded-[20px] bg-[rgba(213,158,251,0.6)] bg-cover bg-center sm:mr-10 sm:h-[400px] sm:w-[250px] sm:rounded-3xl"
            >
              {reel.video &&
                !broken &&
                (introDone ||
                  (clipsOn && index >= COLUMNS && index < COLUMNS * 2)) && (
                  <video
                    src={reel.video}
                    poster={`/media/home/hero-clip-${index % COLUMNS}.webp`}
                    muted
                    playsInline
                    // the five in the middle start at once; the copies further along load only when they scroll into view
                    autoPlay={index >= COLUMNS && index < COLUMNS * 2}
                    preload={
                      index >= COLUMNS && index < COLUMNS * 2 ? "auto" : "none"
                    }
                    data-column={index % COLUMNS}
                    onError={() => setBroken(true)}
                    onLoadedMetadata={(event) =>
                      (event.currentTarget.currentTime = clipStart(
                        index % COLUMNS,
                      ))
                    }
                    onTimeUpdate={(event) => {
                      const video = event.currentTarget;
                      const from = clipStart(index % COLUMNS);
                      if (
                        video.currentTime >= from + SEGMENT ||
                        video.currentTime < from - 0.5
                      )
                        video.currentTime = from;
                    }}
                    className="absolute inset-0 size-full object-cover"
                  />
                )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ReelStrip;
