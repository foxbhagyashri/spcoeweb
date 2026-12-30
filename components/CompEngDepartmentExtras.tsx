import React from "react";
import { CheckBadgeIcon } from "./Icons";

const COMP_POS = [
  "PO 1: To expose students to the Systems and Applications Programming, Organizations and Architectures.",
  "PO 2: To provide conceptual knowledge in the Computing domain.",
  "PO 3: To provide interdisciplinary knowledge.",
  "PO 4: To expose students with advanced tools used in industry.",
  "PO 5: To develop written and soft-skill competencies.",
  "PO 6: To develop team work experience of professional skills for IT Industry.",
];

const COMP_INFRA_METRICS = [
  { label: "Department Computers", value: "195 Systems", sub: "20 Peripherals" },
  { label: "Campus Connectivity", value: "20 Mbps", sub: "Leased Line + Wi-Fi" },
  { label: "M.E. Intake & Code", value: "24 Seats", sub: "DTE Code: 0632224510" },
  { label: "PG Co-Ordinator", value: "Dr. M. D. Rokade", sub: "M.E. (2025 Pattern)" },
];

export default function CompEngDepartmentExtras() {
  return (
    <>
      {/* PG Co-Ordinator & Department Infrastructure */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              M.E. Computer Engineering &amp; Computing Infrastructure
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Department Infrastructure &amp; PG Details
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {COMP_INFRA_METRICS.map((m) => (
              <div
                key={m.label}
                className="bg-[#f6f7fa] rounded-xl border border-slate-200 border-t-4 border-t-[#F7D117] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {m.label}
                </p>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#083D6F] mt-1">
                  {m.value}
                </p>
                <p className="text-xs text-[#178BAA] font-semibold mt-0.5">
                  {m.sub}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#083D6F] text-white rounded-xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                Licensed Software &amp; Syllabus
              </p>
              <p className="text-sm sm:text-base text-slate-100">
                <strong>Available Software:</strong> Rational Rose, Visual
                Studio, Oracle 10g, Linux, Windows Server, Microsoft Office, and
                Quick Heal Antivirus.
              </p>
            </div>
            <span className="px-4 py-2 rounded-md bg-[#F7D117] text-[#083D6F] text-xs font-extrabold whitespace-nowrap self-start md:self-center">
              M.E. 2025 Pattern
            </span>
          </div>
        </div>
      </section>

      {/* Program Outcomes (POs 1–6) */}
      <section className="py-16 bg-[#f6f7fa] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Program Outcomes (POs)
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Computer Engineering Program Outcomes
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {COMP_POS.map((po) => (
              <div
                key={po}
                className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200"
              >
                <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-slate-700">
                  {po}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
