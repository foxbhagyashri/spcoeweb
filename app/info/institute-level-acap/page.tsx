import Link from "next/link";
import Header from "@/components/Header";
import AcapPdfViewer from "@/components/AcapPdfViewer";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import { CheckBadgeIcon } from "@/components/Icons";

export default function InstituteLevelAcapPage() {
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
              <span>Admissions</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                Institute Level / ACAP Admissions
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                `DTE CAP Code: ${COLLEGE_INFO.dteCode}`,
                "State CET Cell Norms",
                "FE • DSE • M.E. • MCA",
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
                Institute Level / ACAP Admissions
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Official Institute Level and Against CAP (ACAP) admission
                schedules and notices for First Year Engineering, Direct Second
                Year (DSE), M.E., and MCA.
              </p>
            </div>
          </div>
        </section>

        {/* 4 ACAP PDFs Viewer */}
        <AcapPdfViewer />

        {/* Enquiry Form & Footer */}
        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
