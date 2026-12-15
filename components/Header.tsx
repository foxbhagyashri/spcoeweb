"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { COLLEGE_INFO, TICKER_UPDATES } from "@/lib/spcoe-data";
import { PhoneIcon, MailIcon, MenuIcon, CloseIcon } from "./Icons";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Notices", href: "#notices" },
  { label: "Placements", href: "#placements" },
  { label: "Campus Life", href: "#facilities" },
  { label: "Contact", href: "#enquiry" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header id="top" className="sticky top-0 z-50 w-full shadow-md">
      {/* Top Utility Bar */}
      <div className="bg-[#003647] text-slate-100 text-xs border-b border-cyan-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${COLLEGE_INFO.rawPhone}`}
              className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-cyan-300" />
              <span>{COLLEGE_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${COLLEGE_INFO.email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 text-cyan-300" />
              <span>{COLLEGE_INFO.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-cyan-200 font-semibold">
              Since 2009 • DTE Code: {COLLEGE_INFO.dteCode} •{" "}
              {COLLEGE_INFO.naacGrade}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] sm:text-xs">
            <a
              href="#statutory"
              className="hover:text-cyan-300 transition-colors"
            >
              IQAC / NAAC
            </a>
            <span className="text-white/25">|</span>
            <a
              href="#statutory"
              className="hover:text-cyan-300 transition-colors"
            >
              Anti-Ragging
            </a>
            <span className="text-white/25">|</span>
            <a
              href="#statutory"
              className="hover:text-cyan-300 transition-colors"
            >
              Grievance Cell
            </a>
            <span className="hidden sm:inline text-white/25">|</span>
            <a
              href="#enquiry"
              className="hidden sm:inline font-semibold text-cyan-300 hover:text-cyan-200"
            >
              CAP 2026–27
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white border-b border-cyan-900/10">
        <div className=" px-4 sm:px-6 py-2.5 flex items-center justify-between">
          {/* Official SPCOE Logo & College Name */}
          <Link href="/" className="flex items-center gap-3 group min-w-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center shrink-0 p-0.5 shadow-xs border border-cyan-700/20 group-hover:scale-105 transition-transform">
              <Image
                src="/images/spcoe-logo.png"
                alt="Sharadchandra Pawar College of Engineering Official Logo"
                width={64}
                height={64}
                priority
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#008db8] truncate">
                {COLLEGE_INFO.trustName}
              </p>
              <h1 className="font-serif text-sm sm:text-base lg:text-lg font-bold text-[#0a2e8a] leading-tight truncate">
                {COLLEGE_INFO.name}
              </h1>
              <p className="text-[11px] text-slate-600 truncate">
                {COLLEGE_INFO.locationTag} • Excellence in Education
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#008db8] hover:bg-cyan-50 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#enquiry"
              className="ml-2 px-4 py-2.5 rounded-lg bg-[#008db8] hover:bg-[#007396] text-white text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
            >
              Admission Enquiry
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-cyan-50"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-cyan-50 hover:text-[#008db8]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#enquiry"
              onClick={() => setMobileOpen(false)}
              className="block mt-2 text-center px-4 py-2.5 rounded-lg bg-[#008db8] text-white text-sm font-bold"
            >
              Admission Enquiry 2026–27
            </a>
          </div>
        )}
      </div>

      {/* Live Announcement Ticker */}
      <div className="bg-[#004b63] text-white text-xs sm:text-sm border-b border-cyan-400/30 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center">
          <span className="bg-[#0a2e8a] text-white font-bold uppercase tracking-wider text-[11px] px-3 sm:px-4 py-2 shrink-0 z-10 border-r border-cyan-400/30">
            Updates
          </span>
          <div className="overflow-hidden flex-1 py-2">
            <div className="animate-marquee gap-12 whitespace-nowrap px-4">
              {[...TICKER_UPDATES, ...TICKER_UPDATES].map((text, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2 text-slate-100"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
