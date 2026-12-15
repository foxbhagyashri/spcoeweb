"use client";

import React, { useState } from "react";
import { NOTICES, NoticeItem, UPCOMING_EVENTS } from "@/lib/spcoe-data";

type NoticeFilter = "All" | NoticeItem["category"];

export default function NoticesAndEvents() {
  const [category, setCategory] = useState<NoticeFilter>("All");

  const filtered =
    category === "All"
      ? NOTICES
      : NOTICES.filter((n) => n.category === category);

  return (
    <section id="notices" className="py-16 bg-[#f4f9fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Notice Board */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#008db8]">
                  Official Circulars
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#0a2e8a] mt-0.5">
                  Notice Board &amp; Announcements
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    "All",
                    "Admissions",
                    "T&P",
                    "Examinations",
                    "General",
                  ] as NoticeFilter[]
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      category === cat
                        ? "bg-[#004b63] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-cyan-50 hover:text-[#008db8]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filtered.map((notice) => (
                <article
                  key={notice.id}
                  className="p-4 rounded-xl bg-[#f4f9fb] border border-slate-200 hover:border-[#008db8] transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#0a2e8a]/10 text-[#0a2e8a] text-[11px] font-bold">
                        {notice.category}
                      </span>
                      {notice.isNew && (
                        <span className="px-2 py-0.5 rounded bg-[#991b1b] text-white text-[10px] font-extrabold uppercase tracking-wider">
                          New
                        </span>
                      )}
                    </div>
                    <time className="text-xs font-medium text-slate-500">
                      {notice.date}
                    </time>
                  </div>
                  <h3 className="font-semibold text-[#0a2e8a] text-sm sm:text-base">
                    {notice.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {notice.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Upcoming Events */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="border-b border-slate-200 pb-4 mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#008db8]">
                  Campus Calendar
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#0a2e8a] mt-0.5">
                  News &amp; Upcoming Events
                </h2>
              </div>

              <div className="space-y-4">
                {UPCOMING_EVENTS.map((ev) => (
                  <div
                    key={ev.title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-[#f4f9fb] border border-slate-200"
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#004b63] text-white flex flex-col items-center justify-center shrink-0">
                      <span className="text-lg font-extrabold leading-none">
                        {ev.day}
                      </span>
                      <span className="text-[10px] font-bold tracking-widest text-cyan-300 mt-1">
                        {ev.month}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#008db8]">
                        {ev.tag}
                      </span>
                      <h3 className="font-semibold text-[#0a2e8a] text-sm sm:text-base leading-snug mt-0.5">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{ev.venue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-cyan-50 border border-cyan-200 text-xs sm:text-sm text-[#003647]">
              <strong>Academic &amp; Exam Support:</strong> Visit the Student
              Section or contact the Principal&apos;s Office for SPPU academic
              calendars, syllabi, and scholarship forms.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
