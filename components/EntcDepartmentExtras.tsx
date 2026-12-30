import React from "react";
import {
  ENTC_POS,
  ENTC_PUBLICATIONS,
  ENTC_TOPPERS,
  TECHNOVA_COMMITTEE,
} from "@/lib/entc-extra-data";

export default function EntcDepartmentExtras() {
  return (
    <>
      {/* Program Outcomes (PO1–PO11) */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <details className="group rounded-xl border border-slate-200 bg-[#f6f7fa] overflow-hidden">
            <summary className="cursor-pointer px-6 py-5 font-serif text-lg sm:text-xl font-bold text-[#083D6F] flex items-center justify-between gap-4 list-none">
              <span>Program Outcomes (PO1 – PO11)</span>
              <span className="text-[#083D6F] bg-[#F7D117] w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <div className="p-6 bg-white border-t border-slate-200 grid md:grid-cols-2 gap-4">
              {ENTC_POS.map((po) => (
                <div
                  key={po.code}
                  className="p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 border-l-4 border-l-[#083D6F]"
                >
                  <p className="font-bold text-sm text-[#083D6F]">{po.code}</p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {po.detail}
                  </p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* Topper List Results (2022-23, 2023-24, 2024-25) */}
      <section className="py-16 bg-[#f6f7fa] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Academic Toppers
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Department Result &amp; Topper List (2022–2025)
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {ENTC_TOPPERS.map((group) => (
              <div
                key={`${group.year}-${group.className}`}
                className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#083D6F] overflow-hidden shadow-xs"
              >
                <div className="px-5 py-3.5 bg-[#083D6F] text-white flex items-center justify-between">
                  <span className="font-serif font-bold text-sm">
                    {group.className}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F7D117] text-[#083D6F] text-[11px] font-extrabold">
                    {group.year}
                  </span>
                </div>
                <div className="divide-y divide-slate-200">
                  {group.students.map((s) => (
                    <div
                      key={s.name}
                      className="px-5 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-[#178BAA] mr-2">
                          Rank {s.rank}
                        </span>
                        <span className="font-semibold text-[#083D6F]">
                          {s.name}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#f6f7fa] border border-slate-200 font-bold text-[#083D6F] shrink-0">
                        {s.score} {group.metric}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PG Program Research & Publications (28 Papers) */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              PG Program Research
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Research &amp; Journal Publications (28 Papers)
            </h2>
          </div>

          <details
            open
            className="group rounded-xl border border-slate-200 bg-[#f6f7fa] overflow-hidden"
          >
            <summary className="cursor-pointer px-6 py-4 font-serif text-base sm:text-lg font-bold text-[#083D6F] flex items-center justify-between gap-4 list-none">
              <span>View All 28 E&amp;TC Research Publications</span>
              <span className="text-[#083D6F] bg-[#F7D117] w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <div className="bg-white border-t border-slate-200 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                    <th className="py-3 px-4 font-bold">Sr.</th>
                    <th className="py-3 px-4 font-bold">Authors</th>
                    <th className="py-3 px-4 font-bold">Paper Title</th>
                    <th className="py-3 px-4 font-bold">Journal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {ENTC_PUBLICATIONS.map((pub) => (
                    <tr key={pub.srNo} className="hover:bg-[#f6f7fa]">
                      <td className="py-3 px-4 font-semibold text-slate-500">
                        {pub.srNo}
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#083D6F]">
                        {pub.authors}
                      </td>
                      <td className="py-3 px-4 text-slate-700">{pub.title}</td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F7D117]/30 text-[#083D6F] text-xs font-bold">
                          {pub.journal}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      {/* TECHNOVA Student Association */}
      <section className="py-16 bg-[#f6f7fa] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-[#083D6F] text-white rounded-2xl p-6 sm:p-8 border-l-8 border-[#F7D117] space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
              Student Association
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              TECHNOVA — E&amp;TC Innovation and Technology Club
            </h2>
            <p className="text-slate-200 text-sm sm:text-base">
              Student-led technical, electronics core, sports, and cultural
              association fostering innovation and leadership in E&amp;TC.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-5 font-bold">Designation / Team</th>
                    <th className="py-3.5 px-5 font-bold">Student Members</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {TECHNOVA_COMMITTEE.map((row) => (
                    <tr key={row.role} className="hover:bg-[#f6f7fa]">
                      <td className="py-3.5 px-5 font-bold text-[#083D6F] whitespace-nowrap">
                        {row.role}
                      </td>
                      <td className="py-3.5 px-5 text-slate-700">
                        {row.members}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
