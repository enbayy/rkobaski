"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/", label: "ANASAYFA" },
  { href: "/oyun-karti-tasarimi", label: "OYUN KARTI TASARIMI" },
  { href: "/kutu-tasarimi", label: "AMBALAJ KUTU TASARIMI" },
];

export default function Navbar({ currentPath = "/" }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCloseMenu = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/rkologo.png"
            alt="RKO Tasarım logosu"
            width={350}
            height={100}
            className="h-11 w-auto sm:h-14 lg:h-16"
            priority
          />
          <span className="hidden text-sm font-extrabold tracking-[0.06em] text-[#000] sm:inline lg:text-lg">
            RKO TASARIM
          </span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-4 py-2 text-xs font-bold tracking-[0.08em] uppercase transition ${
                  isActive
                    ? "bg-[#2958da] text-white shadow-sm"
                    : "text-[#2958da] hover:bg-white/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
          className="inline-flex items-center justify-center rounded-lg border border-[#2958da]/25 p-2 text-[#2958da] lg:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
            {mobileOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 pb-4 pt-3 sm:px-6 lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleCloseMenu}
                  className={`rounded-lg px-3 py-2 text-[11px] font-bold leading-tight tracking-[0.06em] uppercase whitespace-normal break-words transition ${
                    isActive
                      ? "bg-[#2958da] text-white shadow-sm"
                      : "text-[#2958da] hover:bg-[#2958da]/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
