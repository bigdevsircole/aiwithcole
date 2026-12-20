"use client";

import React from "react";
import Link from "next/link";
import { RollingText, RollingButton } from "./RollingText";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-[var(--border-main)] bg-[var(--bg-page)]/85 px-4 py-3.5 backdrop-blur-md sm:px-8 transition-colors duration-300">
      {/* Brand */}
      <Link href="/" className="group flex items-center gap-2 tracking-wide" data-cursor-text="HOME">
        <span className="font-bebas text-2xl tracking-[0.05em] sm:text-3xl font-normal text-[var(--text-main)]">
          AI WITH <span className="text-[#E3342A] group-hover:drop-shadow-[0_0_12px_rgba(227,52,42,0.85)] transition-all">COLE</span>
        </span>
      </Link>

      {/* Nav Navigation Links (Desktop) */}
      <nav className="hidden md:flex items-center gap-6 font-mono text-xs tracking-wider text-[var(--text-muted)]">
        <a
          href="#curriculum"
          className="group hover:text-[var(--text-main)] transition-colors"
          data-cursor-text="EXPLORE"
        >
          <RollingText text="CURRICULUM" />
        </a>
        <a
          href="#pricing"
          className="group hover:text-[var(--text-main)] transition-colors"
          data-cursor-text="PRICING"
        >
          <RollingText text="TUITION" />
        </a>
        <a
          href="#faq"
          className="group hover:text-[var(--text-main)] transition-colors"
          data-cursor-text="FAQ"
        >
          <RollingText text="QUESTIONS" />
        </a>
      </nav>

      {/* Nav Controls */}
      <div className="flex items-center gap-2.5 sm:gap-4">
        {/* Theme Switcher */}
        <ThemeToggle />

        {/* CTA Button */}
        <RollingButton
          href="/checkout"
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          showArrow
          cursorText="ENROLL"
          className="px-4 py-2 sm:px-5 sm:py-2.5"
        >
          BUY NOW — ₦5,000
        </RollingButton>
      </div>
    </header>
  );
}
