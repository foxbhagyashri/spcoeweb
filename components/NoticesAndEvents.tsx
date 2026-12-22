"use client";

import React, { useState } from "react";
import { FAQS, NOTICES, NoticeItem, UPCOMING_EVENTS } from "@/lib/spcoe-data";

type NoticeFilter = "All" | NoticeItem["category"];

export default function NoticesAndEvents() {
  const [category, setCategory] = useState<NoticeFilter>("All");

  const filtered =
    category === "All"
      ? NOTICES
      : NOTICES.filter((n) => n.category === category);

  return (
    <>
      {/* 7. News & Events */}
      <section id="news" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left: Notice Board / Latest News */}
            <div className="lg:col-span-7 bg-[#f6f7fa] rounded-xl p-6 sm:p-8 border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Official Circulars
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-0.5">
                    Latest News &amp; Notices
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
                          ? "bg-[#083D6F] text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:text-[#083D6F]"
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
                    className="p-4 rounded-lg bg-white border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-[#083D6F]/10 text-[#083D6F] text-[11px] font-bold">
                          {notice.category}
                        </span>
                        {notice.isNew && (
                          <span className="px-2 py-0.5 rounded bg-[#F7D117] text-[#083D6F] text-[10px] font-extrabold uppercase tracking-wider">
                            New
                          </span>
                        )}
                      </div>
                      <time className="text-xs font-medium text-slate-500">
                        {notice.date}
                      </time>
                    </div>
                    <h3 className="font-semibold text-[#083D6F] text-sm sm:text-base">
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
            <div className="lg:col-span-5 bg-[#f6f7fa] rounded-xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="border-b border-slate-200 pb-4 mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Campus Calendar
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-0.5">
                    Upcoming Events
                  </h2>
                </div>

                <div className="space-y-4">
                  {UPCOMING_EVENTS.map((ev) => (
                    <div
                      key={ev.title}
                      className="flex items-start gap-4 p-4 rounded-lg bg-white border border-slate-200"
                    >
                      <div className="w-14 h-14 rounded-lg bg-[#083D6F] text-white flex flex-col items-center justify-center shrink-0">
                        <span className="text-lg font-extrabold leading-none">
                          {ev.day}
                        </span>
                        <span className="text-[10px] font-bold tracking-widest text-[#F7D117] mt-1">
                          {ev.month}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#178BAA]">
                          {ev.tag}
                        </span>
                        <h3 className="font-semibold text-[#083D6F] text-sm sm:text-base leading-snug mt-0.5">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          {ev.venue}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-[#083D6F]/5 border border-[#083D6F]/20 text-xs sm:text-sm text-[#083D6F]">
                <strong>Academic &amp; Exam Support:</strong> Visit the Student
                Section or Examination Cell for SPPU academic calendars,
                syllabi, and scholarship forms.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions (Matching HTML Layout) */}
      <section id="faq" className="py-16 bg-[#eaeef8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Admissions &amp; Campus Help
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group bg-white rounded-lg border border-slate-200 overflow-hidden"
              >
                <summary className="cursor-pointer px-5 py-4 font-bold text-[#083D6F] text-sm sm:text-base flex items-center justify-between gap-4 list-none">
                  <span>{faq.question}</span>
                  <span className="text-[#083D6F] bg-[#F7D117] w-6 h-6 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
