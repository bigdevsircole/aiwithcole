"use client";

import React from "react";
import { Users, Eye, BookOpen, Clock } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";
import { ScrollReveal } from "./ScrollReveal";

const STATS = [
  {
    number: "200+",
    label: "Students Enrolled",
    icon: Users,
    detail: "Creators, editors, directors worldwide",
  },
  {
    number: "1k+",
    label: "Audience Reach",
    icon: Eye,
    detail: "Across viral social media channels",
  },
  {
    number: "9+",
    label: "Detailed Video Lessons",
    icon: BookOpen,
    detail: "Step-by-step practical masterclass",
  },
  {
    number: "3h+",
    label: "Runtime Content",
    icon: Clock,
    detail: "Zero fluff, 100% actionable craft",
  },
];

export function Stats() {
  return (
    <section className="border-y border-[#4D3323] bg-[#3A2419] text-[#F5EFE4] relative overflow-hidden transition-colors duration-300">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <ScrollReveal
                key={idx}
                variant="fade-up"
                delay={idx * 90}
                className="h-full border-[#4D3323] odd:border-r md:border-r md:last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0"
              >
                <div
                  className="group relative h-full p-6 sm:p-8 transition-colors duration-300 hover:bg-[#462C1E]/50"
                  data-cursor-text="STATS"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bebas text-4xl sm:text-5xl tracking-wide text-[#F5EFE4] group-hover:text-[#E3342A] transition-colors duration-300">
                      <AnimatedCounter value={stat.number} />
                    </span>
                    <Icon className="h-5 w-5 text-[#C4B5A5]/60 group-hover:text-[#E3342A] group-hover:scale-110 transition-all duration-300" />
                  </div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#F5EFE4] font-semibold">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#C4B5A5]">
                    {stat.detail}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
