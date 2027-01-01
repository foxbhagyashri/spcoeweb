import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import AictePdfViewer from "@/components/AictePdfViewer";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import { CheckBadgeIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title:
    "AICTE Approvals & EoA Reports | Sharadchandra Pawar College of Engineering (SPCOE)",
  description:
    "View and download official AICTE First Approval and Extension of Approval (EoA) reports for Sharadchandra Pawar College of Engineering (SPCOE), Otur from 2009–10 to 2025–26.",
};

export default function AictePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Page Banner */}
        <section className="bg-[#083D6F] text-white py-14 border-b-4 border-[#F7D117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
            <nav className="text-xs text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-[#F7D117]">
                Home
              </Link>
              <span>/</span>
              <span>Campus Life</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">AICTE</span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                "Approved by AICTE, New Delhi",
                `DTE CAP Code: ${COLLEGE_INFO.dteCode}`,
                COLLEGE_INFO.naacGrade,
                "EoA Reports 2009–10 to 2025–26",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-slate-100"
                >
                  <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F7D117]" />
                  {badge}
                </span>
              ))}
            </div>

            <div className="max-w-4xl space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                AICTE Approvals &amp; EoA Reports
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Official All India Council for Technical Education (AICTE)
                First Approval and year-wise Extension of Approval (EoA)
                documents for Sharadchandra Pawar College of Engineering
                (SPCOE), Otur.
              </p>
            </div>
          </div>
        </section>

        {/* All 17 AICTE Approval / EoA PDFs Viewer */}
        <AictePdfViewer />

        {/* Enquiry Form & Footer */}
        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
