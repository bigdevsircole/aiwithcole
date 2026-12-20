"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Send,
  MessageCircle,
  Copy,
  CheckCheck,
  Sparkles,
  ArrowRight,
  FileText,
  Lightbulb,
  ExternalLink
} from "lucide-react";

// PERSONALIZED COMMUNITY & SUPPORT CONFIGURATION
// The Telegram invite is never in this file: the server hands out a one-person
// link only after Paystack confirms the payment (backend/worker.mjs).
export const WHATSAPP_NUMBER_INTL = "+234 818 040 2086";
export const WHATSAPP_NUMBER_LOCAL = "0818 040 2086";
export const WHATSAPP_CHAT_URL = "https://wa.me/2348180402086?text=Hi%20Cole,%20I%20just%20enrolled%20in%20AI%20With%20Cole!";

type Access =
  | { state: "checking" }
  | { state: "granted"; inviteLink: string }
  | { state: "no-reference" }
  | { state: "not-paid" }
  | { state: "error" };

function useCourseAccess(): Access {
  const [access, setAccess] = useState<Access>({ state: "checking" });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // Paystack adds both ?reference= and ?trxref= when it redirects back.
    const reference = params.get("reference") || params.get("trxref");

    let cancelled = false;
    (async () => {
      if (!reference) {
        setAccess({ state: "no-reference" });
        return;
      }
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetch("/api/claim-access", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reference }),
          });
          if (cancelled) return;
          if (res.ok) {
            const body = await res.json();
            if (typeof body.inviteLink === "string" && body.inviteLink.startsWith("https://t.me/")) {
              setAccess({ state: "granted", inviteLink: body.inviteLink });
              return;
            }
          } else if (res.status === 402 || res.status === 400) {
            setAccess({ state: "not-paid" });
            return;
          }
        } catch {
          // network hiccup: retry below
        }
        await new Promise((r) => setTimeout(r, 1500));
      }
      if (!cancelled) setAccess({ state: "error" });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return access;
}

