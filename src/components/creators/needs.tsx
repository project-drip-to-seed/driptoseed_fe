import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const items = [
  "Basic editing skills (any tool: CapCut, Premiere, Final Cut and so on)",
  "A social media page or portfolio",
  "Reliable internet and laptop device to work on",
  "Fully remote and flexible",
];

// "What you'll need": the title on the left, and on the right a lilac card, tilted a little, with a paperclip and a
// checklist.
const Needs = () => (
  <section
    className={`${jakarta.className} flex w-full flex-col items-center justify-between gap-10 overflow-hidden bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-5 py-14 text-black lg:flex-row lg:p-20`}
  >
    <h2 className="text-[34px] font-semibold capitalize leading-[1.3] max-sm:self-start sm:text-center sm:text-4xl">
      What you&apos;ll need
    </h2>
    <div className="w-full max-w-[564px] py-6 lg:w-[564px]">
      <div className="relative rotate-[1.91deg] rounded-2xl border border-[#9B9B9B] bg-[#D59EFB]/60 p-6 transition-transform duration-500 hover:rotate-0">
        <Image
          src="/media/editors/paperclip.svg"
          alt=""
          width={96}
          height={22}
          className="absolute -right-[26px] -top-[5px] rotate-[17.28deg]"
        />
        <h3 className="text-[28px] font-bold leading-[1.25] text-[#54078F] sm:text-[34px]">
          Things we&rsquo;ll need
        </h3>
        <ul className="mt-8 flex flex-col gap-8">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-4">
              <span className="flex shrink-0 rounded-3xl bg-[#780AC1] p-2">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 13L9 17L19 7" />
                </svg>
              </span>
              <span className="min-w-0 flex-1 text-lg font-medium leading-[1.4] sm:text-2xl">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Needs;
