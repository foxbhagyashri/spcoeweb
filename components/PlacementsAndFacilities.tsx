import React from "react";
import Link from "next/link";
import {
  COLLEGE_INFO,
  PLACEMENT_PILLARS,
  RECRUITERS,
  STATUTORY_CELLS,
} from "@/lib/spcoe-data";
import { CheckBadgeIcon } from "./Icons";
import { RecruiterLogo } from "./RecruiterLogos";

export default function PlacementsAndFacilities() {
  return (
    <section
      id="placements"
      className="py-16 bg-[#083D6F] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
              Career Development
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
              Training &amp; Placement Highlights
            </h2>
            <p className="text-slate-200 text-sm sm:text-base mt-2 max-w-2xl">
              Coordinated by{" "}
              <strong className="text-white">
                {COLLEGE_INFO.tpCoordinator}
              </strong>
              , our T&amp;P Cell bridges academia and industry through structured
              aptitude, soft-skills, and technical readiness programs.
            </p>
          </div>
          <Link
            href="/#enquiry"
            className="px-5 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] text-sm font-bold self-start transition-colors shadow-sm"
          >
            Connect with T&amp;P Cell
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {PLACEMENT_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-xl bg-white/10 border border-white/15 p-5 space-y-2.5"
            >
              <span className="inline-flex w-8 h-8 rounded-md bg-[#F7D117] text-[#083D6F] font-extrabold text-sm items-center justify-center">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-lg font-bold text-white">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Recruiters Strip */}
        <div className="rounded-xl bg-white/10 border border-white/15 p-6 mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F7D117] text-center mb-5">
            Our Prominent Recruiters &amp; Industry Partners
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {RECRUITERS.map((company) => (
              <div
                key={company}
                className="px-4 py-3.5 rounded-lg bg-white flex items-center justify-center min-h-[60px] shadow-xs hover:shadow-md transition-shadow border border-slate-100"
              >
                <RecruiterLogo name={company} />
              </div>
            ))}
          </div>
        </div>

        {/* Statutory Committees & Cells Strip */}
        <div
          id="statutory"
          className="rounded-xl bg-[#05294c] border border-white/15 p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="font-serif text-lg font-bold text-white">
              Statutory Committees &amp; Student Support Cells
            </h3>
            <Link
              href="/info/statutory-committees"
              className="text-xs font-bold text-[#F7D117] hover:underline"
            >
              View All Committees →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STATUTORY_CELLS.map((cell) => (
              <div
                key={cell}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-white/10 text-xs sm:text-sm font-medium text-slate-100"
              >
                <CheckBadgeIcon className="w-4 h-4 text-[#F7D117] shrink-0" />
                <span>{cell}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
