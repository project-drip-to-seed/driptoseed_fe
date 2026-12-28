"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import useEnter from "@/components/shared/use-enter";
import { type NavigationLink } from "@/lib/navigation";

// How long a block waits before rising in (see .foot-in in globals.css).
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const companyLinks: NavigationLink[] = [
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const getStartedLinks: NavigationLink[] = [
  { name: "Apply as a Creator", href: "/apply/creator" },
  { name: "Become an Editor", href: "/apply/editor" },
  { name: "Book a Call", href: "/contact" },
  { name: "Log In", href: "/login" },
];

const legalLinks: NavigationLink[] = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
];

const FooterColumn = ({
  title,
  links,
  wait,
}: {
  title: string;
  links: NavigationLink[];
  wait: number;
}) => (
  <div style={delay(wait)} className="foot-in flex w-1/2 shrink-0 flex-col items-start gap-5 sm:w-auto sm:min-w-[157px]">
    <p className="font-[family-name:var(--font-inter)] font-medium uppercase text-[20px] leading-[1.2] text-black whitespace-nowrap">
      {title}
    </p>
    <div className="flex flex-col gap-5 items-start">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="foot-link whitespace-nowrap font-[family-name:var(--font-inter)] text-[16px] font-normal capitalize leading-[1.2] text-black"
        >
          {link.name}
        </Link>
      ))}
    </div>
  </div>
);

const SocialIcon = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <a
    href="#"
    aria-label={label}
    className="flex items-center justify-center shrink-0 size-12 rounded-full text-black transition-[color,background-color,translate,rotate,scale] duration-300 hover:-translate-y-1.5 hover:rotate-6 hover:scale-110 hover:bg-[#780AC1] hover:text-white motion-reduce:transition-none"
  >
    {children}
  </a>
);

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M4 9H14M14 9L9.5 4.5M14 9L9.5 13.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Footer = () => {
  const pathname = usePathname();
  const ref = useEnter<HTMLElement>(".foot-in, .foot-social");
  if (pathname?.startsWith("/dashboard")) return null;

  return (
    <footer ref={ref} className="relative w-full overflow-hidden bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-5 py-10 text-black sm:px-8 md:px-12 lg:p-20">
      <div className="flex w-full flex-wrap items-start justify-between gap-y-10">
        <div className="foot-in flex w-full shrink-0 flex-col items-start gap-[14px] sm:w-[324px]">
          <Image
            src="/brand/drip_logo_black.svg"
            alt="Drip"
            width={605}
            height={350}
            className="h-14 w-auto"
            style={{ width: "auto" }}
          />
          <p className="font-[family-name:var(--font-inter)] font-normal capitalize text-[16px] leading-[1.6] text-black">
            Upload your video. Our editor network turns it into short clips and posts them across platforms.
          </p>
        </div>

        <FooterColumn title="Company" links={companyLinks} wait={120} />
        <FooterColumn title="Get Started" links={getStartedLinks} wait={240} />

        <div style={delay(360)} className="foot-in flex w-full shrink-0 flex-col items-start gap-8 sm:w-[321px]">
          <div className="flex flex-col gap-5 items-start w-full">
            <p className="font-[family-name:var(--font-inter)] font-medium uppercase text-[16px] leading-[1.5] text-black w-full">
              Subscribe to our newsletter
            </p>
            <form
              className="relative w-full h-12 rounded-full border border-[#780AC1] bg-white overflow-hidden transition-shadow duration-300 focus-within:shadow-[0_0_0_4px_rgba(120,10,193,0.18)]"
              onSubmit={(e) => e.preventDefault()}
            >
              <input suppressHydrationWarning
                type="email"
                required
                placeholder="Enter your email"
                className="w-full h-full pl-5 pr-[60px] bg-transparent outline-none font-[family-name:var(--font-inter)] font-normal capitalize text-[14px] text-[#780AC1] placeholder:text-[#780AC1]"
              />
              <button suppressHydrationWarning
                type="submit"
                aria-label="Subscribe"
                className="absolute right-0 top-1/2 -translate-y-1/2 [&_svg]:transition-[translate] [&_svg]:duration-300 hover:[&_svg]:translate-x-1 motion-reduce:[&_svg]:transition-none flex items-center justify-center size-12 rounded-full bg-[#780AC1] text-white"
              >
                <ArrowIcon />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="foot-social flex gap-5 items-center w-full mt-[60px]">
        <SocialIcon label="LinkedIn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48ZM13.32 8.48H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21h3.95v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z"
              fill="currentColor"
            />
          </svg>
        </SocialIcon>
        <SocialIcon label="Instagram">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
          </svg>
        </SocialIcon>
        <SocialIcon label="X (Twitter)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M18.9 3H22l-7.6 8.68L23.3 21h-7.02l-5.5-6.63L4.4 21H1.3l8.13-9.29L1 3h7.2l4.97 6.06L18.9 3Zm-1.23 16.17h1.73L7.42 4.73H5.56l12.11 14.44Z"
              fill="currentColor"
            />
          </svg>
        </SocialIcon>
        <SocialIcon label="YouTube">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="2" y="5.5" width="20" height="13" rx="4" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" />
          </svg>
        </SocialIcon>
      </div>

      <div className="w-full h-px bg-[#D59EFB]/50 mt-10" />

      <div className="foot-in flex items-center justify-between w-full mt-5 flex-wrap gap-4">
        <p className="font-[family-name:var(--font-inter)] font-normal capitalize text-[16px] leading-[1.2] text-black whitespace-nowrap">
          © 2026 Driptoseed. All rights reserved.
        </p>
        <div className="flex gap-5 items-center flex-wrap">
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 font-[family-name:var(--font-inter)] font-normal capitalize text-[16px] leading-[1.2] text-black whitespace-nowrap"
            >
              <span aria-hidden="true">•</span>
              <span className="foot-link">{link.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
