"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useRef } from "react";
import useAutoScroll from "@/components/shared/use-auto-scroll";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

type Platform = "instagram" | "youtube" | "linkedin";
type Creator = { name: string; image: string; followers: Partial<Record<Platform, string>> };

// PLACEHOLDER names, photos and follower counts from the design. Replace with real creators, with their permission,
// before this goes live.
const creators: Creator[] = [
  { name: "Alan Joe", image: "/media/creators/creator-new-1.jpg", followers: { instagram: "140k+", youtube: "140k+", linkedin: "340k+" } },
  { name: "Claire", image: "/media/creators/creator-new-4.jpg", followers: { instagram: "140k+", youtube: "140k+", linkedin: "340k+" } },
  { name: "Smith", image: "/media/creators/creator-new-3.jpg", followers: { instagram: "140k+", youtube: "140k+" } },
  { name: "Alan Joe", image: "/media/creators/creator-new-5.jpg", followers: { instagram: "140k+", youtube: "140k+", linkedin: "340k+" } },
  { name: "Alan Joe", image: "/media/creators/creator-new-2.jpg", followers: { instagram: "140k+", youtube: "140k+" } },
];

const CreatorStrip = () => {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useAutoScroll(ref, -35); // negative: moves opposite to the reel strip
  // Repeated so that one half is always wider than the screen and the loop has no gap.
  const row = [...creators, ...creators];

  return (
    <section className={`${jakarta.className} w-full bg-[#F9F9F9] py-12 text-black lg:py-20`}>
      <h2 className="px-5 text-center text-xl font-medium leading-[1.4] lg:text-2xl">
        <span className="max-sm:text-[#780AC1]">Trusted By 40+ Creators</span> Worldwide. Made For People With Something To Share
      </h2>

      <div
        ref={ref}
        {...handlers}
        role="region"
        aria-label="Creators"
        tabIndex={0}
        className="relative mt-8 w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max">
          {[...row, ...row].map((creator, index) => (
            <div key={index} aria-hidden={index >= creators.length} className="mr-12 flex shrink-0 items-center gap-3 lg:mr-20">
              <Image src={creator.image} alt="" width={52} height={52} className="size-[52px] rounded-full border border-[#780AC1] object-cover" />
              <div>
                <p className="text-base font-medium">{creator.name}</p>
                <ul className="flex gap-3 text-xs text-[#1A1A1A]">
                  {(Object.entries(creator.followers) as [Platform, string][]).map(([platform, count]) => (
                    <li key={platform} className="flex items-center gap-1.5">
                      <Image src={`/media/home/icon-${platform}.png`} alt={platform} width={16} height={16} className="size-4 object-contain" />
                      {count}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreatorStrip;
