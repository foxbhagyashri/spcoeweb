"use client";

import React, { useState } from "react";
import { PROGRAMS, ProgramItem } from "@/lib/spcoe-data";
import { ArrowRightIcon, CheckBadgeIcon, CloseIcon } from "./Icons";

type FilterLevel = "ALL" | "UG" | "PG";

export default function ProgramsSection() {
  const [filter, setFilter] = useState<FilterLevel>("ALL");
  const [selected, setSelected] = useState<ProgramItem | null>(null);

  const visiblePrograms =
    filter === "ALL"
      ? PROGRAMS
      : PROGRAMS.filter((prog) => prog.level === filter);

  return (
    <section id="programs" className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Academic Programmes
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#083D6F] mt-1">
              Our Programs
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              Undergraduate, postgraduate, and MCA programs affiliated to
              Savitribai Phule Pune University (SPPU), each with a clear intake.
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-slate-100 p-1.5 self-start">
            {[
              { id: "ALL", label: "All Programs (7)" },
              { id: "UG", label: "Undergraduate (B.E.)" },
              { id: "PG", label: "Postgraduate (M.E./MCA)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as FilterLevel)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all ${filter === tab.id
                  ? "bg-[#083D6F] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#083D6F]"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid (UG top border #083D6F, PG top border #F7D117 per HTML Layout) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePrograms.map((prog) => (
            <article
              key={prog.id}
              className={`group rounded-lg bg-white border border-slate-200 border-t-4 ${prog.level === "UG"
                ? "border-t-[#083D6F]"
                : "border-t-[#F7D117]"
                } p-6 flex flex-col justify-between transition-all shadow-xs hover:shadow-md`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {prog.level === "UG" ? "Undergraduate" : "Postgraduate"} •{" "}
                    {prog.degree}
                  </span>
                  <span className="text-xs font-bold text-[#083D6F] bg-[#F7D117]/30 px-2.5 py-0.5 rounded-full">
                    {prog.duration} • {prog.semesters}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#083D6F] group-hover:text-[#0D92FF] transition-colors">
                  {prog.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {prog.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {prog.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2 text-xs text-slate-700"
                    >
                      <CheckBadgeIcon className="w-4 h-4 text-[#083D6F] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-5 border-t border-slate-200 flex items-center justify-between">
                <div className="text-xs sm:text-sm">
                  <span className="font-bold text-[#083D6F]">
                    Intake: {prog.intake}
                  </span>
                  <span className="block text-[11px] text-slate-500 font-medium">
                    Duration: {prog.duration} ({prog.semesters})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(prog)}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#083D6F] hover:text-[#178BAA] transition-colors"
                >
                  <span>Details</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                  {selected.degree} • {selected.duration} ({selected.semesters}) •
                  Intake: {selected.intake}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {selected.description}
            </p>

            <div className="bg-[#f6f7fa] rounded-lg p-4 border border-slate-200 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#083D6F]">
                Department Highlights
              </p>
              <ul className="space-y-2">
                {selected.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <CheckBadgeIcon className="w-4 h-4 text-[#083D6F] shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-md border border-[#083D6F] text-sm font-semibold text-[#083D6F] hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href="#enquiry"
                onClick={() => setSelected(null)}
                className="px-5 py-2 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] text-sm font-bold"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
