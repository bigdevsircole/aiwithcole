"use client";

import React from "react";
import { XCircle, CheckCircle2, Zap } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

export function TheShift() {
  const oldWayItems = [
    "Book expensive actors & negotiate location permits",
    "Rent costly camera rigs, lighting kits, and sound gear",
    "Shoot for exhausting days, reshoot errors, edit for weeks",
    "Spend hundreds of thousands or millions per episode",
  ];

  const colesWayItems = [
    "Write the scene in seconds with structured prompt formulas",
    "Generate 4K cinematic shots directly on your laptop",
    "Cut a full high-suspense episode in one single sitting",
    "Produce and distribute films for the cost of your data plan",
  ];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10">
          <ScrollReveal variant="fade-up" delay={50}>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#E3342A] mb-3">
              <span className="h-px w-5 bg-[#E3342A]" />
              <span>THE PARADIGM SHIFT</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="mask-up" delay={120}>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-wide text-[var(--text-main)]">
              SAME SCREEN. DIFFERENT SET.
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={200}>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[var(--text-muted)]">
              Traditional video production is designed to keep creators waiting on budgets. AI filmmaking flips the entire industry on its head.
            </p>
          </ScrollReveal>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--border-main)] overflow-hidden">
          {/* Old Way Column */}
          <ScrollReveal variant="fade-up" delay={250} className="h-full">
            <div className="p-6 sm:p-10 border-b md:border-b-0 md:border-r border-[var(--border-main)] bg-[var(--bg-card)] h-full transition-colors duration-300">
              <div className="flex items-center justify-between pb-6 border-b border-[var(--border-main)]">
                <span className="font-mono text-xs tracking-wider text-[var(--text-muted)]">THE OLD METHOD</span>
                <span className="rounded bg-[var(--bg-panel)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] border border-[var(--border-main)]">
                  SLOW & EXPENSIVE
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {oldWayItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 text-[var(--text-muted)]">
                    <XCircle className="h-5 w-5 text-[#E3342A]/60 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Cole's Way Column */}
          <ScrollReveal variant="fade-up" delay={350} className="h-full">
            <div className="p-6 sm:p-10 bg-[#E3342A]/[0.03] relative h-full transition-colors duration-300 hover:bg-[#E3342A]/[0.06]">
              <div className="flex items-center justify-between pb-6 border-b border-[var(--border-main)]">
                <span className="font-mono text-xs tracking-wider text-[#E3342A] font-bold">COLE&apos;S AI METHOD</span>
                <span className="inline-flex items-center gap-1 rounded bg-[#E3342A]/15 px-2 py-0.5 font-mono text-[11px] text-[#E3342A] border border-[#E3342A]/30">
                  <Zap className="h-3 w-3" />
                  <span>FAST & VIRAL</span>
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {colesWayItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 text-[var(--text-main)]">
                    <CheckCircle2 className="h-5 w-5 text-[#E3342A] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base leading-snug font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
