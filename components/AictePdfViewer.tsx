"use client";

import React, { useState } from "react";
import { ArrowRightIcon } from "./Icons";

interface AicteDoc {
  id: string;
  year: string;
  label: string;
  title: string;
  src: string;
  downloadName: string;
}

const AICTE_DOCS: AicteDoc[] = [
  {
    id: "2025-26",
    year: "2025–26",
    label: "EoA Report 2025–26",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2025–26",
    src: "/docs/aicte/EOA-Report-2025-26-2.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2025-26.pdf",
  },
  {
    id: "2024-25",
    year: "2024–25",
    label: "EoA Report 2024–25",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2024–25",
    src: "/docs/aicte/EOA-REPORT-2024-2025.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2024-25.pdf",
  },
  {
    id: "2023-24",
    year: "2023–24",
    label: "EoA Report 2023–24",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2023–24",
    src: "/docs/aicte/EOA-Report-2023-24.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2023-24.pdf",
  },
  {
    id: "2022-23",
    year: "2022–23",
    label: "EoA Report 2022–23",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2022–23",
    src: "/docs/aicte/EOA-Report_22-23-1.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2022-23.pdf",
  },
  {
    id: "2021-22",
    year: "2021–22",
    label: "EoA Report 2021–22",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2021–22",
    src: "/docs/aicte/EOA-Report_21-22.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2021-22.pdf",
  },
  {
    id: "2020-21",
    year: "2020–21",
    label: "EoA Report 2020–21",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2020–21",
    src: "/docs/aicte/EOA-Report-2020-21.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2020-21.pdf",
  },
  {
    id: "2019-20",
    year: "2019–20",
    label: "EoA Report 2019–20",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2019–20",
    src: "/docs/aicte/EOA-Report-2019-20.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2019-20.pdf",
  },
  {
    id: "2018-19",
    year: "2018–19",
    label: "EoA 2018–19 (Intake Reduction)",
    title:
      "AICTE Extension of Approval (EoA) Report — 2018–19 (Intake Reduction)",
    src: "/docs/aicte/EOA-Report_2018-19-Intake-Reduction.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2018-19-Intake-Reduction.pdf",
  },
  {
    id: "2017-18",
    year: "2017–18",
    label: "EoA Report 2017–18",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2017–18",
    src: "/docs/aicte/EOA-Report-2017-18.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2017-18.pdf",
  },
  {
    id: "2016-17",
    year: "2016–17",
    label: "EoA Report 2016–17",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2016–17",
    src: "/docs/aicte/EOA-Report-2016-17.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2016-17.pdf",
  },
  {
    id: "2015-16",
    year: "2015–16",
    label: "EoA Report 2015–16",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2015–16",
    src: "/docs/aicte/EOA-Report-2015-16.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2015-16.pdf",
  },
  {
    id: "2014-15",
    year: "2014–15",
    label: "EoA Report 2014–15",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2014–15",
    src: "/docs/aicte/EOA-Report-2014-15.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2014-15.pdf",
  },
  {
    id: "2013-14",
    year: "2013–14",
    label: "EoA Report 2013–14",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2013–14",
    src: "/docs/aicte/EOA-Report-2013-14.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2013-14.pdf",
  },
  {
    id: "2012-13",
    year: "2012–13",
    label: "EoA Report 2012–13",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2012–13",
    src: "/docs/aicte/EOA-Report-2012-13.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2012-13.pdf",
  },
  {
    id: "2011-12",
    year: "2011–12",
    label: "EoA Report 2011–12",
    title: "AICTE Extension of Approval (EoA) Report — Academic Year 2011–12",
    src: "/docs/aicte/EOA-Report-2011-12.pdf",
    downloadName: "SPCOE-AICTE-EOA-Report-2011-12.pdf",
  },
  {
    id: "2010-11",
    year: "2010–11",
    label: "Approval 2010–11",
    title: "AICTE Approval Letter — Academic Year 2010–11",
    src: "/docs/aicte/Approval-2010-11.pdf",
    downloadName: "SPCOE-AICTE-Approval-2010-11.pdf",
  },
  {
    id: "first-approval",
    year: "2009–10",
    label: "First Approval",
    title: "AICTE First Approval Letter — Establishment of SPCOE (2009–10)",
    src: "/docs/aicte/First-Approval.pdf",
    downloadName: "SPCOE-AICTE-First-Approval.pdf",
  },
];

export default function AictePdfViewer() {
  const [activeId, setActiveId] = useState<string>(AICTE_DOCS[0].id);

  const activeDoc =
    AICTE_DOCS.find((d) => d.id === activeId) ?? AICTE_DOCS[0];

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
            AICTE Approvals Archive (2009–10 to 2025–26)
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
            Select an Academic Year to View Official AICTE Approval PDF
          </h2>
        </div>

        {/* Selector Grid for all 17 PDFs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {AICTE_DOCS.map((doc) => {
            const isActive = doc.id === activeDoc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveId(doc.id)}
                className={`text-left rounded-xl p-4 border-2 transition-all flex flex-col justify-between gap-2 ${
                  isActive
                    ? "bg-[#083D6F] text-white border-[#083D6F] shadow-md ring-2 ring-[#F7D117]"
                    : "bg-[#f6f7fa] text-[#083D6F] border-slate-200 hover:border-[#083D6F] hover:bg-white"
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mb-1.5 ${
                      isActive
                        ? "bg-[#F7D117] text-[#083D6F]"
                        : "bg-[#083D6F]/10 text-[#083D6F]"
                    }`}
                  >
                    {doc.year}
                  </span>
                  <h3 className="font-serif text-sm font-bold leading-snug">
                    {doc.label}
                  </h3>
                </div>
                <span
                  className={`text-[11px] font-bold inline-flex items-center gap-1 ${
                    isActive ? "text-[#F7D117]" : "text-[#178BAA]"
                  }`}
                >
                  <span>{isActive ? "Viewing ✓" : "View PDF"}</span>
                  <ArrowRightIcon className="w-3 h-3" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Document Header & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#f6f7fa] rounded-xl border border-slate-200 p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Active AICTE Document ({activeDoc.year})
            </p>
            <h3 className="font-serif text-lg sm:text-2xl font-bold text-[#083D6F] mt-0.5">
              {activeDoc.title}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={activeDoc.src}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-md bg-[#083D6F] hover:bg-[#05294c] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              Open in New Tab
            </a>
            <a
              href={activeDoc.src}
              download={activeDoc.downloadName}
              className="px-4 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] text-xs sm:text-sm font-bold transition-colors"
            >
              Download PDF
            </a>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm bg-slate-100">
          <iframe
            key={activeDoc.src}
            src={activeDoc.src}
            title={activeDoc.title}
            className="w-full h-[680px]"
          />
        </div>
      </div>
    </section>
  );
}
