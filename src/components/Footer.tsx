import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand column */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold text-lg">
                Ω
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Ataraxia
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              The structured CRM for creator agencies. Eliminate chatter handoff
              chaos, protect VIP revenue, and scale operations with automated
              fan context retention.
            </p>
            <p className="text-slate-600 text-xs mt-4">
              Our order process is conducted by our online reseller Whop.com.
              Whop.com is the Merchant of Record for all our orders. Whop
              provides all customer service inquiries and returns.
            </p>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">Legal</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="hover:text-white transition-colors"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">Support</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href="mailto:israelwerku@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="mailto:israelwerku@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  israelwerku@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>© {new Date().getFullYear()} Ataraxia. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Not affiliated with OnlyFans or Fenix International Limited.
          </p>
        </div>
      </div>
    </footer>
  );
}
