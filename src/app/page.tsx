"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ExternalLink,
  FileText,
  Layers,
  Menu,
  Play,
  RefreshCw,
  Repeat,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AtaraxiaLogo } from "@/components/AtaraxiaLogo";
import { Footer } from "@/components/Footer";

const NAV_LINKS = [
  { label: "How It Works", href: "#HowItWorks" },
  { label: "Demo", href: "#Demo" },
  { label: "Memory Vault", href: "#MemoryVault" },
  { label: "FAQ", href: "#faq" },
] as const;

const DEMO_TAKEAWAYS = [
  {
    icon: Zap,
    title: "Faster DM Replies",
    description: "Tone-matched openers and PPV follow-ups pulled directly from buyer history.",
  },
  {
    icon: Layers,
    title: "Shared Memory Vault",
    description: "Spend history, buyer traits, and shift notes sync across every operator.",
  },
  {
    icon: TrendingUp,
    title: "Whale Segmentation",
    description: "Surface top spenders and cooling VIPs before momentum drops.",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "How fast can a new chatter pick up an active VIP thread?",
    answer:
      "Less than 15 seconds. Memory Vault surfaces the fan's spend history, personal cues, tone guidelines, and shift openers the moment the chat thread opens.",
  },
  {
    question: "Do chatters have to write shift notes manually?",
    answer:
      "No manual note-taking is required. Ataraxia passively captures buyer cues, custom preferences, and shift milestones automatically, while allowing optional one-line handoff flags.",
  },
  {
    question: "How does Whale Segmentation catch cooling buyers early?",
    answer:
      "Ataraxia scores every fan by lifetime spend, PPV open rate, and reply recency. Cooling VIPs are flagged at the top of the incoming shift brief before they churn.",
  },
  {
    question: "Can we test Memory Vault with one creator team before scaling?",
    answer:
      "Yes. Click Get Vault Access to start free with starter credits, or grab our Chatter Shift Handoff SOP to standardize your shift transitions right away.",
  },
] as const;

