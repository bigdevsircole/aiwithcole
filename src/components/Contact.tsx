"use client";

import React from "react";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { RollingText } from "./RollingText";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Contact() {
  const channels = [
    {
      name: "WhatsApp",
      subtitle: "+234 818 040 2086 · Chat with Cole",
      href: "https://wa.me/2348180402086",
      icon: MessageCircle,
      accent: "hover:border-[#E3342A]/60 hover:bg-[#E3342A]/[0.03]",
    },
    {
      name: "Instagram",
      subtitle: "@techwithsircole · DM for course inquiries",
      href: "https://www.instagram.com/techwithsircole/?hl=en",
      icon: InstagramIcon,
      accent: "hover:border-[#E3342A]/60 hover:bg-[#E3342A]/[0.03]",
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28 overflow-hidden bg-[var(--bg-page-secondary)]/40 transition-colors duration-300">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10">
          <ScrollReveal variant="fade-up" delay={50}>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#E3342A] mb-3">
              <span className="h-px w-5 bg-[#E3342A]" />
              <span>GET IN TOUCH</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="mask-up" delay={120}>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-wide text-[var(--text-main)]">
              QUESTIONS BEFORE YOU ENROLL?
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={200}>
            <p className="mt-2 max-w-lg text-sm sm:text-base text-[var(--text-muted)]">
              Reach the team directly on any channel — WhatsApp is best for fast inquiries.
            </p>
          </ScrollReveal>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl">
          {channels.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <ScrollReveal key={idx} variant="fade-up" delay={idx * 100} className="h-full">
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="CHAT"
                  className={`group flex items-center justify-between border border-[var(--border-main)] bg-[var(--bg-card)] p-5 sm:p-6 transition-all duration-300 h-full ${channel.accent}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center border border-[var(--border-main)] bg-[var(--bg-panel)] text-[var(--text-main)] group-hover:text-[#E3342A] group-hover:border-[#E3342A]/40 transition-colors duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-sans text-base font-bold text-[var(--text-main)] group-hover:text-[#E3342A] transition-colors duration-300">
                        <RollingText text={channel.name} />
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {channel.subtitle}
                      </div>
                    </div>
                  </div>

                  <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden shrink-0 ml-2">
                    <ArrowUpRight className="uc-arrow-top h-4 w-4 text-[#E3342A] transition-transform duration-500 ease-[cubic-bezier(0.66,0,0.15,1)]" />
                    <ArrowUpRight
                      className="uc-arrow-bot absolute h-4 w-4 text-[#E3342A] transition-transform duration-500 ease-[cubic-bezier(0.66,0,0.15,1)]"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
