"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Brain,
  Users,
  TrendingUp,
  Shield,
  Zap,
  AlertTriangle,
  Clock,
  Eye,
  ArrowUpRight,
  ChevronRight,
  RefreshCw,
  UserCheck,
  FileText,
  BarChart3,
  Lock,
  Mail,
  Loader2,
  Menu,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";

/* ─────────────────────────── DESIGN TOKENS ─────────────────────────── */
// Zoom-inspired light enterprise palette
// Primary: #2563EB (cobalt blue)  
// Ink: #0F172A (deep slate)       Muted ink: #475569
// Surface: #FFFFFF / #F8FAFC      Border: #E2E8F0
// Background accent: #F1F5F9

/* ─────────────────────────── SECTION DATA ─────────────────────────── */

const NAV_LINKS = [
  { label: "Memory Vault", href: "#vault" },
  { label: "Shift Handoffs", href: "#handoff" },
  { label: "Signals", href: "#signals" },
  { label: "Handoff SOP", href: "#handoff" },
] as const;

const HERO_CARDS = [
  {
    icon: Brain,
    title: "Memory Vault",
    description: "Instant buyer history, traits, and spend context — always available.",
  },
  {
    icon: Users,
    title: "Shift Handoffs",
    description: "Clean context transfer between chatter shifts with one click.",
  },
  {
    icon: UserCheck,
    title: "VIP Fan Profiles",
    description: "Whale spend, open rates, and buying triggers at a glance.",
  },
  {
    icon: FileText,
    title: "Handoff SOP",
    description: "Structured shift checklist and operating rules for every team.",
  },
  {
    icon: Zap,
    title: "Ataraxia AI",
    description: "Context-aware reply suggestions and retention prompts.",
  },
] as const;

const PAIN_POINTS = [
  {
    icon: AlertTriangle,
    title: "Forgotten Buyer Cues",
    description:
      "New chatters start cold. Past purchase signals, preferences, and personal details vanish between shifts.",
    stat: "68%",
    statLabel: "of VIPs go cold after a bad handoff",
  },
  {
    icon: Clock,
    title: "Broken Shift Continuity",
    description:
      "Shift notes get lost in Telegram threads. Context from the previous chatter never reaches the next one.",
    stat: "3.2x",
    statLabel: "more churn from inconsistent handoffs",
  },
  {
    icon: Eye,
    title: "Missed Whale Signals",
    description:
      "High-spend buyers send buying signals that go unnoticed. By the time anyone notices, momentum is gone.",
    stat: "$4,200",
    statLabel: "avg. revenue lost per missed whale signal",
  },
] as const;

const TESTIMONIALS = [
  {
    quote:
      "We lost $12K in a single month from botched handoffs. Ataraxia made that impossible. Every chatter now picks up exactly where the last one left off.",
    name: "J. Rivera",
    role: "Agency Owner · 8 creators",
  },
  {
    quote:
      "The Memory Vault changed everything. Our VIP renewal rate jumped 23% in the first 60 days because chatters finally had real context.",
    name: "M. Chen",
    role: "Operations Lead · Top 0.5% agency",
  },
  {
    quote:
      "Clean, fast, no fluff. It's the first tool I've used that actually feels built for how agencies operate — not how developers think we should.",
    name: "S. Okonkwo",
    role: "Managing Partner · 14 chatters",
  },
] as const;

