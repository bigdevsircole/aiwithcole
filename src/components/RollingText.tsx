"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface RollingTextProps {
  text: string;
  className?: string;
  innerClassName?: string;
}

export function RollingText({
  text,
  className = "",
  innerClassName = "",
}: RollingTextProps) {
  return (
    <span className={`uc-roll ${className}`}>
      <span className={`uc-roll-inner ${innerClassName}`}>
        <span className="uc-roll-top">{text}</span>
        <span className="uc-roll-bottom" aria-hidden="true">
          {text}
        </span>
      </span>
    </span>
  );
}

interface RollingButtonProps {
  href: string;
  children: string;
  variant?: "primary" | "secondary" | "emerald" | "outline";
  className?: string;
  showArrow?: boolean;
  target?: string;
  rel?: string;
  onClick?: () => void;
  cursorText?: string;
}

export function RollingButton({
  href,
  children,
  variant = "primary",
  className = "",
  showArrow = false,
  target,
  rel,
  onClick,
  cursorText,
}: RollingButtonProps) {
  const variantStyles = {
    primary:
      "bg-[#E3342A] text-white hover:bg-[#CB2C22] shadow-[0_0_20px_rgba(227,52,42,0.3)] hover:shadow-[0_0_30px_rgba(227,52,42,0.55)] border border-transparent",
    secondary:
      "bg-[#3A2419] text-[#F5EFE4] hover:bg-[#4E3224] border border-[#3A2419] hover:border-[#E3342A]/40 shadow-[0_4px_15px_rgba(58,36,25,0.15)]",
    emerald:
      "bg-[#3A2419] text-[#F5EFE4] border border-[#4D3324] hover:bg-[#4E3224] hover:border-[#E3342A]/50 shadow-[0_4px_15px_rgba(58,36,25,0.15)]",
    outline:
      "bg-transparent text-[var(--text-main)] border border-[var(--border-main)] hover:border-[#E3342A] hover:text-[#E3342A]",
  };

  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? (rel ? `${rel} noopener noreferrer` : "noopener noreferrer") : rel}
      onClick={onClick}
      data-cursor-text={cursorText}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden px-5 py-3 font-mono text-xs font-semibold tracking-wider transition-all duration-300 active:scale-[0.98] ${variantStyles[variant]} ${className}`}
    >
      <RollingText text={children} />

      {showArrow && (
        <span className="relative flex h-3.5 w-3.5 items-center justify-center overflow-hidden">
          <ArrowUpRight className="uc-arrow-top h-3.5 w-3.5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.66,0,0.15,1)]" />
          <ArrowUpRight
            className="uc-arrow-bot absolute h-3.5 w-3.5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.66,0,0.15,1)]"
            aria-hidden="true"
          />
        </span>
      )}
    </a>
  );
}
