import React from "react";

const VLSI_METRICS = [
  { label: "PG Specialization Started", value: "2012–13", sub: "Under E&TC Dept (Est. 2009)" },
  { label: "Sanctioned Intake", value: "24 Seats", sub: "ME (VLSI) Engineering" },
  { label: "DTE Choice Code", value: "0632237210", sub: "Centralized CAP" },
  { label: "PG Co-Ordinator", value: "Prof. R. S. Bansode", sub: "M.E. (2025 Pattern)" },
];

const VLSI_POS = [
  {
    code: "PO1 • Engineering Knowledge",
    detail:
      "Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.",
  },
  {
    code: "PO2 • Problem Analysis",
    detail:
      "Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles.",
  },
  {
    code: "PO3 • Design / Development of Solutions",
    detail:
      "Design solutions for complex engineering problems and design system components or processes that meet specified needs with public health, safety, cultural, societal, and environmental considerations.",
  },
  {
    code: "PO4 • Conduct Investigations of Complex Problems",
    detail:
      "Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of information.",
  },
  {
    code: "PO5 • Modern Tool Usage",
    detail:
      "Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling.",
  },
  {
    code: "PO6 • The Engineer and Society",
    detail:
      "Apply reasoning informed by contextual knowledge to assess societal, health, safety, legal, and cultural issues relevant to professional engineering practice.",
  },
  {
    code: "PO7 • Environment and Sustainability",
    detail:
      "Understand the impact of professional engineering solutions in societal and environmental contexts and demonstrate the need for sustainable development.",
  },
  {
    code: "PO8 • Ethics",
    detail:
      "Apply ethical principles and commit to professional ethics, responsibilities, and norms of engineering practice.",
  },
  {
    code: "PO9 • Individual and Team Work",
    detail:
      "Function effectively as an individual and as a member or leader in diverse teams and multidisciplinary settings.",
  },
  {
    code: "PO10 • Communication",
    detail:
      "Communicate effectively on complex engineering activities with the engineering community and society at large through reports, design documentation, and presentations.",
  },
  {
    code: "PO11 • Project Management and Finance",
    detail:
      "Demonstrate knowledge and understanding of engineering and management principles to manage projects in multidisciplinary environments.",
  },
  {
    code: "PO12 • Life-Long Learning",
    detail:
      "Recognize the need for independent and life-long learning in the broader context of technological change.",
  },
];

export default function VlsiDepartmentExtras() {
  return (
    <>
      {/* PG Program Overview & Metrics */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Postgraduate Specialization
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                M.E. VLSI &amp; Embedded Systems Details
              </h2>
            </div>
            <span className="px-4 py-2 rounded-md bg-[#F7D117] text-[#083D6F] text-xs font-extrabold self-start">
              Master of Engineering (2025 Pattern)
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {VLSI_METRICS.map((m) => (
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
        </div>
      </section>

      {/* Program Outcomes (PO1 – PO12) */}
      <section className="py-16 bg-[#f6f7fa] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <details className="group rounded-xl border border-slate-200 bg-white overflow-hidden">
            <summary className="cursor-pointer px-6 py-5 font-serif text-lg sm:text-xl font-bold text-[#083D6F] flex items-center justify-between gap-4 list-none">
              <span>Program Outcomes (PO1 – PO12)</span>
              <span className="text-[#083D6F] bg-[#F7D117] w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <div className="p-6 bg-[#f6f7fa] border-t border-slate-200 grid md:grid-cols-2 gap-4">
              {VLSI_POS.map((po) => (
                <div
                  key={po.code}
                  className="p-4 rounded-lg bg-white border border-slate-200 border-l-4 border-l-[#083D6F]"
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
    </>
  );
}
