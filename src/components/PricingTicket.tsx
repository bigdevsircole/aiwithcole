"use client";

import React from "react";
import { ShieldCheck, Globe } from "lucide-react";
import { PricingRibbon } from "./PricingRibbon";
import { ScrollReveal } from "./ScrollReveal";
import { RollingText } from "./RollingText";

export function PricingTicket() {
  const perks = [
    "More than 9+ detailed video lessons & future updates",
    "A comprehensive guide to free and paid AI tools",
    "Step-by-step practical learning & prompt workflows",
    "Personal support via exclusive Telegram group",
    "Full access on your phone, tablet, or computer",
    "Lifetime access with a one-time payment of ₦5,000",
  ];

  return (
    <section id="pricing" className="relative py-20 sm:py-28 overflow-hidden bg-[var(--bg-page-secondary)]/30 transition-colors duration-300">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 text-center sm:text-left">
          <ScrollReveal variant="fade-up" delay={50}>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#E3342A] mb-3">
              <span className="h-px w-5 bg-[#E3342A]" />
              <span>JOIN THE MASTERCLASS</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="mask-up" delay={120}>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-wide text-[var(--text-main)]">
              ENROLL IN AI WITH COLE
            </h2>
          </ScrollReveal>
        </div>

        {/* Currency Ribbon */}
        <ScrollReveal variant="fade-up" delay={200} className="mb-12">
          <PricingRibbon />
        </ScrollReveal>

        {/* Pricing Card (Ticket Style) with Viewfinder brackets */}
        <ScrollReveal variant="scale-up" delay={250}>
          <div
            className="group mx-auto max-w-xl border border-[#4D3323] bg-[#3A2419] text-[#F5EFE4] relative shadow-2xl transition-all duration-500 hover:border-[#E3342A]/60 hover:shadow-[0_0_50px_rgba(227,52,42,0.2)]"
            data-cursor-text="ADMIT 1"
          >
            {/* Ticket Viewfinder corners */}
            <div className="pointer-events-none absolute top-2 left-2 h-4 w-4 bracket-tl z-20" />
            <div className="pointer-events-none absolute top-2 right-2 h-4 w-4 bracket-tr z-20" />
            <div className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 bracket-bl z-20" />
            <div className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 bracket-br z-20" />

            {/* Ticket Top Notch */}
            <div className="flex items-center justify-between border-b border-[#4D3323] px-6 py-4 font-mono text-xs text-[#C4B5A5]">
              <span className="inline-flex items-center gap-2 text-white font-semibold">
                <span className="h-2 w-2 rounded-full bg-[#E3342A] rec-pulse" />
                ADMIT ONE VIP
              </span>
              <span>AI FILMMAKING METHOD</span>
            </div>

            {/* Ticket Header & Price */}
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="font-bebas text-6xl sm:text-7xl leading-none text-white group-hover:text-[#E3342A] transition-colors duration-300">
                    ₦5,000
                  </div>
                  <div className="mt-1 font-mono text-xs text-[#C4B5A5]">
                    One-time payment • Lifetime access
                  </div>
                </div>

                <div className="border border-[#E3342A]/40 bg-[#E3342A]/15 px-3 py-1.5 font-mono text-xs text-[#E3342A] font-bold">
                  LIMITED TIME ACCESS
                </div>
              </div>

              {/* Perforated divider */}
              <div className="my-8 border-t border-dashed border-[#4D3323]" />

              {/* Perks list */}
              <div className="space-y-3.5">
                {perks.map((perk, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-[#E3342A] font-mono text-sm font-bold shrink-0">—</span>
                    <span className="text-sm sm:text-base text-[#F5EFE4] leading-snug">
                      {perk}
                    </span>
                  </div>
                ))}
              </div>

              {/* Actions with RollingText */}
              <div className="mt-10 space-y-3">
                <a
                  href="/checkout"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="PAYSTACK"
                  className="group flex w-full items-center justify-center gap-2 bg-[#E3342A] py-4 text-center font-mono text-sm font-bold tracking-wider text-white transition-all duration-300 hover:bg-[#CB2C22] hover:shadow-[0_0_25px_rgba(227,52,42,0.45)] active:scale-[0.99]"
                >
                  <RollingText text="BUY NOW (NIGERIAN CARDS / BANK) → ₦5,000" />
                </a>

                <a
                  href="https://selar.com/919r4914y1"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="SELAR"
                  className="group flex w-full items-center justify-center gap-2 border border-[#5A3C2A] bg-[#2A1810] py-3.5 text-center font-mono text-xs font-semibold tracking-wider text-[#F5EFE4] transition-all duration-300 hover:bg-[#382015] hover:border-[#E3342A]/50 active:scale-[0.99]"
                >
                  <Globe className="h-4 w-4 group-hover:rotate-12 transition-transform duration-500 text-[#E3342A]" />
                  <RollingText text="INTERNATIONAL STUDENTS (SELAR / USD / GBP / ALL CARDS)" />
                </a>
              </div>

              {/* Trust footer */}
              <div className="mt-6 flex items-center justify-center gap-2 font-mono text-[11px] text-[#C4B5A5]">
                <ShieldCheck className="h-4 w-4 text-[#E3342A]" />
                <span>SECURE 256-BIT ENCRYPTION · INSTANT ACCESS DELIVERY</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
