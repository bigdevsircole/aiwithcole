"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Globe, Sparkles, Volume2, VolumeX, RotateCcw, Play } from "lucide-react";
import { PricingRibbon } from "./PricingRibbon";
import { ScrollReveal } from "./ScrollReveal";
import { RollingText, RollingButton } from "./RollingText";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasTriggeredRef = useRef<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasEnded, setHasEnded] = useState<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Explicitly disable looping so it plays only once
    video.loop = false;

    const handleEnded = () => {
      setIsPlaying(false);
      setHasEnded(true);
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setHasEnded(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    video.addEventListener("ended", handleEnded);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    // Play only once when user scrolls to the hero video section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true;

            // Attempt unmuted playback first
            video.muted = false;
            setIsMuted(false);
            const playPromise = video.play();

            if (playPromise !== undefined) {
              playPromise.catch(() => {
                // If browser blocks unmuted autoplay before interaction, play muted
                video.muted = true;
                setIsMuted(true);
                video.play().catch(() => { });
              });
            }

            // Disconnect immediately so it never re-triggers on scroll
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.25, // Triggers when 25% of the video box is scrolled into view
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (hasEnded) {
      video.currentTime = 0;
      video.play().catch(() => { });
      setHasEnded(false);
      setIsPlaying(true);
      return;
    }

    if (video.paused) {
      video.muted = false;
      setIsMuted(false);
      video.play().catch(() => {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => { });
      });
      return;
    }

    // Toggle mute
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-20 sm:pt-10 sm:pb-28">
      {/* Background ambient lighting in Poppy Red tone */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-[#E3342A]/10 blur-[130px]" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Camera HUD Header Bar with reveal */}
        <ScrollReveal variant="fade-up" delay={50}>
          <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--border-main)] bg-[var(--bg-panel)]/90 px-4 py-2.5 backdrop-blur-sm transition-colors duration-300">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#E3342A] rec-pulse" />
              <span className="font-mono text-xs tracking-widest text-[var(--text-muted)]">REC</span>
            </div>
            <div className="font-mono text-xs tracking-wider text-[var(--text-muted)]">
              OVER · 1k AUDIENCE REACH
            </div>
            <div className="hidden sm:block font-mono text-xs text-[var(--text-muted)]">
              AI CINEMA · 4K 24FPS
            </div>
          </div>
        </ScrollReveal>

        {/* Currency Pricing Ribbon */}
        <ScrollReveal variant="fade-up" delay={100} className="my-6">
          <PricingRibbon />
        </ScrollReveal>

        {/* Dual Quick Buy Banners */}
        <ScrollReveal variant="fade-up" delay={150}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-10">
            <a
              href="/checkout"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="ENROLL"
              className="group flex items-center justify-center gap-2.5 bg-[#E3342A] py-4 px-6 text-center transition-all duration-300 hover:bg-[#CB2C22] hover:shadow-[0_0_30px_rgba(227,52,42,0.45)] active:scale-[0.99]"
            >
              <span className="font-bebas text-2xl tracking-wide text-white">
                <RollingText text="BUY NOW → ₦5,000" />
              </span>
            </a>

            <a
              href="https://selar.com/919r4914y1"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="GLOBAL"
              className="group flex items-center justify-center gap-2.5 border border-[#4D3323] bg-[#3A2419] py-4 px-6 text-center transition-all duration-300 hover:bg-[#4E3224] hover:border-[#E3342A]/50 hover:shadow-[0_4px_25px_rgba(58,36,25,0.25)] active:scale-[0.99]"
            >
              <Globe className="h-5 w-5 text-[#E3342A] group-hover:rotate-12 transition-transform duration-500" />
              <span className="font-bebas text-2xl tracking-wide text-[#F5EFE4]">
                <RollingText text="NOT NIGERIAN? · BUY ON SELAR (USD/GBP)" />
              </span>
            </a>
          </div>
        </ScrollReveal>

        {/* Hero Title & Copy with Mask-Up Animation */}
        <div className="max-w-4xl">
          <ScrollReveal variant="fade-up" delay={200}>
            <div className="inline-flex items-center gap-2.5 border border-[var(--border-main)] bg-[var(--bg-panel)] px-3 py-1.5 text-xs font-mono text-[var(--text-muted)] mb-5">
              <div className="relative h-5 w-5 rounded-full overflow-hidden border border-[#E3342A]/40 shrink-0">
                <Image
                  src="/images/cole_portrait_result.avif"
                  alt="Cole - Creator"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <span className="text-[var(--text-main)] font-semibold">COLE</span>
              <span className="text-[var(--border-main)]">•</span>
              <Sparkles className="h-3.5 w-3.5 text-[#E3342A]" />
              <span>THE DEFINITIVE AI FILMMAKING BLUEPRINT</span>
            </div>
          </ScrollReveal>

          {/* Mask Reveal Headline */}
          <ScrollReveal variant="mask-up" delay={250}>
            <h1 className="font-bebas text-5xl leading-[0.95] tracking-[0.02em] sm:text-7xl md:text-8xl text-[var(--text-main)]">
              YOU DON&apos;T NEED A CAMERA.
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="mask-up" delay={350}>
            <h1 className="font-bebas text-5xl leading-[0.95] tracking-[0.02em] sm:text-7xl md:text-8xl text-[var(--text-main)]">
              YOU NEED A <span className="text-[#E3342A] drop-shadow-[0_0_25px_rgba(227,52,42,0.35)]">PROMPT.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={450}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Cole is the director and creator behind viral AI drama series and high-impact cinematic storytelling for businesses and individuals.
              He is opening up the exact system he uses to write, shoot, cut, and post episodes without a camera, a cast, or a production crew.
            </p>
          </ScrollReveal>
        </div>

        {/* Video Box with HUD viewfinder brackets */}
        <ScrollReveal variant="scale-up" delay={500} className="mt-10">
          <div
            onClick={handleVideoClick}
            className="group relative cursor-pointer overflow-hidden border border-[var(--border-main)] bg-black transition-all duration-300 hover:border-[#E3342A]/60"
            data-cursor-text={hasEnded ? "REPLAY" : !isPlaying ? "PLAY" : isMuted ? "UNMUTE" : "MUTE"}
          >
            {/* Viewfinder brackets with interactive corner expand on hover */}
            <div className="pointer-events-none absolute top-3 left-3 h-5 w-5 bracket-tl z-20" />
            <div className="pointer-events-none absolute top-3 right-3 h-5 w-5 bracket-tr z-20" />
            <div className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 bracket-bl z-20" />
            <div className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 bracket-br z-20" />

            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                src="/videos/you-dont-need-a-camera-you-need-prompt.mp4"
                playsInline
                preload="metadata"
                className="h-full w-full object-contain pointer-events-none"
              >
                Your browser does not support the video tag.
              </video>

              {/* Bottom HUD Overlay for Sound & Play Status */}
              <div className="pointer-events-none absolute bottom-3 right-3 z-20 flex items-center gap-2">
                {hasEnded ? (
                  <div className="flex items-center gap-1.5 border border-[#E3342A]/60 bg-[#3A2419]/90 px-3 py-1 font-mono text-[11px] text-[#F5EFE4] shadow-lg backdrop-blur-md">
                    <RotateCcw className="h-3 w-3 text-[#E3342A]" />
                    <span>WATCH AGAIN</span>
                  </div>
                ) : !isPlaying ? (
                  <div className="flex items-center gap-1.5 border border-[#E3342A]/60 bg-[#3A2419]/90 px-3 py-1 font-mono text-[11px] text-[#F5EFE4] shadow-lg backdrop-blur-md">
                    <Play className="h-3 w-3 text-[#E3342A]" />
                    <span>CLICK TO PLAY</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 border border-[var(--border-main)] bg-[var(--bg-panel)]/90 px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-md">
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-[#E3342A]" />
                        <span>MUTED · CLICK TO UNMUTE</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#E3342A]" />
                        <span className="text-[var(--text-main)] font-semibold">AUDIO ON</span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Hero Bottom Actions */}
        <ScrollReveal variant="fade-up" delay={550} className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
          <RollingButton
            href="/checkout"
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            showArrow
            cursorText="ENROLL"
            className="px-7 py-3.5 text-xs font-bold"
          >
            BUY NOW — ₦5,000
          </RollingButton>

          <a
            href="#curriculum"
            className="hover-line font-mono text-xs text-[var(--text-main)] hover:text-[#E3342A] transition-colors"
            data-cursor-text="VIEW"
          >
            See the curriculum ↓
          </a>

          <div className="ml-auto hidden md:flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <span>INSTANT ACCESS UPON PURCHASE</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
