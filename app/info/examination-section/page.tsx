import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title:
    "Examination Section | Sharadchandra Pawar College of Engineering (SPCOE)",
  description:
    "Official Savitribai Phule Pune University (SPPU) Examination Section links for Exam Forms Online, Results, and Syllabus at SPCOE, Otur.",
};

const EXAM_LINKS = [
  {
    title: "Exam Forms Online",
    subtitle: "SPPU Online Examination Form Portal",
    description:
      "Fill and submit Savitribai Phule Pune University (SPPU) semester examination forms online.",
    href: "https://exam.unipune.ac.in/Pages/ExamFormsOnline.html",
  },
  {
    title: "Results",
    subtitle: "SPPU University Examination Results",
    description:
      "Check and download official Savitribai Phule Pune University (SPPU) examination results.",
    href: "https://exam.unipune.ac.in/Pages/results.html",
  },
  {
    title: "Syllabus",
    subtitle: "SPPU Official Curriculum & Syllabi",
    description:
      "Access and download official Savitribai Phule Pune University (SPPU) course syllabi.",
    href: "https://www.unipune.ac.in/university_files/syllabi.htm",
  },
];

export default function ExaminationSectionPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-[#083D6F] text-white py-14 border-b-4 border-[#F7D117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
            <nav className="text-xs text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-[#F7D117]">
                Home
              </Link>
              <span>/</span>
              <span>Academics</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                Examination Section
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                "Affiliated to Savitribai Phule Pune University (SPPU)",
                `DTE CAP Code: ${COLLEGE_INFO.dteCode}`,
                COLLEGE_INFO.naacGrade,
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
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                SPPU Examination Portal
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Examination Section
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Direct access to official Savitribai Phule Pune University
                (SPPU) Examination Forms, Results, and Syllabi.
              </p>
            </div>
          </div>
        </section>

        {/* Official SPPU Examination Links */}
        <section className="py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Official University Portals
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Important Examination Links
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {EXAM_LINKS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-slate-200 border-t-4 border-t-[#083D6F] shadow-sm hover:shadow-md transition-shadow p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-[#083D6F] text-[#F7D117] flex items-center justify-center">
                      <GraduationCapIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                        {item.subtitle}
                      </p>
                      <h3 className="font-serif text-xl font-bold text-[#083D6F] mt-1">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-extrabold text-sm transition-colors shadow-sm"
                  >
                    <span>View</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
