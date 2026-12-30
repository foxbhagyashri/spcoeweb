import React from "react";
import {
  MECH_POS,
  MECH_PUBLICATIONS,
  MECH_TOPPERS,
} from "@/lib/mech-extra-data";

export default function MechDepartmentExtras() {
  return (
    <>
      {/* Program Outcomes (PO1–PO12) */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <details className="group rounded-xl border border-slate-200 bg-[#f6f7fa] overflow-hidden">
            <summary className="cursor-pointer px-6 py-5 font-serif text-lg sm:text-xl font-bold text-[#083D6F] flex items-center justify-between gap-4 list-none">
              <span>Program Outcomes (PO1 – PO12)</span>
              <span className="text-[#083D6F] bg-[#F7D117] w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <div className="p-6 bg-white border-t border-slate-200 grid md:grid-cols-2 gap-4">
              {MECH_POS.map((po) => (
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

      {/* Topper Results (2021–22 to 2025–26) */}
      <section className="py-16 bg-[#f6f7fa] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Academic Toppers
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Department Result &amp; Topper List (2021–2026)
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {MECH_TOPPERS.map((group) => (
              <div
                key={`${group.year}-${group.className}`}
                className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#083D6F] overflow-hidden shadow-xs"
              >
                <div className="px-5 py-3 bg-[#083D6F] text-white flex items-center justify-between">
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
                      key={`${group.year}-${group.className}-${s.name}`}
                      className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-[#178BAA] mr-1.5">
                          {s.rank}
                        </span>
                        <span className="font-semibold text-[#083D6F]">
                          {s.name}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#f6f7fa] border border-slate-200 font-bold text-[#083D6F] shrink-0">
                        {s.sgpa} SGPA
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paper Publications (11 Papers) */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Faculty Research
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Paper Publications (2022–2025)
            </h2>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-bold">Sr.</th>
                    <th className="py-3.5 px-4 font-bold">Title of Paper</th>
                    <th className="py-3.5 px-4 font-bold">Author</th>
                    <th className="py-3.5 px-4 font-bold">Year</th>
                    <th className="py-3.5 px-4 font-bold">ISSN Number</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {MECH_PUBLICATIONS.map((pub) => (
                    <tr key={pub.srNo} className="hover:bg-[#f6f7fa]">
                      <td className="py-3.5 px-4 font-semibold text-slate-500">
                        {pub.srNo}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#083D6F]">
                        {pub.title}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                        {pub.authors}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F7D117]/30 text-[#083D6F] text-xs font-bold">
                          {pub.year}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                        {pub.issn}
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