export default function LandingPage() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [videoError, setVideoError] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [hasTrackedPlay, setHasTrackedPlay] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    router.prefetch("/login");
    router.prefetch("/sop");
  }, [router]);

  const trackCtaClick = (label: string, destination: string) => {
    try {
      posthog.capture("landing_cta_clicked", {
        label,
        destination,
        source: "landing_page",
      });
    } catch {
      // Non-blocking: never delay navigation
    }
  };

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
    if (!hasTrackedPlay) {
      setHasTrackedPlay(true);
      posthog.capture("demo_video_played", {
        source: "landing_page",
        video_path: "/ataraxia-demo.mp4",
      });
    }
  };

  const handleOverlayPlay = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play().catch(() => {
        // Fallback: user can use native controls if browser rejects programmatic play
      });
    }
  };

  const handleRetryVideo = () => {
    setVideoError(false);
    setIsVideoPlaying(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
  };

  return (
    <div
      suppressHydrationWarning
      className="min-h-screen !bg-white !text-[#00031F] selection:bg-blue-100 antialiased"
      style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        backgroundColor: "#FFFFFF",
        color: "#00031F",
      }}
    >
      {/* ════════════════════ STICKY DARK HEADER (ZOOM HERO BAR) ════════════════════ */}
      <header
        className="sticky top-0 z-50 w-full bg-[#00031D]/95 backdrop-blur-md border-b border-white/10"
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Ataraxia home">
            <AtaraxiaLogo size={32} />
            <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">
              Ataraxia
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/login"
              prefetch
              onClick={() => trackCtaClick("Header Sign In", "/login")}
              className="px-4 py-2 text-sm font-semibold text-white/90 hover:text-white active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Sign In
            </Link>
            <Link
              href="/sop"
              prefetch
              onClick={() => trackCtaClick("Header Handoff SOP", "/sop")}
              className="inline-flex items-center justify-center h-[42px] px-4 rounded-full bg-white text-[#00031F] hover:bg-slate-100 active:scale-[0.98] text-sm font-semibold transition-all whitespace-nowrap"
            >
              Handoff SOP
            </Link>
            <Link
              href="/login"
              prefetch
              onClick={() => trackCtaClick("Header Get Vault Access", "/login")}
              className="inline-flex items-center justify-center h-[42px] px-5 rounded-full bg-[#0B5CFF] hover:bg-[#094CD6] active:scale-[0.98] text-white text-sm font-semibold transition-all whitespace-nowrap"
            >
              Get Vault Access
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 -mr-2 text-white/80 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#00031D] border-t border-white/10 px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-base font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-lg"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
              <Link
                href="/login"
                prefetch
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackCtaClick("Mobile Sign In", "/login");
                }}
                className="block text-center py-2.5 text-sm font-semibold text-white hover:bg-white/5 active:scale-[0.98] rounded-lg transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/sop"
                prefetch
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackCtaClick("Mobile Handoff SOP", "/sop");
                }}
                className="block text-center py-2.5 rounded-full bg-white text-[#00031F] active:scale-[0.98] text-sm font-semibold transition-all"
              >
                Chatter Shift Handoff SOP
              </Link>
              <Link
                href="/login"
                prefetch
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackCtaClick("Mobile Get Vault Access", "/login");
                }}
                className="block text-center py-2.5 rounded-full bg-[#0B5CFF] text-white active:scale-[0.98] text-sm font-semibold transition-all"
              >
                Get Vault Access
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ════════════════════ RICH BLUE HERO + 5-CARD STRIP (ZOOM REFERENCE) ════════════════════ */}
        <section
          className="w-full pt-8 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8"
          style={{
            backgroundColor: "#00031D",
            backgroundImage:
              "radial-gradient(220% 130% at 50% 100%, #FFFFFF 0%, #FFFFFF 4%, #C5D2FF 12%, #4C7AF5 26%, #163BA6 48%, #00031D 76%, #00031D 100%)",
          }}
        >
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-10 sm:gap-12">
            {/* Slim frosted announcement bar */}
            <div className="w-full max-w-5xl rounded-xl bg-white/10 border border-white/15 backdrop-blur-md px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-center">
              <span className="text-sm sm:text-[15px] font-medium text-white">
                Shift Continuity Playbook: Download the Chatter Shift Handoff SOP + unlock free Memory Vault access.
              </span>
              <Link
                href="/sop"
                prefetch
                onClick={() => trackCtaClick("Announcement Get Handoff SOP", "/sop")}
                className="inline-flex items-center justify-center h-8 px-3.5 rounded-full bg-[#0B5CFF] hover:bg-[#094CD6] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold transition-all whitespace-nowrap"
              >
                Get Handoff SOP
              </Link>
            </div>

            {/* Centered editorial display hero copy */}
            <div className="max-w-3xl text-center flex flex-col items-center gap-6 pt-2">
              <h1
                className="text-4xl sm:text-5xl lg:text-[58px] font-medium leading-[1.12] tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Newsreader', Georgia, serif" }}
              >
                Never lose a VIP buyer
                <br className="hidden sm:inline" /> when chatter shifts change
              </h1>
              <p className="text-base sm:text-lg lg:text-[19px] leading-relaxed text-slate-200 max-w-2xl">
                Stop relying on human memory across shifts. Ataraxia syncs every buyer cue into a shared Memory Vault so every incoming chatter starts with full context.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
                <Link
                  href="/login"
                  prefetch
                  onClick={() => trackCtaClick("Hero Get Vault Access", "/login")}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-xl bg-[#00053D] hover:bg-[#081259] active:scale-[0.98] border border-white/20 text-white text-base font-semibold transition-all whitespace-nowrap"
                >
                  Get Vault Access
                </Link>
                <a
                  href="#Demo"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-xl bg-white hover:bg-slate-100 active:scale-[0.98] text-[#00031F] text-base font-semibold transition-all whitespace-nowrap"
                >
                  <Play className="w-4 h-4 text-[#0B5CFF] fill-[#0B5CFF]" aria-hidden="true" />
                  Watch Demo
                </a>
              </div>
            </div>

            {/* Horizontal 5-Card Feature/Preview Strip (2 human photos here) */}
            <div className="w-full max-w-[1320px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
              {/* Card 1: Memory Vault (Clean UI Card) */}
              <div className="h-[340px] rounded-[22px] bg-[#0B5CFF] border border-white/20 shadow-xl shadow-[#00031F]/15 p-3.5 flex flex-col overflow-hidden">
                <div className="flex items-center gap-2 px-1 pb-3 text-white">
                  <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-base font-bold">Memory Vault</span>
                </div>
                <div className="flex-1 rounded-2xl bg-white p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#00031F]">Jake K. · VIP</span>
                    <span className="text-xs font-bold text-[#0B5CFF]">$2,847</span>
                  </div>
                  <div className="rounded-xl bg-[#F3F8FF] p-2.5 space-y-1">
                    <p className="text-[11px] font-bold tracking-wide text-[#0B5CFF]">SAVED PREFERENCES</p>
                    <p className="text-[13px] leading-snug text-slate-700">
                      Casual morning check-ins; custom gym video bundle
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 space-y-1">
                    <p className="text-[11px] font-bold tracking-wide text-slate-600">LAST SHIFT NOTE</p>
                    <p className="text-[13px] leading-snug text-slate-700">
                      Asked about weekend bundle pricing
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Shift Handoff (Clean Dark UI Card) */}
              <div className="h-[340px] rounded-[22px] bg-[#0A194E] border border-white/15 shadow-xl shadow-[#00031F]/15 p-4 flex flex-col gap-4 overflow-hidden">
                <div className="flex items-center gap-2 text-white">
                  <Repeat className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                  <span className="text-base font-bold">Shift Handoff</span>
                </div>
                <div className="rounded-full bg-white px-3.5 py-2.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#00031F]">12s incoming audit</span>
                  <span className="text-[11px] font-bold text-[#0B5CFF]">READY</span>
                </div>
                <div className="flex-1 rounded-2xl bg-white/10 border border-white/15 p-3.5 flex flex-col gap-3 text-white text-[13px]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                    <span>14 VIP threads synced</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                    <span>3 whale cues flagged</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                    <span>Tone guidelines loaded</span>
                  </div>
                </div>
              </div>

              {/* Card 3: Whale Alerts (Clean Blue/White UI Card) */}
              <div
                className="h-[340px] rounded-[22px] border border-white/20 shadow-xl shadow-[#00031F]/15 p-4 flex flex-col gap-3.5 overflow-hidden"
                style={{ background: "linear-gradient(180deg, #1E40AF 0%, #60A5FA 100%)" }}
              >
                <div className="flex items-center gap-2 text-white">
                  <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-base font-bold">Whale Alerts</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-xl font-bold text-[#00031F]">26</p>
                    <p className="text-xs text-slate-600">Top Whales</p>
                  </div>
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-xl font-bold text-[#0B5CFF]">94%</p>
                    <p className="text-xs text-slate-600">Open Rate</p>
                  </div>
                </div>
                <div className="flex-1 rounded-2xl bg-white p-3.5 flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold tracking-wider text-[#0B5CFF]">PRIORITY ALERT</span>
                  <p className="text-sm font-semibold text-[#00031F] leading-snug">
                    3 VIP buyers quiet for 48h
                  </p>
                  <p className="text-[13px] text-slate-600 leading-snug">
                    Queued for morning shift opener
                  </p>
                </div>
              </div>

              {/* Card 4: Chatter Sync (Photo 1 of 5) */}
              <div className="relative h-[340px] rounded-[22px] overflow-hidden bg-[#00031D] shadow-xl shadow-[#00031F]/15">
                <img
                  src="https://images.unsplash.com/photo-1616587226960-4a03badbe8bf?ixid=M3wxMTM3NDg1fDB8MXxzZWFyY2h8NHx8dGVhbSUyMG1lZXRpbmclMjB2aWRlbyUyMGNhbGx8ZW58MXwwfHx8MTc5NjI4NjcxNnww&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop&purist=Be5aVKFv9ho"
                  alt="Chatter team operator working at MacBook"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,3,31,0.72) 0%, rgba(0,3,31,0.08) 38%, rgba(0,3,31,0.12) 60%, rgba(0,3,31,0.9) 100%)",
                  }}
                />
                <div className="absolute top-4 left-4 right-4 flex items-center gap-2 text-white">
                  <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-base font-bold">Chatter Sync</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] font-bold tracking-wider text-blue-300 uppercase">
                    MORNING SHIFT · 06:00
                  </p>
                  <p className="text-sm font-semibold text-white">Alex M. · Context Loaded</p>
                </div>
              </div>

              {/* Card 5: Handoff SOP (Photo 2 of 5) */}
              <div className="relative h-[340px] rounded-[22px] overflow-hidden bg-[#00031D] shadow-xl shadow-[#00031F]/15 sm:col-span-2 lg:col-span-1">
                <img
                  src="https://images.unsplash.com/photo-1542330952-bffc55e812b2?ixid=M3wxMTM3NDg1fDB8MXxzZWFyY2h8MXx8d29tYW4lMjB3b3JraW5nJTIwbGFwdG9wJTIwc21pbGluZ3xlbnwxfDB8fHwxNzk2Mjg4MjkxfDA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop&purist=ITTqjS3UpoY"
                  alt="Day shift operations lead with laptop"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,3,31,0.72) 0%, rgba(0,3,31,0.08) 38%, rgba(0,3,31,0.12) 60%, rgba(0,3,31,0.9) 100%)",
                  }}
                />
                <div className="absolute top-4 left-4 right-4 flex items-center gap-2 text-white">
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-base font-bold">Handoff SOP</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] font-bold tracking-wider text-blue-300 uppercase">
                    DAY SHIFT LEAD
                  </p>
                  <p className="text-sm font-semibold text-white">Elena R. · SOP Verified</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════ #Demo: REAL 16:9 PRODUCT DEMO VIDEO SECTION ════════════════════ */}
        <section id="Demo" className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left/Main: Responsive 16:9 aspect-video player */}
            <div className="lg:col-span-7">
              <div className="rounded-[20px] bg-[#F3F8FF] border border-[#D1DEF2] p-3 sm:p-4 shadow-xl shadow-[#00031F]/5">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#00031D]">
                  {!videoError ? (
                    <>
                      <video
                        ref={videoRef}
                        className="w-full h-full object-contain"
                        controls
                        playsInline
                        preload="metadata"
                        poster="/demo-poster.svg"
                        aria-label="Ataraxia Product Demo Video"
                        onPlay={handleVideoPlay}
                        onPause={() => setIsVideoPlaying(false)}
                        onEnded={() => setIsVideoPlaying(false)}
                        onError={() => {
                          setIsVideoPlaying(false);
                          setVideoError(true);
                        }}
                      >
                        <source src="/ataraxia-demo.mp4" type="video/mp4" />
                        Your browser does not support embedded video playback.{" "}
                        <a href="/ataraxia-demo.mp4" className="underline text-blue-300">
                          Open the Ataraxia demo video directly
                        </a>
                        .
                      </video>

                      {!isVideoPlaying && (
                        <button
                          type="button"
                          onClick={handleOverlayPlay}
                          aria-label="Watch 25-sec walkthrough"
                          className="group absolute inset-0 z-10 w-full h-full flex items-center justify-center bg-slate-950/35 backdrop-blur-[2px] transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CFF] focus-visible:ring-inset cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-3.5 px-6 py-3.5 rounded-full bg-white text-[#00031F] shadow-2xl shadow-[#00031F]/40 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.03]">
                            <span className="w-10 h-10 rounded-full bg-[#0B5CFF] flex items-center justify-center shrink-0">
                              <Play
                                className="w-4 h-4 text-white fill-white ml-0.5"
                                aria-hidden="true"
                              />
                            </span>
                            <span className="text-base font-semibold tracking-tight whitespace-nowrap">
                              Watch 25-sec walkthrough
                            </span>
                          </span>
                        </button>
                      )}
                    </>
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center text-center p-6 gap-4 bg-[#00031D]"
                      role="alert"
                    >
                      <p className="text-base sm:text-lg font-semibold text-white">
                        Unable to load the embedded demo video on this network.
                      </p>
                      <p className="text-sm sm:text-base text-slate-300 max-w-md">
                        You can open the video file directly or retry playback below.
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <a
                          href="/ataraxia-demo.mp4"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#0B5CFF] hover:bg-[#094CD6] text-white text-sm font-semibold transition-colors"
                        >
                          Open Demo Video
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={handleRetryVideo}
                          className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
                        >
                          <RefreshCw className="w-4 h-4" aria-hidden="true" />
                          Retry
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: 3 Concise Feature Takeaways */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#0B5CFF]">
                PRODUCT DEMO
              </span>
              <h2
                className="text-3xl sm:text-4xl font-medium leading-[1.16] tracking-[-0.01em] text-[#00031F]"
                style={{ fontFamily: "'Newsreader', Georgia, serif" }}
              >
                One shift briefing replaces hours of chat guesswork
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-slate-700">
                See how Ataraxia turns scattered shift notes into structured buyer intelligence for every chatter on your team.
              </p>

              <div className="space-y-4 pt-1">
                {DEMO_TAKEAWAYS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F3F8FF] border border-[#D1DEF2] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#0B5CFF]" aria-hidden="true" />
                      </div>
                      <div className="space-y-0.5">
                        <h3 className="text-base font-bold text-[#00031F]">{item.title}</h3>
                        <p className="text-base text-slate-700 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/login"
                  prefetch
                  onClick={() => trackCtaClick("Demo Get Vault Access", "/login")}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#0B5CFF] hover:bg-[#094CD6] active:scale-[0.98] text-white text-base font-semibold transition-all"
                >
                  Get Vault Access
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/sop"
                  prefetch
                  onClick={() => trackCtaClick("Demo See Handoff SOP", "/sop")}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#F3F8FF] border border-[#D1DEF2] hover:bg-blue-50 active:scale-[0.98] text-[#00053D] text-base font-semibold transition-all"
                >
                  See Handoff SOP
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════ #HowItWorks: 3-CARD TRUST & WORKFLOW STRIP ════════════════════ */}
        <section
          id="HowItWorks"
          className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] border-y border-[#D1DEF2] scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#0B5CFF]">
                HOW IT WORKS
              </span>
              <h2
                className="text-3xl sm:text-[42px] font-medium leading-[1.15] tracking-[-0.01em] text-[#00031F]"
                style={{ fontFamily: "'Newsreader', Georgia, serif" }}
              >
                Three-step continuity across every chatter shift
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Built for creator agencies that refuse to lose VIP momentum when shifts hand off.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Trust Card 1: 94% Memory Retention (Graphic card, 0 photos) */}
              <div className="flex flex-col gap-4">
                <div
                  className="h-[310px] rounded-2xl p-7 flex flex-col justify-between text-white"
                  style={{ background: "linear-gradient(160deg, #0B5CFF 0%, #00053D 100%)" }}
                >
                  <div className="flex items-center gap-2 text-blue-200">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    <span className="text-xs font-bold tracking-wider uppercase">
                      MEMORY RETENTION
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p
                      className="text-5xl font-medium"
                      style={{ fontFamily: "'Newsreader', Georgia, serif" }}
                    >
                      94%
                    </p>
                    <p className="text-lg font-semibold leading-snug">
                      Buyer context preserved automatically between shifts
                    </p>
                    <p className="text-base text-slate-200 leading-relaxed">
                      Spend history, custom requests, and tone cues follow every VIP thread.
                    </p>
                  </div>
                </div>
                <a
                  href="#MemoryVault"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#0B5CFF] hover:bg-[#094CD6] text-white text-sm font-semibold transition-colors w-fit"
                >
                  Explore Memory Vault
                </a>
              </div>

              {/* Trust Card 2: 12-Second Shift Handoffs (Photo 3 of 5) */}
              <div className="flex flex-col gap-4">
                <div className="relative h-[310px] rounded-2xl overflow-hidden bg-[#00031D]">
                  <img
                    src="https://images.unsplash.com/photo-1612831455359-970e23a1e4e9?ixid=M3wxMTM3NDg1fDB8MXxzZWFyY2h8M3x8dGVhbSUyMG1lZXRpbmclMjB2aWRlbyUyMGNhbGx8ZW58MXwwfHx8MTc5NjI4NjcxNnww&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop&purist=HJgaV1qjHS0"
                    alt="Agency operator syncing chatter shift handoff"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,3,31,0.1) 25%, rgba(0,3,31,0.9) 100%)",
                    }}
                  />
                  <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
                    <span className="text-[11px] font-bold tracking-wider uppercase text-blue-300">
                      12-SECOND HANDOFFS
                    </span>
                    <p className="text-lg font-semibold text-white leading-snug">
                      Every incoming chatter opens one clear brief — zero cold starts
                    </p>
                  </div>
                </div>
                <a
                  href="#Demo"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#0B5CFF] hover:bg-[#094CD6] text-white text-sm font-semibold transition-colors w-fit"
                >
                  Watch Demo
                </a>
              </div>

              {/* Trust Card 3: Whale Segmentation Data Card (0 photos) */}
              <div className="flex flex-col gap-4">
                <div className="h-[310px] rounded-2xl p-6 bg-white border border-[#D1DEF2] flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-[#0B5CFF] uppercase">
                      WHALE SEGMENTATION
                    </span>
                    <span className="text-xs font-semibold text-slate-600">214 Active Fans</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: "Top Whales", meta: "26 · 12%", width: "24%", bar: "bg-[#0B5CFF]", text: "text-[#0B5CFF]" },
                      { label: "Repeat Regulars", meta: "96 · 45%", width: "62%", bar: "bg-blue-400", text: "text-slate-700" },
                      { label: "Cooling Alert (48h+)", meta: "39 · 18%", width: "32%", bar: "bg-[#00053D]", text: "text-[#00053D]" },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1.5">
                        <div className="flex justify-between text-sm">
                          <span className="font-semibold text-[#00031F]">{row.label}</span>
                          <span className={`font-bold ${row.text}`}>{row.meta}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div className={`h-full rounded-full ${row.bar}`} style={{ width: row.width }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-base text-slate-700 leading-snug">
                    Protect +$12K/mo by catching quiet VIPs before they churn.
                  </p>
                </div>
                <Link
                  href="/sop"
                  prefetch
                  onClick={() => trackCtaClick("Workflow Chatter SOP", "/sop")}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#0B5CFF] hover:bg-[#094CD6] active:scale-[0.98] text-white text-sm font-semibold transition-all w-fit"
                >
                  Chatter Shift Handoff SOP
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════ #MemoryVault: PRODUCT DEEP-DIVE + 2 OPERATOR STORIES ════════════════════ */}
        <section id="MemoryVault" className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* UI Window Preview (0 photos) */}
              <div className="lg:col-span-6">
                <div className="rounded-[20px] bg-white border border-[#D1DEF2] shadow-xl shadow-[#00031F]/5 overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D1DEF2] bg-[#F8FAFC]">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    </div>
                    <span className="text-xs text-slate-600 font-mono">
                      ataraxia.app / memory-vault
                    </span>
                    <span className="text-xs font-semibold text-[#0B5CFF]">SYNCED</span>
                  </div>

                  <div className="p-6 bg-[#00053D] space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#0B5CFF] text-white font-bold text-sm flex items-center justify-center shrink-0">
                          JK
                        </div>
                        <div>
                          <p className="text-base font-bold text-white leading-tight">Jake K.</p>
                          <p className="text-xs text-slate-400">VIP Tier · Last active 2h ago</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#0B5CFF]/25 border border-blue-300/40 text-[11px] font-bold tracking-wider text-blue-200">
                        TOP WHALE
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                        <p className="text-lg font-bold text-white">$2,847</p>
                        <p className="text-xs text-slate-400">Lifetime Spend</p>
                      </div>
                      <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                        <p className="text-lg font-bold text-white">94%</p>
                        <p className="text-xs text-slate-400">PPV Open Rate</p>
                      </div>
                      <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                        <p className="text-lg font-bold text-blue-300">Low Risk</p>
                        <p className="text-xs text-slate-400">Retention</p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-1.5">
                      <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        PREVIOUS SHIFT HANDOFF NOTES
                      </p>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        • Interested in custom workout video bundle ($180 quote sent)
                      </p>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        • Prefers casual morning check-ins; avoid generic mass PPV copy
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#0B5CFF]/20 border border-[#0B5CFF]/50 p-4 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-blue-300">
                        <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="text-[11px] font-bold tracking-wider uppercase">
                          SUGGESTED SHIFT OPENER
                        </span>
                      </div>
                      <p className="text-sm text-white leading-relaxed">
                        &ldquo;Hey Jake — wrapped filming that gym set you asked about yesterday. Want first look before I post?&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefit copy */}
              <div className="lg:col-span-6 flex flex-col gap-5">
                <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#0B5CFF]">
                  MEMORY VAULT + WHALE SIGNALS
                </span>
                <h2
                  className="text-3xl sm:text-[42px] font-medium leading-[1.15] tracking-[-0.01em] text-[#00031F]"
                  style={{ fontFamily: "'Newsreader', Georgia, serif" }}
                >
                  Give every chatter the memory of your best closer
                </h2>
                <p className="text-base sm:text-[17px] leading-relaxed text-slate-700">
                  Instead of relying on messy spreadsheets or shift messages, Memory Vault gives every operator instant visibility into who the fan is, what they buy, and how to reply next.
                </p>
                <ul className="space-y-3">
                  {[
                    "Live buyer profile card inside your chatter workflow",
                    "Automatic whale segmentation and churn-risk alerts",
                    "On-brand DM openers tailored to each creator voice",
                    "Full shift accountability across every creator account",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-base text-[#00031F]">
                      <Check className="w-5 h-5 text-[#0B5CFF] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    href="/login"
                    prefetch
                    onClick={() => trackCtaClick("MemoryVault Get Vault Access", "/login")}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#0B5CFF] hover:bg-[#094CD6] active:scale-[0.98] text-white text-base font-semibold transition-all"
                  >
                    Get Vault Access
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* 2 Verified Operator Outcome Cards (Photos 4 & 5 of 5 total) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F3F8FF] border border-[#D1DEF2] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="https://images.unsplash.com/photo-1701704448270-5ee484db6af4?ixid=M3wxMTM3NDg1fDB8MXxzZWFyY2h8Mnx8b2ZmaWNlJTIwd29ya2VyJTIwaGVhZHNldCUyMGxhcHRvcHxlbnwxfDJ8fHwxNzk2Mjg2NzEyfDA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop&purist=FZHD4Ia9yCw"
                  alt="Marcus T. Managing Partner"
                  loading="lazy"
                  className="w-20 h-20 rounded-xl object-cover object-top shrink-0"
                />
                <div className="space-y-1.5">
                  <p className="text-base text-[#00031F] leading-relaxed">
                    &ldquo;We stopped losing $12K a month to botched shift handoffs. Every chatter picks up warm.&rdquo;
                  </p>
                  <p className="text-sm font-semibold text-slate-600">
                    Marcus T. · Managing Partner, 14 Chatters
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F3F8FF] border border-[#D1DEF2] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="https://images.unsplash.com/photo-1604933762021-54a5858c9832?ixid=M3wxMTM3NDg1fDB8MXxzZWFyY2h8M3x8d29tYW4lMjB3b3JraW5nJTIwbGFwdG9wJTIwc21pbGluZ3xlbnwxfDB8fHwxNzk2Mjg4MjkxfDA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop&purist=HA-0i0E7sq4"
                  alt="Chloe K. Operations Lead"
                  loading="lazy"
                  className="w-20 h-20 rounded-xl object-cover object-top shrink-0"
                />
                <div className="space-y-1.5">
                  <p className="text-base text-[#00031F] leading-relaxed">
                    &ldquo;Our VIP renewal rate jumped 23% in 60 days once Memory Vault standardized every shift.&rdquo;
                  </p>
                  <p className="text-sm font-semibold text-slate-600">
                    Chloe K. · Operations Lead, 8 Creators
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════ #faq: INTERACTIVE ACCORDION ════════════════════ */}
        <section id="faq" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#D1DEF2] scroll-mt-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <div className="text-center space-y-3">
              <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#0B5CFF]">
                FAQ
              </span>
              <h2
                className="text-3xl sm:text-4xl font-medium text-[#00031F]"
                style={{ fontFamily: "'Newsreader', Georgia, serif" }}
              >
                Frequently asked questions
              </h2>
              <p className="text-base text-slate-700">
                Everything agency leads ask before rolling out Memory Vault across chatter shifts.
              </p>
            </div>

            <div className="divide-y divide-[#D1DEF2] border-y border-[#D1DEF2]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CFF] rounded"
                    >
                      <span className="text-[17px] font-semibold text-[#00031F]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-base text-slate-700 leading-relaxed">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════════════════════ BOTTOM CONVERSION CTA ════════════════════ */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2
              className="text-3xl sm:text-5xl font-medium leading-[1.12] tracking-[-0.01em] text-[#00031F]"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              See what Ataraxia can protect on your next chatter shift
            </h2>
            <p className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
              Start free with shared Memory Vault access or grab the Chatter Shift Handoff SOP used by multi-creator agencies.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/login"
                prefetch
                onClick={() => trackCtaClick("Bottom Get Vault Access", "/login")}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-xl bg-[#0B5CFF] hover:bg-[#094CD6] active:scale-[0.98] text-white text-base font-semibold transition-all whitespace-nowrap"
              >
                Get Vault Access
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/sop"
                prefetch
                onClick={() => trackCtaClick("Bottom Chatter Shift Handoff SOP", "/sop")}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#F3F8FF] border border-[#D1DEF2] hover:bg-blue-50 active:scale-[0.98] text-[#00053D] text-base font-semibold transition-all whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-[#0B5CFF]" aria-hidden="true" />
                Chatter Shift Handoff SOP
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
