import React from "react";
import {
  AI_NEXUS_COMMITTEE,
  AI_NEXUS_OBJECTIVES,
  AIML_BOOKS,
  AIML_CSOS,
  AIML_HOD_CONTACT,
  AIML_LAB_SPECS,
  AIML_PATENTS,
  AIML_PUBLICATIONS,
  AIML_RESULTS,
  AIML_STUDENT_ACHIEVEMENTS,
} from "@/lib/aiml-extra-data";
import { CheckBadgeIcon } from "./Icons";

export default function AimlDepartmentExtras() {
  return (
    <>
      {/* Course Specific Outcomes (CSOs) & Lab Specs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Course Specific Outcomes (CSOs)
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F]">
              What Students Master in AI &amp; ML
            </h2>
            <ul className="space-y-2.5">
              {AIML_CSOS.map((cso) => (
                <li
                  key={cso}
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200"
                >
                  <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-slate-700">
                    {cso}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4 bg-[#083D6F] text-white rounded-xl p-6 space-y-4 border-t-4 border-[#F7D117]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
              Language &amp; Computing Lab Specs
            </p>
            <h3 className="font-serif text-lg font-bold">
              Hardware &amp; Software Setup
            </h3>
            <ul className="space-y-2 text-sm text-slate-100">
              {AIML_LAB_SPECS.map((spec) => (
                <li key={spec} className="flex items-center gap-2">
                  <CheckBadgeIcon className="w-4 h-4 text-[#F7D117] shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-white/15 text-xs text-slate-200">
              <strong className="text-[#F7D117]">HOD Contact:</strong>{" "}
              {AIML_HOD_CONTACT}
            </div>
          </aside>
        </div>
      </section>

      {/* Academic Results & Student Achievements */}
      <section className="py-16 bg-[#f6f7fa] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Topper Results */}
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Academic Excellence
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Department Results (A.Y. 2025–2026 • SE AIML 2024 PAT)
              </h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {AIML_RESULTS.map((res, idx) => (
                <div
                  key={res.name}
                  className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#F7D117] p-5 flex items-center justify-between gap-4 shadow-xs"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#178BAA]">
                      Rank #{idx + 1} • {res.ay}
                    </span>
                    <p className="font-serif font-bold text-[#083D6F] text-base mt-1">
                      {res.name}
                    </p>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-[#083D6F] text-[#F7D117] font-extrabold text-lg shrink-0">
                    {res.sgpa}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Achievements Table */}
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Hackathons, Ideathons &amp; NPTEL
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Student Achievements
              </h2>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-bold">Academic Year</th>
                      <th className="py-3.5 px-4 font-bold">Student(s)</th>
                      <th className="py-3.5 px-4 font-bold">
                        Activity / Competition
                      </th>
                      <th className="py-3.5 px-4 font-bold">Achievement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {AIML_STUDENT_ACHIEVEMENTS.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[#f6f7fa]">
                        <td className="py-3.5 px-4 font-semibold text-slate-500 whitespace-nowrap">
                          {item.year}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#083D6F]">
                          {item.students}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          {item.activity}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-block px-2.5 py-1 rounded-full bg-[#F7D117]/30 text-[#083D6F] text-xs font-bold">
                            {item.achievement}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research, Publications, Patents & Books */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Patents */}
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Intellectual Property &amp; Innovation
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Patents (National &amp; UK International Design Patents)
              </h2>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                      <th className="py-3 px-4 font-bold">Sr.</th>
                      <th className="py-3 px-4 font-bold">Application No.</th>
                      <th className="py-3 px-4 font-bold">Patent Title</th>
                      <th className="py-3 px-4 font-bold">Level</th>
                      <th className="py-3 px-4 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {AIML_PATENTS.map((p) => (
                      <tr key={p.appNo} className="hover:bg-[#f6f7fa]">
                        <td className="py-3 px-4 font-semibold text-slate-500">
                          {p.srNo}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs font-bold text-[#083D6F] whitespace-nowrap">
                          {p.appNo}
                        </td>
                        <td className="py-3 px-4 text-slate-700">{p.title}</td>
                        <td className="py-3 px-4 whitespace-nowrap text-xs font-semibold text-[#178BAA]">
                          {p.level}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F7D117]/30 text-[#083D6F] text-xs font-bold whitespace-nowrap">
                            {p.remark}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Books Published */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#083D6F]">
              International Books Published
            </h3>
            <div className="grid md:grid-cols-2 gap-5">
              {AIML_BOOKS.map((book) => (
                <div
                  key={book.isbn}
                  className="p-5 rounded-xl bg-[#f6f7fa] border border-slate-200 border-l-4 border-l-[#083D6F] space-y-2"
                >
                  <span className="text-xs font-bold uppercase text-[#178BAA]">
                    {book.level} • {book.pages} Pages
                  </span>
                  <h4 className="font-serif font-bold text-[#083D6F] text-base">
                    {book.title}
                  </h4>
                  <p className="text-xs text-slate-600">{book.publisher}</p>
                  <p className="text-xs font-mono text-slate-500">
                    ISBN: {book.isbn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Research & Publications Accordion */}
          <details className="group rounded-xl border border-slate-200 bg-[#f6f7fa] overflow-hidden">
            <summary className="cursor-pointer px-6 py-5 font-serif text-lg sm:text-xl font-bold text-[#083D6F] flex items-center justify-between gap-4 list-none">
              <span>
                Research &amp; Publications — Dr. Puja Gholap (17 Papers)
              </span>
              <span className="text-[#083D6F] bg-[#F7D117] w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <ol className="px-6 pb-6 pt-2 space-y-2.5 list-decimal list-inside text-xs sm:text-sm text-slate-700 border-t border-slate-200 bg-white">
              {AIML_PUBLICATIONS.map((pub, idx) => (
                <li key={idx} className="leading-relaxed">
                  {pub}
                </li>
              ))}
            </ol>
          </details>
        </div>
      </section>

      {/* AI NEXUS Student Association */}
      <section className="py-16 bg-[#f6f7fa] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-[#083D6F] text-white rounded-2xl p-6 sm:p-8 border-l-8 border-[#F7D117] space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
              Student Association • Motto: Learn, Innovate, Collaborate and Grow
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              AI NEXUS Society Committee (AINS 2026–2027)
            </h2>
            <p className="text-slate-200 text-sm sm:text-base max-w-3xl">
              AI NEXUS organizes technical events, workshops, seminars, coding
              competitions, and project exhibitions — guided by{" "}
              <strong className="text-[#F7D117]">Prof. Gaurav Gadhave</strong>{" "}
              (Faculty Advisor, AINS) and{" "}
              <strong className="text-[#F7D117]">Dr. Puja Gholap</strong>{" "}
              (Chairman AINS, Head of Department).
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                Objectives of AI NEXUS
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {AI_NEXUS_OBJECTIVES.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <CheckBadgeIcon className="w-4 h-4 text-[#083D6F] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                      <th className="py-3 px-4 font-bold">Designation</th>
                      <th className="py-3 px-4 font-bold">
                        Student Committee Members
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {AI_NEXUS_COMMITTEE.map((row) => (
                      <tr key={row.designation} className="hover:bg-[#f6f7fa]">
                        <td className="py-3 px-4 font-bold text-[#083D6F] whitespace-nowrap">
                          {row.designation}
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          {row.members}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
