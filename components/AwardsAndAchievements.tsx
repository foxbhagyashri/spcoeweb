"use client";

import React, { useState } from "react";
import { RECOGNITIONS, RecognitionItem } from "@/lib/spcoe-data";
import { CheckBadgeIcon } from "./Icons";

type TabCategory = RecognitionItem["category"];

const TABS: { id: TabCategory; label: string }[] = [
  { id: "college", label: "College Awards" },
  { id: "department", label: "Department Awards" },
  { id: "student", label: "Student Achievements" },
];

export default function AwardsAndAchievements() {
  const [activeTab, setActiveTab] = useState<TabCategory>("college");

  const items = RECOGNITIONS.filter((item) => item.category === activeTab);

  return (
    <section
      id="achievements"
      className="py-16 bg-[#f6f7fa] border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header + Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Pride of SPCOE
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#083D6F] mt-1">
              Awards &amp; Student Achievements
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              Celebrating institutional honors, departmental excellence, and
              student innovations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-xl border border-slate-200 self-start">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTab === tab.id
                    ? "bg-[#083D6F] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#083D6F] hover:bg-slate-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#F7D117] p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#083D6F]/10 text-[#083D6F] text-xs font-bold">
                  <CheckBadgeIcon className="w-3.5 h-3.5 text-[#178BAA]" />
                  {item.badge}
                </span>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#083D6F] leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                  {item.subtitle}
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
