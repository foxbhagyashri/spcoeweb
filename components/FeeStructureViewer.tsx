"use client";

import React, { useState } from "react";
import { ArrowRightIcon } from "./Icons";

interface FeeDoc {
  id: string;
  label: string;
  title: string;
  src: string;
  downloadName: string;
}

const FEE_DOCS: FeeDoc[] = [
  {
    id: "be",
    label: "B.E. Fees Structure",
    title: "Bachelor of Engineering (B.E.) Fee Structure (2026–27)",
    src: "/docs/BE-FEES-DETAILS-26-27.pdf",
    downloadName: "SPCOE-BE-FEES-DETAILS-26-27.pdf",
  },
  {
    id: "me",
    label: "M.E. Fees Structure",
    title: "Master of Engineering (M.E.) Fee Structure (2026–27)",
    src: "/docs/FEES-DETAILS-ME-2026-27.pdf",
    downloadName: "SPCOE-FEES-DETAILS-ME-2026-27.pdf",
  },
  {
    id: "mca",
    label: "MCA Fees Structure",
    title: "Master of Computer Applications (MCA) Fee Structure (2026–27)",
    src: "/docs/FEES-DETAILS-MCA-2026-27.pdf",
    downloadName: "SPCOE-FEES-DETAILS-MCA-2026-27.pdf",
  },
];

export default function FeeStructureViewer() {
  const [activeId, setActiveId] = useState<string>(FEE_DOCS[0].id);

  const activeDoc = FEE_DOCS.find((d) => d.id === activeId) ?? FEE_DOCS[0];

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Program Fee PDF Selector Cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          {FEE_DOCS.map((doc) => {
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
                    Official PDF
                  </span>
                  <h2 className="font-serif text-lg font-bold leading-snug">
                    {doc.label}
                  </h2>
                </div>
                <span
                  className={`text-xs font-bold inline-flex items-center gap-1 ${
                    isActive ? "text-[#F7D117]" : "text-[#178BAA]"
                  }`}
                >
                  <span>{isActive ? "Viewing Below ✓" : "View Fee PDF"}</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Active PDF Header & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#f6f7fa] rounded-xl border border-slate-200 p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Active Fee Document
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#083D6F] mt-0.5">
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
