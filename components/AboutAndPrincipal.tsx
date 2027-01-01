"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COLLEGE_INFO, VISION_MISSION } from "@/lib/spcoe-data";
import { CheckBadgeIcon, GraduationCapIcon } from "./Icons";

type TabType = "overview" | "vision" | "mission";

export default function AboutAndPrincipal() {
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  return (
    <section id="about" className="py-16 bg-[#f6f7fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: About Institute + Vision & Mission Tabs */}
          <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  About SPCOE • Since 2009
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  {COLLEGE_INFO.tagline}
                </h2>
              </div>

              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                {(["overview", "vision", "mission"] as TabType[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold capitalize transition-all ${activeTab === tab
                      ? "bg-[#083D6F] text-white shadow-sm"
                      : "text-slate-600 hover:text-[#083D6F]"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {activeTab === "overview" && (
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Established in 2009 and managed by{" "}
                  <strong className="text-[#083D6F]">
                    {COLLEGE_INFO.trustName}
                  </strong>
                  ,{" "}
                  <strong className="text-[#083D6F]">
                    {COLLEGE_INFO.name} ({COLLEGE_INFO.shortName})
                  </strong>{" "}
                  at Dumbarwadi (Otur), Taluka Junnar, District Pune, delivers
                  outcome-based engineering education rooted in academic rigor
                  and human values.
                </p>
                <p>
                  Approved by{" "}
                  <strong className="text-slate-900">
                    {COLLEGE_INFO.approval}
                  </strong>{" "}
                  and permanently affiliated with{" "}
                  <strong className="text-slate-900">
                    {COLLEGE_INFO.affiliation}
                  </strong>
                  , SPCOE holds the prestigious{" "}
                  <strong className="text-[#083D6F]">
                    {COLLEGE_INFO.naacGrade}
                  </strong>{" "}
                  accreditation.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  <Link
                    href="/info/mandatory-disclosure"
                    className="p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="text-xs font-bold uppercase text-[#178BAA]">
                      Mandatory Disclosure
                    </p>
                    <p className="text-sm font-semibold text-[#083D6F] mt-1">
                      AICTE, DTE &amp; SPPU Approvals →
                    </p>
                  </Link>
                  <Link
                    href="/info/governing-body"
                    className="p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="text-xs font-bold uppercase text-[#178BAA]">
                      Governance &amp; Trust
                    </p>
                    <p className="text-sm font-semibold text-[#083D6F] mt-1">
                      Leadership &amp; Statutory Cells →
                    </p>
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "vision" && (
              <div className="p-6 rounded-lg bg-[#f6f7fa] border-l-4 border-[#083D6F] space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                  Our Institutional Vision
                </h3>
                <p className="text-slate-700 leading-relaxed text-base">
                  “{VISION_MISSION.vision}”
                </p>
              </div>
            )}

            {activeTab === "mission" && (
              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                  Our Mission Pillars
                </h3>
                <ul className="space-y-3">
                  {VISION_MISSION.mission.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200"
                    >
                      <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Principal's Desk (#083D6F Deep Academic Blue) */}
          <div className="lg:col-span-5 bg-[#083D6F] text-white rounded-xl p-6 sm:p-8 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F7D117]/15 rounded-bl-full" />

            <div className="relative space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src="/images/principal.jpg"
                  alt={COLLEGE_INFO.principal.name}
                  className="w-20 h-20 rounded-xl object-cover border-2 border-[#F7D117] shrink-0 shadow-sm"
                />
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                    From the Principal&apos;s Desk
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                    {COLLEGE_INFO.principal.name}
                  </h3>
                  <p className="text-xs text-slate-200">
                    {COLLEGE_INFO.principal.qualification}
                  </p>
                </div>
              </div>

              <blockquote className="text-slate-100 text-sm sm:text-base leading-relaxed italic border-l-2 border-[#F7D117] pl-4">
                “{COLLEGE_INFO.principal.message}”
              </blockquote>

              <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs text-slate-200">
                <span>{COLLEGE_INFO.principal.designation}</span>
                <Link
                  href="/info/principal-message"
                  className="text-[#F7D117] font-semibold hover:underline"
                >
                  Read Full Message →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
