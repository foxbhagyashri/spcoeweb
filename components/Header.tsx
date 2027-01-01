"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { COLLEGE_INFO, NAV_MENUS, TICKER_UPDATES } from "@/lib/spcoe-data";
import { PhoneIcon, MailIcon, MenuIcon, CloseIcon } from "./Icons";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

  return (
    <header id="top" className="sticky top-0 z-50 w-full shadow-md">
      {/* 01 Top Information Bar (#083D6F Deep Academic Blue) */}
      <div className="bg-[#05294c] text-slate-100 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-bold text-[#F7D117]">
              DTE CAP Code: {COLLEGE_INFO.dteCode}
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <a
              href={`tel:${COLLEGE_INFO.rawPhone}`}
              className="flex items-center gap-1.5 hover:text-[#F7D117] transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#F7D117]" />
              <span>{COLLEGE_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${COLLEGE_INFO.email}`}
              className="hidden md:flex items-center gap-1.5 hover:text-[#F7D117] transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 text-[#F7D117]" />
              <span>{COLLEGE_INFO.email}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs">
            <Link
              href="/info/iqac"
              className="hover:text-[#F7D117] transition-colors"
            >
              IQAC
            </Link>
            <span className="text-white/25">|</span>
            <Link
              href="/info/anti-ragging"
              className="hover:text-[#F7D117] transition-colors"
            >
              Anti-Ragging
            </Link>
            <span className="text-white/25">|</span>
            <Link
              href="/info/online-grievance-redressal"
              className="hover:text-[#F7D117] transition-colors"
            >
              Grievance Redressal
            </Link>
            <Link
              href="/#enquiry"
              className="ml-1 px-3 py-1 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>

      {/* 02 Main Navigation Bar (White with #083D6F navigation & dropdowns) */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2">
          {/* Official SPCOE Logo */}
          <Link href="/" className="flex items-center gap-2.5 group min-w-0 shrink">
            <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white flex items-center justify-center shrink-0 p-0.5 shadow-xs border border-[#083D6F]/15">
              <Image
                src="/images/spcoe-logo.png"
                alt="Sharadchandra Pawar College of Engineering Official Logo"
                width={52}
                height={52}
                priority
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0 max-w-[205px] sm:max-w-[290px] xl:max-w-[185px] 2xl:max-w-[260px]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#178BAA] truncate">
                {COLLEGE_INFO.shortName} • Since 2009
              </p>
              <p className="font-serif text-xs sm:text-[13px] xl:text-[12.5px] 2xl:text-[13.5px] font-bold text-[#083D6F] leading-snug">
                {COLLEGE_INFO.name}
              </p>
              <p className="hidden sm:block text-[10px] text-slate-500 truncate">
                {COLLEGE_INFO.locationTag} • {COLLEGE_INFO.naacGrade}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation with Dropdowns */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-0.5 shrink-0"
          >
            {NAV_MENUS.map((menu, menuIdx) => {
              const alignRight = menuIdx >= NAV_MENUS.length - 2;
              return (
                <div key={menu.label} className="relative group">
                  <Link
                    href={menu.href}
                    className="inline-flex items-center gap-0.5 px-1.5 2xl:px-2 py-2 text-[12px] 2xl:text-[13px] font-semibold text-[#083D6F] hover:text-[#0D92FF] hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>{menu.label}</span>
                    {menu.items && (
                      <svg
                        className="w-3 h-3 opacity-70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    )}
                  </Link>

                  {/* First-Level Dropdown */}
                  {menu.items && (
                    <div
                      className={`invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute ${alignRight ? "right-0" : "left-0"
                        } top-full pt-1.5 z-50 min-w-[240px]`}
                    >
                      <div className="bg-white rounded-lg shadow-xl border border-slate-200 py-1.5">
                        {menu.items.map((sub) => {
                          const isExternal = sub.href.startsWith("http");
                          const linkClass =
                            "flex items-center justify-between px-4 py-2 text-[13px] font-medium text-slate-700 hover:bg-[#083D6F] hover:text-white transition-colors";
                          const linkContent = (
                            <>
                              <span>{sub.label}</span>
                              {sub.children && (
                                <svg
                                  className="w-3.5 h-3.5 opacity-70"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={2.2}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                  />
                                </svg>
                              )}
                            </>
                          );
                          return (
                          <div key={sub.label} className="relative group/sub">
                            {isExternal ? (
                              <a
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={linkClass}
                              >
                                {linkContent}
                              </a>
                            ) : (
                              <Link href={sub.href} className={linkClass}>
                                {linkContent}
                              </Link>
                            )}

                            {/* Second-Level Flyout (Mandatory Disclosure / Statutory Committees) */}
                            {sub.children && (
                              <div className="invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 transition-all duration-150 absolute left-full top-0 pl-1 z-50 min-w-[240px]">
                                <div className="bg-white rounded-lg shadow-xl border border-slate-200 py-1.5">
                                  {sub.children.map((child) => (
                                    <Link
                                      key={child.label}
                                      href={child.href}
                                      className="block px-4 py-2 text-[13px] font-medium text-slate-700 hover:bg-[#083D6F] hover:text-white transition-colors"
                                    >
                                      {child.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

          </nav>

          {/* Mobile / Tablet Menu Toggle */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-md text-[#083D6F] hover:bg-slate-100"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Accordion Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white max-h-[75vh] overflow-y-auto px-4 py-3 space-y-1">
            {NAV_MENUS.map((menu) => (
              <div key={menu.label} className="border-b border-slate-100 pb-1">
                {menu.items ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileMenu(
                          openMobileMenu === menu.label ? null : menu.label
                        )
                      }
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-bold text-[#083D6F]"
                    >
                      <span>{menu.label}</span>
                      <span>{openMobileMenu === menu.label ? "−" : "+"}</span>
                    </button>
                    {openMobileMenu === menu.label && (
                      <div className="pl-4 pb-2 space-y-1">
                        {menu.items.map((sub) => (
                          <div key={sub.label}>
                            {sub.href.startsWith("http") ? (
                              <a
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="block px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#083D6F]"
                              >
                                {sub.label}
                              </a>
                            ) : (
                              <Link
                                href={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className="block px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#083D6F]"
                              >
                                {sub.label}
                              </Link>
                            )}
                            {sub.children && (
                              <div className="pl-4 space-y-1 border-l border-slate-200 ml-3">
                                {sub.children.map((child) => (
                                  <Link
                                    key={child.label}
                                    href={child.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-2 py-1 text-xs text-slate-600 hover:text-[#083D6F]"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={menu.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 text-sm font-bold text-[#083D6F]"
                  >
                    {menu.label}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/#enquiry"
              onClick={() => setMobileOpen(false)}
              className="block mt-3 text-center px-4 py-2.5 rounded-md bg-[#F7D117] text-[#083D6F] text-sm font-bold"
            >
              Apply Now / Admission Enquiry
            </Link>
          </div>
        )}
      </div>

      {/* 04 Important Announcements Ticker (#083D6F Deep Academic Blue) */}
      <div className="bg-[#083D6F] text-white text-xs sm:text-sm border-b border-[#F7D117]/40 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center">
          <span className="bg-[#F7D117] text-[#083D6F] font-extrabold uppercase tracking-wider text-[11px] px-3 sm:px-4 py-2 shrink-0 z-10">
            Announcements
          </span>
          <div className="overflow-hidden flex-1 py-2">
            <div className="animate-marquee gap-12 whitespace-nowrap px-4">
              {[...TICKER_UPDATES, ...TICKER_UPDATES].map((text, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2 text-slate-100"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F7D117]" />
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
