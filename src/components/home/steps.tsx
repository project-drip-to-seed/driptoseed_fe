import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { Fragment } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// `image` (a dashboard screenshot under /public) fills a step's grey preview box, cropped to its form as in the design.
// A step without one keeps an empty box. `phoneOnly` shows the picture on phones and leaves the box empty on wider screens.
type Step = {
  title: string;
  description: string;
  width: string;
  icon: string;
  image?: string;
  phoneOnly?: boolean;
};

// Heroicons outlines, as in the design: upload tray, pencil, sparkles, check badge.
const icons = {
  upload:
    "M2 11V12.5C2 13.3284 2.67157 14 3.5 14H12.5C13.3284 14 14 13.3284 14 12.5V11M11 5L8 2L5 5M8 2L8 11",
  pencil:
    "M11.2411 2.99111L12.3661 1.86612C12.8543 1.37796 13.6457 1.37796 14.1339 1.86612C14.622 2.35427 14.622 3.14573 14.1339 3.63388L7.05479 10.713C6.70234 11.0654 6.26762 11.3245 5.78993 11.4668L4 12L4.53319 10.2101C4.67548 9.73239 4.93456 9.29767 5.28701 8.94522L11.2411 2.99111ZM11.2411 2.99111L13 4.74999M12 9.33333V12.5C12 13.3284 11.3284 14 10.5 14H3.5C2.67157 14 2 13.3284 2 12.5V5.49999C2 4.67157 2.67157 3.99999 3.5 3.99999H6.66667",
  sparkles:
    "M6 12.5L6.54213 10.6025C6.82688 9.60592 7.60592 8.82688 8.60254 8.54213L10.5 8L8.60254 7.45787C7.60592 7.17312 6.82688 6.39408 6.54213 5.39746L6 3.5L5.45787 5.39746C5.17312 6.39408 4.39408 7.17312 3.39746 7.45787L1.5 8L3.39746 8.54213C4.39408 8.82688 5.17312 9.60592 5.45787 10.6025L6 12.5ZM12 6.5L12.1726 5.80969C12.3741 5.00355 13.0036 4.37411 13.8097 4.17258L14.5 4L13.8097 3.82742C13.0036 3.62589 12.3741 2.99645 12.1726 2.19031L12 1.5L11.8274 2.19031C11.6259 2.99645 10.9964 3.62589 10.1903 3.82742L9.5 4L10.1903 4.17258C10.9964 4.37411 11.6259 5.00355 11.8274 5.80969L12 6.5ZM11 14.5L11.2628 13.7115C11.4121 13.2636 11.7636 12.9121 12.2115 12.7628L13 12.5L12.2115 12.2372C11.7636 12.0879 11.4121 11.7364 11.2628 11.2885L11 10.5L10.7372 11.2885C10.5879 11.7364 10.2364 12.0879 9.78849 12.2372L9 12.5L9.78849 12.7628C10.2364 12.9121 10.5879 13.2636 10.7372 13.7115L11 14.5Z",
  check:
    "M6 8.5L7.5 10L10 6.5M14 8C14 8.84552 13.5803 9.593 12.9378 10.0454C13.0721 10.8196 12.8403 11.6448 12.2425 12.2426C11.6447 12.8404 10.8195 13.0722 10.0453 12.9379C9.59289 13.5803 8.84546 14 8 14C7.15457 14 6.40715 13.5803 5.95469 12.938C5.18044 13.0724 4.35504 12.8407 3.75714 12.2428C3.15924 11.6449 2.9275 10.8195 3.06191 10.0452C2.4196 9.59276 2 8.84538 2 8C2 7.15458 2.41964 6.40718 3.06198 5.95472C2.92765 5.18053 3.1594 4.35522 3.75725 3.75738C4.3551 3.15953 5.18042 2.92777 5.95463 3.06212C6.40707 2.4197 7.15452 2 8 2C8.84544 2 9.59287 2.41967 10.0453 3.06204C10.8196 2.92763 11.645 3.15937 12.2429 3.75727C12.8408 4.35516 13.0725 5.18054 12.9381 5.95478C13.5804 6.40725 14 7.15462 14 8Z",
};

const creatorSteps: Step[] = [
  {
    title: "Upload your video",
    icon: icons.upload,
    description: "Paste a link or upload a file, and add any guidelines.",
    width: "xl:w-[224px]",
    image: "/media/creators/dash-submit-v1.webp",
    phoneOnly: true,
  },
  {
    title: "Editors cut the clips",
    icon: icons.pencil,
    description:
      "Our editors find the best moments and turn them into short-form clips",
    width: "xl:w-[234px]",
    image: "/media/home/dash-insights.webp",
    phoneOnly: true,
  },
  {
    title: "Clips go live",
    icon: icons.sparkles,
    description: "Editors post them across their own pages and platforms",
    width: "xl:w-[212px]",
    image: "/media/home/dash-review.webp",
    phoneOnly: true,
  },
  {
    title: "Track every view",
    icon: icons.check,
    description: "See views, reach and top clips in your dashboard",
    width: "xl:w-[212px]",
    image: "/media/home/dash-track.webp",
    phoneOnly: true,
  },
];