/* ─────────────────────────── COMPONENT ─────────────────────────── */

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadStatus, setLeadStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const leadInputRef = useRef<HTMLInputElement>(null);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim()) return;

    setLeadStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Lead Magnet Signup",
          email: leadEmail,
          message: "Requested: Chatter Shift Handoff SOP + Memory Vault Access",
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLeadStatus("success");
        setLeadEmail("");
        // Track lead magnet conversion
        if (typeof window !== "undefined" && (window as any).posthog) {
          (window as any).posthog.capture("lead_magnet_submitted", {
            source: "landing_page",
            asset: "handoff_sop_vault_access",
          });
        }
      } else {
        setLeadStatus("error");
      }
    } catch {
      setLeadStatus("error");
    }
  };

  return (
    <div
      suppressHydrationWarning
      className="min-h-screen !bg-white !text-slate-900 selection:bg-blue-100 antialiased"
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", backgroundColor: '#ffffff', color: '#0f172a' }}
    >
      {/* ════════════════════ STICKY DARK HEADER ════════════════════ */}
      <nav
        className="fixed top-0 inset-x-0 z-50"
        role="navigation"
        aria-label="Main navigation"
        style={{ backgroundColor: '#090D2E' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Ataraxia home">
            <div className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold text-lg">
              Ω
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Ataraxia
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-white/70 hover:text-white transition-colors px-3 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/login"
              className="bg-[#0B5CFF] hover:bg-[#094CD6] active:bg-[#0840B8] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Get Free Access
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 -mr-2 text-white/70 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 px-4 py-4 space-y-1" style={{ backgroundColor: '#090D2E' }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-3 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <Link
                href="/login"
                className="block text-center text-sm font-medium text-white/80 px-3 py-2.5 hover:bg-white/5 rounded-lg"
              >
                Sign In
              </Link>
              <Link
                href="/login"
                className="block text-center bg-[#0B5CFF] text-white text-sm font-semibold px-5 py-2.5 rounded-full"
              >
                Get Free Access
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* ════════════════════ ANNOUNCEMENT BANNER ════════════════════ */}
      <div className="fixed top-[72px] inset-x-0 z-40 hidden md:block" style={{ backgroundColor: 'rgba(14, 27, 77, 0.6)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center h-[46px] gap-3">
          <span className="text-sm text-white/80">
            Get the Chatter Shift Handoff SOP + free Memory Vault access
          </span>
          <a
            href="#vault"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white px-4 py-1.5 rounded-full transition-colors"
            style={{ background: 'linear-gradient(90deg, #0B5CFF 0%, #6366F1 100%)' }}
          >
            Explore Vault
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      <main>
        {/* ════════════════════ HERO SECTION — ZOOM STYLE ════════════════════ */}
        <section
          className="relative overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #090D2E 0%, #0E1E55 30%, #1E3A8A 60%, #4F6ADB 80%, #8097F2 95%, #B8C5F8 100%)',
            paddingTop: 'calc(72px + 46px)',
          }}
        >
          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 sm:pt-24 pb-32 sm:pb-44">
            {/* Headline — serif display */}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.12] tracking-tight text-white mb-6"
              style={{ fontFamily: "'Playfair Display', 'Instrument Serif', Georgia, serif", fontWeight: 700 }}
            >
              Stop losing revenue to<br className="hidden sm:block" />
              forgotten fan context
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
              Ataraxia replaces human memory with an automated Memory Vault — so every chatter shift starts with full buyer context, not a blank slate.
            </p>

            {/* Dual CTA buttons — Zoom style */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                style={{ backgroundColor: '#00031F' }}
              >
                Get Free Vault Access
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#handoff"
                className="inline-flex items-center gap-2 bg-white text-[#00031F] font-semibold px-7 py-3.5 rounded-xl text-base transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                See Handoff SOP
              </a>
            </div>
          </div>

          {/* ═══ 5-Column Feature Strip ═══ */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mb-24">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {HERO_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl bg-white shadow-xl shadow-slate-900/10 overflow-hidden p-5 flex flex-col min-h-[200px]"
                  >
                    {/* Icon + Title row */}
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-5 h-5 text-[#0B5CFF] shrink-0" />
                      <h3 className="text-sm font-bold text-slate-900 leading-tight">
                        {card.title}
                      </h3>
                    </div>
                    {/* Description */}
                    <p className="text-xs text-slate-500 leading-relaxed flex-1">
                      {card.description}
                    </p>
                    {/* Mini visual element — subtle */}
                    <div className="mt-4 rounded-lg bg-slate-50 border border-slate-100 h-16" aria-hidden="true">
                      <div className="h-full w-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-slate-200" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Spacer to offset the overlapping cards */}
        <div className="h-28 bg-white" aria-hidden="true" />

        {/* ════════════════════ PROBLEM / LOSS AVERSION STRIP ════════════════════ */}
        <section className="w-full bg-slate-50 border-y border-slate-200/60 py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold mb-3">
                The cost of human memory
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 max-w-2xl mx-auto">
                What happens when chatters rely on memory
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PAIN_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 hover:border-slate-300 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-red-500" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {point.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-5">
                      {point.description}
                    </p>
                    <div className="pt-4 border-t border-slate-100">
                      <p className="text-2xl font-extrabold text-slate-900">
                        {point.stat}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {point.statLabel}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════════════════════ FEATURE 1: MEMORY VAULT ════════════════════ */}
        <section id="vault" className="w-full py-20 sm:py-28 bg-white scroll-mt-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Text */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-5">
                  <Brain className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-700">
                    Memory Vault
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-5">
                  Every buyer detail, remembered automatically
                </h2>
                <p className="text-base sm:text-lg text-slate-500 leading-relaxed mb-8 max-w-lg">
                  Spending habits, content preferences, personal traits, and conversation history — stored and surfaced instantly. New chatters get full context in seconds, not hours.
                </p>
                <ul className="space-y-3">
                  {[
                    "Full VIP spend history and preferences at a glance",
                    "AI-tagged personality traits and buying triggers",
                    "Auto-generated conversation openers from past context",
                    "Zero manual data entry — captures everything passively",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual — Bento card grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 rounded-2xl bg-slate-900 p-5 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                      MR
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Mike R.</p>
                      <p className="text-[11px] text-slate-400">
                        VIP · $4,200 lifetime value
                      </p>
                    </div>
                    <div className="ml-auto px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/25">
                      <span className="text-[10px] font-bold text-amber-400">
                        WHALE
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Sports fan", "High tipper", "Night owl", "Prefers voice notes"].map(
                      (t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10px] text-slate-400 font-medium"
                        >
                          {t}
                        </span>
                      )
                    )}
                  </div>
                </div>
                <div className="rounded-2xl bg-blue-50 border border-blue-100 p-5">
                  <BarChart3 className="w-5 h-5 text-blue-600 mb-3" />
                  <p className="text-2xl font-extrabold text-slate-900">94%</p>
                  <p className="text-xs text-slate-500 mt-0.5">Context retention</p>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <RefreshCw className="w-5 h-5 text-slate-600 mb-3" />
                  <p className="text-2xl font-extrabold text-slate-900">12s</p>
                  <p className="text-xs text-slate-500 mt-0.5">Avg. handoff time</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════ FEATURE 2: SHIFT HANDOFFS ════════════════════ */}
        <section id="handoff" className="w-full py-20 sm:py-28 bg-slate-50 border-y border-slate-200/60 scroll-mt-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Visual — SOP timeline */}
              <div className="order-2 lg:order-1">
                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-0">
                  <div className="flex items-center gap-2 mb-6">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold text-slate-900 tracking-wide uppercase">
                      Chatter Shift Handoff SOP
                    </span>
                  </div>
                  {[
                    {
                      step: "01",
                      title: "Review Active Conversations",
                      desc: "Pull up Memory Vault context for all active VIPs",
                      status: "done",
                    },
                    {
                      step: "02",
                      title: "Flag Priority Buyers",
                      desc: "Mark whales and at-risk fans for the incoming chatter",
                      status: "done",
                    },
                    {
                      step: "03",
                      title: "Transfer Shift Notes",
                      desc: "One-click structured handoff with full context sync",
                      status: "active",
                    },
                    {
                      step: "04",
                      title: "Confirm Continuity",
                      desc: "New chatter verifies context before engaging",
                      status: "pending",
                    },
                  ].map((item, i) => (
                    <div key={item.step} className="flex gap-4 relative">
                      {/* Timeline line */}
                      {i < 3 && (
                        <div
                          className="absolute left-[15px] top-[32px] w-px h-[calc(100%-16px)] bg-slate-200"
                          aria-hidden="true"
                        />
                      )}
                      {/* Step circle */}
                      <div
                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                          item.status === "done"
                            ? "bg-blue-600 text-white"
                            : item.status === "active"
                            ? "bg-blue-100 text-blue-600 ring-2 ring-blue-600"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {item.status === "done" ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          item.step
                        )}
                      </div>
                      {/* Content */}
                      <div className="pb-7">
                        <p
                          className={`text-sm font-semibold ${
                            item.status === "pending"
                              ? "text-slate-400"
                              : "text-slate-900"
                          }`}
                        >
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Text */}
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-5">
                  <Users className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-700">
                    Shift Handoffs & SOPs
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-5">
                  Seamless continuity across every chatter shift
                </h2>
                <p className="text-base sm:text-lg text-slate-500 leading-relaxed mb-8 max-w-lg">
                  Structured handoff protocols replace chaotic Telegram threads. Every incoming chatter starts with the full picture — no guesswork, no cold starts.
                </p>
                <ul className="space-y-3">
                  {[
                    "One-click shift handoff with structured context transfer",
                    "Built-in SOP templates for consistent operations",
                    "Priority buyer flags automatically carry across shifts",
                    "Full audit trail of every handoff for accountability",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════ FEATURE 3: REVENUE SIGNALS ════════════════════ */}
        <section id="signals" className="w-full py-20 sm:py-28 bg-white scroll-mt-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Text */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-5">
                  <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-700">
                    Revenue & Retention Signals
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-5">
                  Spot cooling buyers before momentum drops
                </h2>
                <p className="text-base sm:text-lg text-slate-500 leading-relaxed mb-8 max-w-lg">
                  Real-time alerts surface at-risk whales, buying signals, and engagement drops — so you can act while the window is still open.
                </p>
                <ul className="space-y-3">
                  {[
                    "Whale identification with spend-based segmentation",
                    "Churn risk scoring across your entire fan base",
                    "Buying signal detection from conversation patterns",
                    "Actionable alerts — not just dashboards",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual — Signal cards */}
              <div className="space-y-3">
                {/* Segment breakdown */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
                      Fan Segments
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      214 fans
                    </span>
                  </div>
                  {[
                    { label: "Whales", pct: 12, count: 26, color: "bg-blue-600" },
                    { label: "Regulars", pct: 45, count: 96, color: "bg-blue-300" },
                    { label: "At Risk", pct: 18, count: 39, color: "bg-amber-400" },
                    { label: "New", pct: 25, count: 53, color: "bg-slate-300" },
                  ].map((seg) => (
                    <div key={seg.label} className="mb-3 last:mb-0">
                      <div className="flex justify-between items-center text-xs mb-1">
                        <span className="text-slate-600 font-medium">
                          {seg.label}
                        </span>
                        <span className="text-slate-900 font-semibold font-mono">
                          {seg.count}{" "}
                          <span className="text-slate-400">· {seg.pct}%</span>
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${seg.color}`}
                          style={{ width: `${seg.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Alert card */}
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      3 whales flagged with retention alerts
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Engagement dropped 40%+ in the last 7 days. Action recommended.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════ TESTIMONIALS ════════════════════ */}
        <section className="w-full py-20 sm:py-24 bg-slate-50 border-y border-slate-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold mb-3">
                Trusted by operators
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                What agency teams are saying
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-amber-400 fill-current"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-sm sm:text-base leading-relaxed text-slate-700 mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════ LEAD MAGNET / SIGNUP SECTION ════════════════════ */}
        <section className="w-full py-20 sm:py-28 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6">
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-xs font-semibold text-blue-700">
                Free Resource
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              Get the Chatter Shift Handoff SOP
            </h2>
            <p className="text-base sm:text-lg text-slate-500 leading-relaxed mb-10 max-w-xl mx-auto">
              The exact handoff protocol used by top agencies to eliminate context loss between shifts — plus free Memory Vault access.
            </p>

            <form
              onSubmit={handleLeadSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-lg mx-auto"
            >
              <label htmlFor="lead-email" className="sr-only">
                Your work email
              </label>
              <input
                ref={leadInputRef}
                id="lead-email"
                type="email"
                required
                value={leadEmail}
                onChange={(e) => {
                  setLeadEmail(e.target.value);
                  if (leadStatus === "error") setLeadStatus("idle");
                }}
                placeholder="Your work email"
                className="flex-1 bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-colors min-h-[48px]"
                aria-describedby="lead-status"
              />
              <button
                type="submit"
                disabled={leadStatus === "loading"}
                className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors shadow-sm shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-[48px] min-w-[160px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                {leadStatus === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Get Free Access
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Status messages */}
            <div id="lead-status" className="mt-4 min-h-[24px]" aria-live="polite">
              {leadStatus === "success" && (
                <p className="text-sm font-medium text-blue-600">
                  Check your inbox — your SOP and Vault access are on the way.
                </p>
              )}
              {leadStatus === "error" && (
                <p className="text-sm font-medium text-red-600">
                  Something went wrong. Please try again.
                </p>
              )}
            </div>

            <p className="text-xs text-slate-400 mt-6">
              No credit card required · Instant access · Unsubscribe anytime
            </p>
          </div>
        </section>

        {/* ════════════════════ FINAL CTA ════════════════════ */}
        <section className="w-full py-20 sm:py-24 bg-slate-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Ready to stop losing revenue to memory gaps?
            </h2>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-8 max-w-xl mx-auto">
              Join the agencies that replaced guesswork with structured fan intelligence. Start free — no credit card, no commitment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-lg text-base transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                Start Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#vault"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors rounded px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                Explore Memory Vault
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ════════════════════ FOOTER ════════════════════ */}
      <Footer />
    </div>
  );
}
