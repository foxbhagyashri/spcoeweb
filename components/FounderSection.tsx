import React from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "./Icons";

const FOUNDER_HIGHLIGHTS = [
  {
    label: "Humble Beginning",
    value: "Primary School Teacher",
  },
  {
    label: "SGMSPM Presidency",
    value: "Since 1990",
  },
  {
    label: "Selfless Philanthropy",
    value: "Donated Personal Property",
  },
  {
    label: "Lifelong Devotion",
    value: "Until 13th Feb 2011",
  },
];

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="py-16 bg-white border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-[#083D6F] text-white p-6 sm:p-10 shadow-md border-l-8 border-[#F7D117] grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: Founder Identity & Tribute */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src="/images/founder.jpg"
                alt="Late Shri Vilasrao Tambe - Founder, SGMSPM"
                className="w-20 h-24 rounded-xl object-cover object-top border-2 border-[#F7D117] shrink-0 shadow-sm"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                  Our Visionary Founder • SGMSPM
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Late Shri Vilasrao Tambe
                </h2>
              </div>
            </div>

            <p className="text-[#F7D117] font-serif italic text-base sm:text-lg">
              “A Visionary Leader… A Noble Mission… An Inspiring Legacy!”
            </p>

            <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
              Late Shri Vilas Tambe was the visionary force behind Shri Gajanan
              Maharaj Shikshan Prasarak Mandal. Starting his journey as a
              primary school teacher, he assumed the responsibility of President
              in 1990 and generously donated a substantial portion of his
              personal property to make quality, modern education accessible to
              students in rural Maharashtra.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/info/founder"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
              >
                <span>Read Full Founder Tribute</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/info/about-trust"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#F7D117] transition-colors"
              >
                <span>About SGMSPM Trust →</span>
              </Link>
            </div>
          </div>

          {/* Right: 4 Milestone Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {FOUNDER_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/10 border border-white/15 p-4 space-y-1.5"
              >
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F7D117]">
                  <CheckBadgeIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </p>
                <p className="font-serif text-base font-bold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