function TelegramAccessButton({ access, label }: { access: Access; label: string }) {
  if (access.state === "granted") {
    return (
      <a
        href={access.inviteLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group/btn flex w-full items-center justify-center gap-3 bg-[#E3342A] hover:bg-[#CB2C22] text-white py-4 px-6 font-mono text-sm sm:text-base font-bold tracking-wider transition-all duration-300 shadow-[0_0_30px_rgba(227,52,42,0.35)] hover:shadow-[0_0_40px_rgba(227,52,42,0.55)] active:scale-[0.99]"
      >
        <Send className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
        <span>{label}</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }

  const messages: Record<Exclude<Access["state"], "granted">, string> = {
    checking: "Confirming your payment with Paystack…",
    "no-reference":
      "Paid with Selar? Open your receipt and select Join Telegram Group, then Get Telegram Link. Your link expires after one hour or as soon as you join. If you need help, message Cole on WhatsApp below. Paid on Paystack but landed here without your link? Message Cole on WhatsApp below.",
    "not-paid":
      "We couldn't confirm this payment yet. If you were charged, message Cole on WhatsApp below with your payment receipt.",
    error:
      "Your invite isn’t ready yet. If you were charged, don’t pay again. Refresh in a minute or contact Cole with your payment reference.",
  };

  return (
    <div className="flex w-full items-center justify-center gap-3 border border-[#5A3C2A] bg-[#2A1810] text-[#F5EFE4] py-4 px-6 font-mono text-xs sm:text-sm text-center leading-relaxed">
      {messages[access.state]}
    </div>
  );
}

export default function SuccessClient() {
  const [copied, setCopied] = useState<boolean>(false);
  const access = useCourseAccess();

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText("+2348180402086");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for non-secure contexts or denied clipboard permissions
      const input = document.createElement("input");
      input.value = "+2348180402086";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] relative py-12 sm:py-20 px-4 sm:px-6 selection:bg-[#E3342A] selection:text-white transition-colors duration-300">
      {/* Film grain subtle overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40 film-grain" />

      {/* Ambient background glow */}
      <div className="pointer-events-none fixed top-10 left-1/2 -translate-x-1/2 h-[380px] w-[600px] max-w-full rounded-full bg-[#E3342A]/10 blur-[120px] z-0" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Brand Bar */}
        <div className="flex items-center justify-between pb-8 mb-8 border-b border-[var(--border-main)]">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="font-bebas text-2xl tracking-[0.05em] sm:text-3xl font-normal text-[var(--text-main)]">
              AI WITH <span className="text-[#E3342A]">COLE</span>
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)] border-l border-[var(--border-main)] pl-3 ml-1 hidden sm:inline-block">
              CONFIDENTIAL STUDENT ONBOARDING
            </span>
          </Link>
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#E3342A] bg-[#E3342A]/10 border border-[#E3342A]/30 px-3 py-1 font-semibold">
            <span className="h-2 w-2 rounded-full bg-[#E3342A] animate-pulse" />
            <span>{access.state === "granted" ? "PAYMENT VERIFIED" : access.state === "checking" ? "VERIFYING PAYMENT" : "ENROLLMENT"}</span>
          </div>
        </div>

        {/* Main Confirmation Card */}
        <div className="relative border border-[var(--border-main)] bg-[var(--bg-card)] p-6 sm:p-10 shadow-2xl transition-colors duration-300">
          {/* Viewfinder corner brackets */}
          <div className="pointer-events-none absolute top-2 left-2 h-4 w-4 bracket-tl z-20" />
          <div className="pointer-events-none absolute top-2 right-2 h-4 w-4 bracket-tr z-20" />
          <div className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 bracket-bl z-20" />
          <div className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 bracket-br z-20" />

          {/* Top Status & Badge */}
          <div className="text-center flex flex-col items-center">
            {/* Animated Success Check Icon */}
            <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#E3342A]/15 to-[#3A2419]/30 border border-[#E3342A]/40 text-[#E3342A] shadow-[0_0_35px_rgba(227,52,42,0.25)]">
              <Check className="h-8 w-8 stroke-[2.5]" />
              <div className="absolute inset-0 rounded-full border border-[#E3342A]/30 animate-ping opacity-25" />
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-[#E3342A] mb-3">
              <span className="h-px w-4 bg-[#E3342A]" />
              <span>{access.state === "granted" ? "ENROLLMENT CONFIRMED" : "COURSE ACCESS"}</span>
              <span className="h-px w-4 bg-[#E3342A]" />
            </div>

            <h1 className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-wide text-[var(--text-main)] leading-tight">
              WELCOME TO AI WITH COLE
            </h1>

            <p className="mt-3 max-w-xl text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {access.state === "granted" ? "Your payment has been received successfully. You are now officially registered for the AI Filmmaking Masterclass with lifetime access to all course modules and future updates." : "Check your payment status below. For Selar purchases, select Join Telegram Group on your receipt."}
            </p>
          </div>

          {/* Next Step Box (Primary Hero CTA) */}
          <div className="mt-8 sm:mt-10 border border-[#4D3323] bg-[#3A2419] text-[#F5EFE4] p-6 sm:p-8 relative overflow-hidden group shadow-xl">
            {/* Top red accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E3342A] via-rose-500 to-[#E3342A]" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#E3342A]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>MANDATORY FIRST STEP</span>
              </div>
              <span className="font-mono text-xs text-[#C4B5A5]">
                ADMIT ONE VIP • LIFETIME ACCESS
              </span>
            </div>

            <h2 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
              JOIN THE PRIVATE VIP TELEGRAM CHANNEL
            </h2>

            <p className="mt-2 text-sm text-[#C4B5A5] leading-relaxed">
              Everything you need to begin your AI journey is hosted inside our private Telegram community — full HD video lessons, prompt templates, tool guides, and direct mentorship from Cole.
            </p>

            <div className="mt-6">
              <TelegramAccessButton access={access} label="JOIN THE PRIVATE TELEGRAM CHANNEL NOW" />
              <p className="mt-2 text-center font-mono text-[11px] text-[#C4B5A5]">
                Your invite link is personal and works for one person only • Don&apos;t share it
              </p>
            </div>
          </div>

          {/* Section: Read This Before You Start */}
          <div className="mt-12 sm:mt-14">
            <div className="flex items-center gap-3 mb-6 border-b border-[var(--border-main)] pb-3">
              <span className="h-2 w-2 rounded-full bg-[#E3342A]" />
              <h2 className="font-bebas text-2xl sm:text-3xl text-[var(--text-main)] tracking-wide">
                READ THIS BEFORE YOU START
              </h2>
            </div>

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex items-start gap-4 p-4 sm:p-5 border border-[var(--border-main)] bg-[var(--bg-panel)]">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center font-mono font-bold text-sm bg-[#3A2419] border border-[#4D3323] text-[#F5EFE4]">
                  01
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                    <span>Locate the Pinned Messages</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    As soon as you enter the VIP Telegram channel, inspect the <strong className="text-[var(--text-main)]">PINNED MESSAGES</strong> at the very top of the chat:
                  </p>
                  <ul className="space-y-2 pt-1 font-mono text-xs text-[var(--text-main)]">
                    <li className="flex items-start gap-2 bg-[var(--bg-card)] p-2.5 border border-[var(--border-main)]">
                      <FileText className="h-4 w-4 text-[#E3342A] shrink-0 mt-0.5" />
                      <span>
                        <strong>Pinned Message:</strong> The complete <strong>Course Outline & Direct Video Links</strong> covering all lessons from script to final video render.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-4 p-4 sm:p-5 border border-[var(--border-main)] bg-[var(--bg-panel)]">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center font-mono font-bold text-sm bg-[#3A2419] border border-[#4D3323] text-[#F5EFE4]">
                  02
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--text-main)]">
                    Follow the Lessons in Exact Sequence
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    Work through the lessons exactly as structured. Each module builds upon the previous one with direct practical demonstrations.
                  </p>
                  <div className="border border-[#DFD3BF] bg-[var(--bg-card)] p-3 sm:p-4 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                    <strong className="text-[#E3342A] font-semibold uppercase font-mono tracking-wider block mb-1">
                      ⚠️ Crucial Advice:
                    </strong>
                    Do not rush to start generating after Lesson 1. Watch all the foundational lessons first. You will gain a deep understanding of both free and paid AI tools, making your practical production much faster and cost-effective.
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-4 p-4 sm:p-5 border border-[var(--border-main)] bg-[var(--bg-panel)]">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center font-mono font-bold text-sm bg-[#3A2419] border border-[#4D3323] text-[#F5EFE4]">
                  03
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--text-main)]">
                    Tool Updates & Free Workflow Alternatives
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    The AI ecosystem updates rapidly. Inside the channel, Cole constantly drops updated tool releases, free alternatives, and prompt patches:
                  </p>
                  <div className="border border-[#DFD3BF] bg-[var(--bg-card)] p-3 sm:p-4 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                    <div className="flex items-center gap-2 font-mono font-semibold text-[#E3342A] mb-1">
                      <Lightbulb className="h-4 w-4" />
                      <span>Stay Updated in the Channel</span>
                    </div>
                    If any third-party tool changes its pricing tier or interface, check the pinned announcements for alternative free generators and updated workarounds.
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start gap-4 p-4 sm:p-5 border border-[var(--border-main)] bg-[var(--bg-panel)]">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center font-mono font-bold text-sm bg-[#3A2419] border border-[#4D3323] text-[#F5EFE4]">
                  04
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--text-main)]">
                    Don&apos;t Purchase Expensive Tools Yet
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    Finish the lessons before subscribing to expensive software or buying extra credits. Once you complete the curriculum, you will know exactly which tools fit your storytelling style without burning money unnecessarily.
                  </p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="flex items-start gap-4 p-4 sm:p-5 border border-[var(--border-main)] bg-[var(--bg-panel)]">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center font-mono font-bold text-sm bg-[#3A2419] border border-[#4D3323] text-[#F5EFE4]">
                  05
                </div>
                <div className="w-full space-y-3">
                  <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--text-main)]">
                    Need Help or Direct Guidance?
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    If you have questions, run into payment confirmation delays, or need help accessing the community, contact Cole directly on WhatsApp.
                  </p>

                  {/* WhatsApp Contact Box */}
                  <div className="border border-[#4D3323] bg-[#3A2419] text-[#F5EFE4] p-4 sm:p-5 mt-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E3342A]">
                          <MessageCircle className="h-4 w-4" />
                          <span>OFFICIAL WHATSAPP DIRECT LINE</span>
                        </div>
                        <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-white">
                          {WHATSAPP_NUMBER_INTL}
                        </div>
                        <div className="font-mono text-xs text-[#C4B5A5]">
                          Local: {WHATSAPP_NUMBER_LOCAL} · Direct Chat with Cole
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          onClick={handleCopyNumber}
                          className="inline-flex items-center gap-1.5 border border-[#5A3C2A] bg-[#2A1810] hover:border-white px-3.5 py-2 font-mono text-xs text-[#F5EFE4] transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <CheckCheck className="h-3.5 w-3.5 text-[#E3342A]" />
                              <span>COPIED</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#C4B5A5]" />
                              <span>COPY NUMBER</span>
                            </>
                          )}
                        </button>

                        <a
                          href={WHATSAPP_CHAT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-[#E3342A] hover:bg-[#CB2C22] text-white px-4 py-2 font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(227,52,42,0.25)]"
                        >
                          <span>CHAT ON WHATSAPP</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Call to Action */}
          <div className="mt-12 pt-8 border-t border-[var(--border-main)] flex flex-col items-center text-center">
            <div className="w-full max-w-md">
              <TelegramAccessButton access={access} label="JOIN THE TELEGRAM CHANNEL NOW" />
            </div>
            <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
              Bookmark this page: reopening it shows your same personal invite.
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-8 text-center font-mono text-xs text-[var(--text-muted)] space-y-1">
          <div>AI WITH COLE · AI FILMMAKING MASTERCLASS</div>
          <div>All rights reserved © 2026</div>
        </div>
      </div>
    </main>
  );
}

