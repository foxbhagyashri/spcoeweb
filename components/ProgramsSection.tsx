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
            <span className="text-xs font-bold uppercase tracking-widest text-[#008db8]">
              Academic Departments &amp; Courses
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0a2e8a] mt-1">
              Programs Offered (UG &amp; PG)
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              Industry-oriented B.E., M.E., and MCA degree programs affiliated to
              Savitribai Phule Pune University (SPPU).
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 p-1.5 self-start">
            {[
              { id: "ALL", label: "All Programs (7)" },
              { id: "UG", label: "Undergraduate (B.E.)" },
              { id: "PG", label: "Postgraduate (M.E. / MCA)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as FilterLevel)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  filter === tab.id
                    ? "bg-[#004b63] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#008db8]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePrograms.map((prog) => (
            <div
              key={prog.id}
              className="group rounded-2xl bg-[#f4f9fb] hover:bg-white border border-slate-200 hover:border-[#008db8] p-6 flex flex-col justify-between transition-all shadow-xs hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      prog.level === "UG"
                        ? "bg-[#0a2e8a] text-white"
                        : "bg-[#008db8]/15 text-[#004b63]"
                    }`}
                  >
                    {prog.degree} • {prog.duration}
                  </span>
                  <span className="text-xs font-bold text-[#004b63] bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded-full">
                    Intake: {prog.intake}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[#0a2e8a] group-hover:text-[#008db8] transition-colors">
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
                      <CheckBadgeIcon className="w-4 h-4 text-[#15803d] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelected(prog)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a2e8a] hover:text-[#008db8] transition-colors"
                >
                  <span>Program Details</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
                <a
                  href="#enquiry"
                  className="text-xs font-semibold text-[#008db8] hover:underline"
                >
                  Apply Now
                </a>
              </div>
            </div>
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
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#008db8]">
                  {selected.degree} • {selected.duration} • Intake:{" "}
                  {selected.intake}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#0a2e8a] mt-1">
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

            <div className="bg-[#f4f9fb] rounded-xl p-4 border border-cyan-200 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#004b63]">
                Department Highlights
              </p>
              <ul className="space-y-2">
                {selected.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <CheckBadgeIcon className="w-4 h-4 text-[#15803d] shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href="#enquiry"
                onClick={() => setSelected(null)}
                className="px-5 py-2 rounded-lg bg-[#008db8] hover:bg-[#007396] text-white text-sm font-bold"
              >
                Enquire for Admission
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
