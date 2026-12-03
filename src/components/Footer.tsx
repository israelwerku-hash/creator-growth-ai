"use client";

import React from "react";
import Link from "next/link";
import posthog from "posthog-js";
import { AtaraxiaLogo } from "@/components/AtaraxiaLogo";

function trackFooterClick(label: string, destination: string) {
  try {
    posthog.capture("footer_link_clicked", { label, destination });
  } catch {
    // Non-blocking: never delay navigation
  }
}

export function Footer() {
  return (
    <footer className="bg-[#00031F] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2 space-y-4">
            <Link href="/" prefetch className="inline-flex items-center gap-2.5 active:scale-[0.98] transition-transform">
              <AtaraxiaLogo size={32} />
              <span className="text-lg font-bold text-white tracking-tight">
                Ataraxia
              </span>
            </Link>
            <p className="text-slate-300 text-base max-w-sm leading-relaxed">
              Chat-operations intelligence for creator agencies. Shared Memory
              Vault, structured shift handoffs, and whale retention signals.
            </p>
            <p className="text-slate-500 text-xs leading-relaxed max-w-sm">
              Our order process is conducted by our online reseller Whop.com.
              Whop.com is the Merchant of Record for all our orders. Whop
              provides all customer service inquiries and returns.
            </p>
          </div>

          {/* Platform */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">Platform</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#HowItWorks" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#Demo" className="hover:text-white transition-colors">
                  Product Demo
                </Link>
              </li>
              <li>
                <Link href="/#MemoryVault" className="hover:text-white transition-colors">
                  Memory Vault
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">Resources</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  href="/sop"
                  prefetch
                  onClick={() => trackFooterClick("Chatter Shift Handoff SOP", "/sop")}
                  className="inline-block hover:text-white active:scale-[0.98] transition-all"
                >
                  Chatter Shift Handoff SOP
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  prefetch
                  onClick={() => trackFooterClick("Get Vault Access", "/login")}
                  className="inline-block hover:text-white active:scale-[0.98] transition-all"
                >
                  Get Vault Access
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  prefetch
                  onClick={() => trackFooterClick("Sign In", "/login")}
                  className="inline-block hover:text-white active:scale-[0.98] transition-all"
                >
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">Legal &amp; Support</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <a
                  href="mailto:israelwerku@gmail.com"
                  className="hover:text-white transition-colors break-words"
                >
                  israelwerku@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-2">
          <p>© {new Date().getFullYear()} Ataraxia. All rights reserved.</p>
          <p>Not affiliated with OnlyFans or Fenix International Limited.</p>
        </div>
      </div>
    </footer>
  );
}
