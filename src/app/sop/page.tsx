"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Loader2 } from "lucide-react";
import { AtaraxiaLogo } from "@/components/AtaraxiaLogo";
import { Footer } from "@/components/Footer";

const SOP_STEPS = [
  {
    step: "STEP 01",
    title: "Snapshot Active VIPs",
    desc: "Sync spend history, custom promises, and tone tags in Memory Vault before clock-out.",
  },
  {
    step: "STEP 02",
    title: "Flag Cooling Whales",
    desc: "Mark high-LTV buyers showing 48h+ silence for priority follow-up on the next shift.",
  },
  {
    step: "STEP 03",
    title: "Queue Shift Openers",
    desc: "Leave tone-matched follow-up hooks ready inside Memory Vault so the incoming chatter never starts cold.",
  },
  {
    step: "STEP 04",
    title: "12-Second Incoming Audit",
    desc: "Incoming chatter verifies every flagged VIP card before sending a single DM.",
  },
] as const;

export default function SopPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    router.prefetch("/login");
    router.prefetch("/");
  }, [router]);

  const trackSopNav = (label: string, destination: string) => {
    try {
      posthog.capture("sop_cta_clicked", { label, destination });
    } catch {
      // Non-blocking
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Chatter Shift Handoff SOP Request",
          email: email.trim(),
          message: "Requested Chatter Shift Handoff SOP + Memory Vault Starter Access",
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setEmail("");
        posthog.capture("lead_magnet_submitted", {
          source: "sop_page",
          asset: "chatter_shift_handoff_sop",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col !bg-white !text-[#00031F] antialiased"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
    >
      <header className="sticky top-0 z-40 w-full bg-[#00031D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <Link href="/" prefetch className="inline-flex items-center gap-2.5 shrink-0 active:scale-[0.98] transition-transform">
            <AtaraxiaLogo size={32} />
            <span className="text-xl font-bold tracking-tight text-white">Ataraxia</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              prefetch
              onClick={() => trackSopNav("Sign In", "/login")}
              className="text-sm font-semibold text-white/90 hover:text-white px-4 py-2 whitespace-nowrap active:scale-[0.98] transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/login"
              prefetch
              onClick={() => trackSopNav("Get Vault Access", "/login")}
              className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#0B5CFF] hover:bg-[#094CD6] text-white text-sm font-semibold active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Get Vault Access
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B5CFF] hover:text-[#094CD6] transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Ataraxia
            </Link>
            <p className="text-xs font-bold tracking-[0.08em] uppercase text-[#0B5CFF] mb-3">
              OPERATOR PLAYBOOK
            </p>
            <h1
              className="text-4xl sm:text-5xl font-medium tracking-tight text-[#00031F] mb-4"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              Chatter Shift Handoff SOP
            </h1>
            <p className="text-lg text-slate-700 leading-relaxed max-w-2xl">
              The exact 4-step handoff standard used by high-volume creator agencies to eliminate cold starts and protect VIP buyer continuity across every shift change.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SOP_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#F3F8FF] border border-[#D1DEF2] p-6 flex flex-col gap-2.5"
              >
                <span className="text-xs font-bold tracking-wider text-[#0B5CFF]">{item.step}</span>
                <h2 className="text-lg font-bold text-[#00031F]">{item.title}</h2>
                <p className="text-base text-slate-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#F3F8FF] border border-[#D1DEF2] p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-md">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B5CFF]">
                <FileText className="w-4 h-4" />
                <span>Free SOP + Vault Starter</span>
              </div>
              <h2 className="text-xl font-bold text-[#00031F]">
                Send the printable SOP + unlock Memory Vault
              </h2>
              <p className="text-base text-slate-700">
                Enter your work email for instant delivery, or jump straight into your workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:min-w-[420px]">
              <label htmlFor="sop-email" className="sr-only">
                Work email
              </label>
              <input
                id="sop-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="ops@youragency.com"
                className="flex-1 min-h-[48px] px-4 rounded-xl border border-[#D1DEF2] bg-white text-base text-[#00031F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B5CFF]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="min-h-[48px] px-6 rounded-xl bg-[#0B5CFF] hover:bg-[#094CD6] text-white text-base font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send SOP
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {status === "success" && (
            <div className="rounded-xl bg-[#F3F8FF] border border-[#0B5CFF]/30 px-5 py-4 flex flex-wrap items-center justify-between gap-4" role="status">
              <div className="flex items-center gap-2.5 text-[#00031F] font-medium">
                <CheckCircle2 className="w-5 h-5 text-[#0B5CFF] shrink-0" />
                <span>Sent — check your inbox for the Chatter Shift Handoff SOP.</span>
              </div>
              <Link
                href="/login"
                prefetch
                onClick={() => trackSopNav("Continue to Get Vault Access", "/login")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B5CFF] hover:underline active:scale-[0.98] transition-transform"
              >
                Continue to Get Vault Access <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {status === "error" && (
            <p className="text-sm font-semibold text-red-600" role="alert">
              Could not send right now. Please try again or continue directly to{" "}
              <Link href="/login" className="underline">
                Get Vault Access
              </Link>
              .
            </p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
