"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "For Creators", href: "/for-creators" },
  { name: "For Editors", href: "/for-editors" },
  { name: "Contact Us", href: "/contact" },
];

const button =
  "flex h-14 items-center justify-center gap-2 rounded-xl px-6 text-lg font-bold whitespace-nowrap transition-colors";
const loginButton = `${button} border border-black text-[#171717] hover:bg-[#F6EEFC]`;
const applyButton = `group ${button} bg-[#780AC1] text-white hover:bg-[#6408A3]`;

const Arrow = () => (
  <svg
    className="nav-arrow transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMenuOpen]);

  // The dashboard has its own shell (sidebar); the marketing nav would just get in the way.
  if (pathname?.startsWith("/dashboard")) return null;

  const close = () => setIsMenuOpen(false);

  return (
    <nav
      className={`${jakarta.className} absolute left-0 right-0 top-0 z-50 flex h-20 items-center justify-between rounded-b-[32px] border-b border-[#666] bg-white px-5 sm:px-8 lg:h-32 lg:rounded-b-[60px] lg:border-x lg:px-10`}
    >
      <Link href="/" className="relative z-50 shrink-0" onClick={close}>
        <Image
          src="/brand/drip_logo_purple.svg"
          alt="Drip"
          width={605}
          height={350}
          priority
          className="h-10 w-auto lg:h-14"
          style={{ width: "auto" }}
        />
      </Link>

      <div className="hidden items-center gap-5 lg:flex xl:gap-8">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap text-base transition-colors hover:text-[#780AC1] ${
                active
                  ? "font-bold text-[#780AC1] underline decoration-2 underline-offset-8"
                  : "font-semibold text-black"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="hidden items-center gap-3 lg:flex">
        <Link href="/login" className={loginButton}>
          Login
        </Link>
        <Link href="/apply/creator" className={applyButton}>
          Apply as a Creator
          <Arrow />
        </Link>
      </div>

      <button
        type="button"
        onClick={() => setIsMenuOpen((open) => !open)}
        aria-label="Toggle menu"
        aria-expanded={isMenuOpen}
        className="relative z-50 -mr-2 flex size-12 items-center justify-center text-[#171717] lg:hidden"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path
            d={isMenuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
          />
        </svg>
      </button>

      {isMenuOpen && (
        <>
          {/* the page stays behind, softly blurred; touching it closes the menu */}
          <div
            aria-hidden="true"
            onClick={close}
            className="fixed inset-0 z-30 bg-white/30 backdrop-blur-[3px] lg:hidden"
          />
          <div className="nav-menu absolute inset-x-0 top-0 z-40 max-h-dvh overflow-y-auto rounded-b-[32px] border border-t-0 border-[#666]/50 bg-white px-5 pb-10 pt-24 shadow-[0_24px_50px_rgba(0,0,0,0.1)] sm:px-8 lg:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`block py-4 text-center text-2xl ${pathname === item.href ? "font-bold text-[#780AC1]" : "text-[#171717]"}`}
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <Link href="/login" onClick={close} className={loginButton}>
                Login
              </Link>
              <Link
                href="/apply/creator"
                onClick={close}
                className={applyButton}
              >
                Apply as a Creator
                <Arrow />
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
