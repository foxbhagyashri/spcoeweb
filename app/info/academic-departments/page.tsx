import Link from "next/link";
import Header from "@/components/Header";
import AcademicDepartmentsClient from "@/components/AcademicDepartmentsClient";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import { CheckBadgeIcon } from "@/components/Icons";

const DEPARTMENT_FAQS = [
  {
    question: "Which academic departments are active at SPCOE Otur?",
    answer:
      "SPCOE has departments for Computer Engineering, Artificial Intelligence & Machine Learning (AI & ML), Electronics & Telecommunication (E&TC), Mechanical Engineering, Master of Computer Applications (MCA), and Applied Sciences & Humanities (First Year Engineering).",
  },
  {
    question: "How can students contact a Head of Department (HOD)?",
    answer: `Students and parents can reach out to the respective HOD office through the department notice boards, by calling ${COLLEGE_INFO.phone}, or by emailing ${COLLEGE_INFO.email}.`,
  },
  {
    question: "Do all departments have dedicated laboratories and project support?",
    answer:
      "Yes. Each department is equipped with specialized hardware, licensed engineering software, high-speed campus Wi-Fi, and faculty mentorship for mini-projects, hackathons, and final-year capstones.",
  },
  {
    question: "How do departments support placements and internships?",
    answer:
      "Every department works closely with the Training & Placement Cell and Industry-Institute Interaction Cell (IIIC) to conduct technical bootcamps, aptitude grooming, industrial visits, and campus recruitment drives.",
  },
];

export default function AcademicDepartmentsPage() {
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
              <span>Academics</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                Academic Departments
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                COLLEGE_INFO.naacGrade,
                "AICTE Approved",
                "SPPU Affiliated",
                `DTE Code: ${COLLEGE_INFO.dteCode}`,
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
                Academics &amp; Leadership • {COLLEGE_INFO.shortName}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Academic Departments
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Explore SPCOE&apos;s engineering, computing, and applied science
                departments, meet our Heads of Departments (HODs), and discover
                our laboratories.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Department Tabs + HOD Profile & Details */}
        <AcademicDepartmentsClient />

        {/* Frequently Asked Questions */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Academic Departments
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {DEPARTMENT_FAQS.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group bg-white rounded-lg border border-slate-200 overflow-hidden"
                >
                  <summary className="cursor-pointer px-5 py-4 font-bold text-[#083D6F] text-sm sm:text-base flex items-center justify-between gap-4 list-none">
                    <span>{faq.question}</span>
                    <span className="text-[#083D6F] bg-[#F7D117] w-6 h-6 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry Form & Footer */}
        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
