import React from "react";
import { CheckBadgeIcon } from "./Icons";

const MCA_POS = [
  "PO1: Apply knowledge of mathematics, programming logic and coding fundamentals for solution architecture and problem solving.",
  "PO2: Identify, review, formulate and analyze problems primarily focusing on customer requirements using critical thinking frameworks.",
  "PO3: Design, develop and investigate problems with an innovative approach for solution incorporating ESG/DSG goals.",
  "PO4: Select, adapt and apply modern computational tools such as development of algorithms with an understanding of limitations including human biases.",
  "PO5: Function and communicate effectively as an individual or a team leader in diverse and multidisciplinary groups using methodologies such as Agile.",
  "PO6: Use the principles of project management such as scheduling, work breakdown structure and finance for profitable project management.",
  "PO7: Commit to professional ethics in managing software projects with financial aspects, and use new technologies for cyber security.",
  "PO8: Change management skills and the ability to learn and keep up with contemporary technologies and ways of working.",
];

const MCA_SYLLABUS = [
  { srNo: 1, year: "FY Curriculum", focus: "First Year MCA (Semesters I & II) — Core Computing, DBMS, Full-Stack & AI Foundations" },
  { srNo: 2, year: "SY Curriculum", focus: "Second Year MCA (Semesters III & IV) — Cloud, Cyber Security, Electives & 6-Month Internship" },
];

export default function McaDepartmentExtras() {
  return (
    <>
      {/* MCA Program Outcomes (PO1–PO8) */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Program Outcomes (PO1 – PO8)
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              MCA Program Outcomes
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {MCA_POS.map((po) => (
              <div
                key={po}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#f6f7fa] border border-slate-200"
              >
                <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                <span className="text-sm text-slate-700 leading-relaxed">
                  {po}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MCA Academics & Syllabus */}
      <section className="py-16 bg-[#f6f7fa] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Academics &amp; Curriculum
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              MCA Syllabus (SPPU)
            </h2>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-5 font-bold w-20">Sr. No.</th>
                  <th className="py-3.5 px-5 font-bold">Year</th>
                  <th className="py-3.5 px-5 font-bold">Curriculum Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {MCA_SYLLABUS.map((row) => (
                  <tr key={row.srNo} className="hover:bg-[#f6f7fa]">
                    <td className="py-3.5 px-5 font-semibold text-slate-500">
                      0{row.srNo}
                    </td>
                    <td className="py-3.5 px-5 font-bold text-[#083D6F]">
                      {row.year}
                    </td>
                    <td className="py-3.5 px-5 text-slate-700">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
