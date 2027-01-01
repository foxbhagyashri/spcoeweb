"use client";

import React, { useState } from "react";
import { ArrowRightIcon } from "./Icons";

interface AcapDoc {
  id: string;
  label: string;
  title: string;
  src: string;
  downloadName: string;
}

const ACAP_DOCS: AcapDoc[] = [
  {
    id: "fe",
    label: "First Year Engineering",
    title: "First Year Engineering (B.E.) — Institute Level / ACAP Schedule",
    src: "/docs/First-Year-Engineering-Admission-.pdf",
    downloadName: "SPCOE-First-Year-Engineering-Admission.pdf",
  },
  {
    id: "dse",
    label: "Direct Second Year (DSE)",
    title:
      "Direct Second Year Engineering (DSE) — Schedule of Activities (ACAP)",
    src: "/docs/Schedule-of-Activities-for-Direct-Second-Year-Engineering-.pdf",
    downloadName: "SPCOE-DSE-Schedule-of-Activities.pdf",
  },
  {
    id: "me",
    label: "M.E. Admission",
    title: "Master of Engineering (M.E.) — Institute Level / ACAP Admission",
    src: "/docs/ME-Admission-.pdf",
    downloadName: "SPCOE-ME-Admission.pdf",
  },
  {
    id: "mca",
    label: "MCA Admission",
    title:
      "Master of Computer Applications (MCA) — Institute Level / ACAP Admission",
    src: "/docs/Master-In-Computer-Application-MCA.pdf",
    downloadName: "SPCOE-MCA-Admission.pdf",
  },
];

export default function AcapPdfViewer() {
  const [activeId, setActiveId] = useState<string>(ACAP_DOCS[0].id);

  const activeDoc = ACAP_DOCS.find((d) => d.id === activeId) ?? ACAP_DOCS[0];

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* 4 Selector Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACAP_DOCS.map((doc) => {
            const isActive = doc.id === activeDoc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveId(doc.id)}
                className={`text-left rounded-xl p-5 border-2 transition-all flex flex-col justify-between gap-3 ${
                  isActive
                    ? "bg-[#083D6F] text-white border-[#083D6F] shadow-md ring-2 ring-[#F7D117]"
                    : "bg-[#f6f7fa] text-[#083D6F] border-slate-200 hover:border-[#083D6F] hover:bg-white"
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-2 ${
                      isActive
                        ? "bg-[#F7D117] text-[#083D6F]"
                        : "bg-[#083D6F]/10 text-[#083D6F]"
                    }`}
                  >
                    Official Schedule PDF
                  </span>
                  <h2 className="font-serif text-base sm:text-lg font-bold leading-snug">
                    {doc.label}
                  </h2>
                </div>
                <span
                  className={`text-xs font-bold inline-flex items-center gap-1 ${
                    isActive ? "text-[#F7D117]" : "text-[#178BAA]"
                  }`}
                >
                  <span>{isActive ? "Viewing Below ✓" : "View PDF"}</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Document Header & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#f6f7fa] rounded-xl border border-slate-200 p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Active Schedule / Notice Document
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
