"use client";

import Link from "next/link";

const navItems = [
  {
    label: "Solutions",
    href: "#",
    hasMenu: true,
  },
  {
    label: "Resources",
    href: "#",
    hasMenu: true,
  },
  {
    label: "About Us",
    href: "#",
    hasMenu: false,
  },
];

export default function Navbar() {
  return (
    <header className="sticky left-0 top-[31px] z-[100] w-full">
      <div className="mx-auto w-full max-w-[717px] px-4 md:px-0">
        <nav className="flex h-[47px] items-center justify-between rounded-xl border border-white/30 bg-[#303737]/80 px-[10px] shadow-xl shadow-black/15 backdrop-blur-xl">
          {/* Logo */}
          <Link
            href="/"
            className="px-1 text-2xl font-medium tracking-tight text-white"
          >
            N7
          </Link>

          {/* Nav Links */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-1 text-[10px] uppercase tracking-[0.02em] text-white/85 transition hover:text-white"
              >
                {item.label}
                {item.hasMenu ? (
                  <svg width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden="true">
                    <path d="M1 1L4.5 4.5L8 1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <button className="hidden h-[26px] rounded-[5px] border border-white/70 px-9 text-[10px] uppercase tracking-[0.02em] text-white transition hover:bg-white hover:text-black md:block">
            Request Demo
          </button>

          {/* Mobile Menu */}
          <button className="md:hidden">
            <div className="space-y-1">
              <span className="block h-[2px] w-6 bg-white"></span>
              <span className="block h-[2px] w-6 bg-white"></span>
            </div>
          </button>
        </nav>
      </div>
    </header>
  );
}