const Arrow = ({ id }: { id: string }) => (
  <svg
    viewBox="0 0 108 30"
    width="54"
    height="15"
    fill="none"
    strokeWidth="4"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id={id}
        gradientUnits="userSpaceOnUse"
        x1="0"
        x2="100"
        y1="0"
        y2="0"
      >
        <stop stopColor="#780AC1" stopOpacity="0.05" />
        <stop offset="1" stopColor="#780AC1" />
      </linearGradient>
    </defs>
    <path
      className="step-dash"
      d="M3 15C12 7 22 3 34 7S50 17 68 17L104 15"
      stroke={`url(#${id})`}
      strokeDasharray="9 11"
    />
    <path d="M91 2l15 12-13 15" stroke="#780AC1" strokeLinejoin="round" />
  </svg>
);

// The phone arrow: one soft curve from a card to the next, its dashes flowing down it. `flip` mirrors it, so the
// three arrows weave from side to side.
const curve = "M20 3C4 14 4 28 18 34S34 48 30 61";
const DownArrow = ({ id, flip }: { id: string; flip: boolean }) => (
  <svg
    viewBox="0 0 60 72"
    width="60"
    height="72"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={flip ? "-scale-x-100" : ""}
  >
    <defs>
      <linearGradient
        id={id}
        gradientUnits="userSpaceOnUse"
        x1="0"
        x2="0"
        y1="0"
        y2="64"
      >
        <stop stopColor="#780AC1" stopOpacity="0.1" />
        <stop offset="1" stopColor="#780AC1" />
      </linearGradient>
    </defs>
    <path
      className="step-dash"
      d={curve}
      stroke={`url(#${id})`}
      strokeWidth="2.5"
      strokeDasharray="4 6"
    />
    <path
      className="step-head"
      d="M22 55l8 7 6-10"
      stroke="#780AC1"
      strokeWidth="2.5"
    />
  </svg>
);

type StepsProps = { title?: string; subtitle?: string; steps?: Step[] };

const Steps = ({
  title = "From Upload To New Audience In 4 Steps",
  subtitle = "You Create. We Handle The Rest",
  steps = creatorSteps,
}: StepsProps) => (
  <section
    className={`${jakarta.className} flex w-full flex-col items-center gap-10 bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-5 py-14 text-black lg:py-20 xl:px-20`}
  >
    <div className="flex flex-col gap-4 text-center">
      <h2 className="text-[28px] font-semibold leading-[1.28] sm:text-4xl sm:leading-[46px]">
        {title}
      </h2>
      <p className="text-base leading-6 sm:text-lg">{subtitle}</p>
    </div>

    <div
      className={`grid w-full max-w-[1120px] justify-items-center gap-3 sm:grid-cols-2 sm:gap-5 ${steps.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-4"} xl:flex xl:items-stretch xl:justify-between xl:gap-2`}
    >
      {steps.map((step, index) => (
        <Fragment key={step.title}>
          {/* points down between stacked cards on phones, and across the row on wide screens */}
          {index > 0 && (
            <div className="flex flex-1 items-center justify-center sm:hidden xl:flex">
              <div className="sm:hidden">
                <DownArrow id={`step-down-${index}`} flip={index % 2 === 0} />
              </div>
              <div className="hidden sm:block">
                <Arrow id={`step-arrow-${index}`} />
              </div>
            </div>
          )}
          <div
            className={`flex w-full max-w-[320px] shrink-0 flex-col gap-5 rounded-2xl border border-[#DBDBDB] bg-white px-3 py-[13px] ${step.width}`}
          >
            <div className="flex items-center gap-2">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-[2px] bg-[#F2E7F9]">
                <svg
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="#780AC1"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={step.icon} />
                </svg>
              </span>
              <h3
                className={`${steps.length > 4 ? "" : "whitespace-nowrap "}text-lg font-semibold leading-[1.4] text-[#780AC1]`}
              >
                {step.title}
              </h3>
            </div>
            <div
              className={`flex ${step.image ? "aspect-[180/118]" : "aspect-[182/64] sm:aspect-[180/118]"} w-full items-center justify-center overflow-hidden rounded-xl border border-[#EEE] bg-[#FAF7FD]`}
            >
              {step.image && (
                <div
                  className={`relative aspect-[168/102] w-[93.4%] overflow-hidden rounded-lg shadow-[0_0_4px_rgba(0,0,0,0.06)] ${step.phoneOnly ? "sm:hidden" : ""}`}
                >
                  <Image
                    src={step.image}
                    alt=""
                    width={1894}
                    height={942}
                    sizes="420px"
                    className="absolute left-[-33.05%] top-[-7.29%] h-[113.14%] w-[136.97%] max-w-none"
                  />
                </div>
              )}
            </div>
            <p className="text-base leading-[1.4]">{step.description}</p>
          </div>
        </Fragment>
      ))}
    </div>
  </section>
);

export { icons as stepIcons };
export type { Step };
export default Steps;
