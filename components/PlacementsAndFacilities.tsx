import React from "react";
import {
  COLLEGE_INFO,
  FACILITIES,
  PLACEMENT_PILLARS,
  RECRUITERS,
  STATUTORY_CELLS,
} from "@/lib/spcoe-data";
import { CheckBadgeIcon } from "./Icons";

export default function PlacementsAndFacilities() {
  return (
    <>
      {/* Training & Placement Cell */}
      <section
        id="placements"
        className="py-16 bg-gradient-to-br from-[#003647] via-[#004b63] to-[#0a2e8a] text-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                Career Development
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                Training &amp; Placement Cell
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
            <a
              href="#enquiry"
              className="px-5 py-2.5 rounded-lg bg-[#008db8] hover:bg-[#00a3d1] text-white text-sm font-bold self-start transition-colors shadow-sm"
            >
              Connect with T&amp;P Cell
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {PLACEMENT_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-white/10 border border-cyan-300/25 p-5 space-y-2.5 backdrop-blur-xs"
              >
                <span className="inline-flex w-8 h-8 rounded-lg bg-[#008db8] text-white font-extrabold text-sm items-center justify-center">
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
          <div className="rounded-2xl bg-white/10 border border-cyan-300/20 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 text-center mb-5">
              Our Prominent Recruiters &amp; Industry Partners
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {RECRUITERS.map((company) => (
                <div
                  key={company}
                  className="px-4 py-3 rounded-xl bg-white text-[#0a2e8a] font-bold text-sm text-center shadow-xs"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Campus Facilities */}
      <section id="facilities" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008db8]">
              Infrastructure &amp; Campus Life
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0a2e8a] mt-1">
              Student-Centric Campus Facilities
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Designed to foster focused academic learning, hands-on
              experimentation, and vibrant residential campus life at Otur.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACILITIES.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-[#f4f9fb] border border-slate-200 hover:border-[#008db8] p-6 flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-cyan-100 text-[#004b63] text-xs font-bold mb-3">
                    {item.metric}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0a2e8a]">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#008db8] mt-0.5">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Statutory Cells & Quick Links Directory */}
          <div
            id="statutory"
            className="mt-12 rounded-2xl bg-[#f4f9fb] border border-cyan-200/80 p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#008db8]">
                  Governance &amp; Student Support
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0a2e8a] mt-0.5">
                  Statutory Committees &amp; Institutional Cells
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                As per AICTE, DTE Maharashtra &amp; SPPU Norms
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {STATUTORY_CELLS.map((cell) => (
                <div
                  key={cell}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-[#0a2e8a]"
                >
                  <CheckBadgeIcon className="w-4 h-4 text-[#15803d] shrink-0" />
                  <span>{cell}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
