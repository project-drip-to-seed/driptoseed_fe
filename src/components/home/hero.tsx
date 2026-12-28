import { Plus_Jakarta_Sans } from "next/font/google";
import ReelStrip from "./reel-strip";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const stats = [
  { value: "40+", label: "Creators" },
  { value: "2K+", label: "Clips posted" },
  { value: "100M +", label: "Views delivered" },
  { value: "100+", label: "Active editors" },
];

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

const button =
  "flex h-14 items-center gap-2.5 rounded-xl px-6 text-base sm:text-lg font-bold whitespace-nowrap transition hover:-translate-y-0.5";

const Hero = () => {
  return (
    <section
      className={`${jakarta.className} relative w-full overflow-hidden bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] pt-28 text-black lg:pt-[216px]`}
    >
      <div className="reel-copy mx-auto flex max-w-[1000px] flex-col items-center px-5 text-center">
        <h1 className="text-[40px] font-semibold leading-[1.25] sm:text-[40px] lg:text-[48px]">
          Turn podcasts and long-form videos into{" "}
          <span className="block text-[#540C8C]">30+ short viral clips</span>
        </h1>
        <p className="mt-3 text-base leading-[1.6] sm:text-lg">
          Upload your video. Our editor network turns it into short clips and posts them across social platforms.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 max-sm:w-full max-sm:flex-col max-sm:px-2.5 max-sm:[&>a]:justify-center lg:mt-10">
          <a href="/apply/creator" className={`${button} bg-[#780AC1] text-white hover:bg-[#6408A3]`}>
            Apply as a Creator
            <Arrow />
          </a>
          <a href="/apply/editor" className={`${button} border border-[#333] bg-white hover:bg-[#F6EEFC]`}>
            Become an Editor
            <Arrow />
          </a>
        </div>
      </div>
      <div className="mt-8 lg:mt-10">
        <noscript>
          <style>{".reel-row[data-intro] .reel-card, .reel-copy > * { opacity: 1 !important }"}</style>
        </noscript>
        <ReelStrip />
      </div>

      <div className="flex flex-col gap-8 px-5 py-12 sm:px-8 md:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-20 lg:pb-20 lg:pt-10">
        <h2 className="text-[28px] font-bold leading-[1.4] lg:text-[32px]">
          Built To Amplify
          <span className="block text-[#780AC1]">Creator Growth</span>
        </h2>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:flex sm:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-lg lg:text-[22px]">{stat.label}</dt>
              <dd className="text-[40px] font-bold leading-[1.2] text-[#540C8C] lg:text-[48px]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
