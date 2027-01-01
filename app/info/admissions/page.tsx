import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const ADMISSION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScpPm22zq_uudBAE-Jcyd8bC0dqXzxSbrQ-w9wsQ19fIvf97g/viewform";

const ADMISSION_TRACKS = [
  {
    title: "First Year B.E. (4 Years • 8 Semesters)",
    eligibility:
      "10+2 (PCM) with valid MHT-CET or JEE Main score through Maharashtra State CET Cell CAP rounds (DTE Code: 06322).",
  },
  {
    title: "Direct Second Year B.E. — DSE (3 Years • 6 Semesters)",
    eligibility:
      "Diploma in Engineering / B.Sc. graduates eligible via State CET Cell Direct Second Year CAP counseling.",
  },
  {
    title: "M.E. Computer & M.E. VLSI (2 Years • 4 Semesters)",
    eligibility:
      "B.E. / B.Tech. in relevant engineering branch with valid GATE score or State CAP eligibility.",
  },
  {
    title: "Master of Computer Applications — MCA (2 Years • 4 Semesters)",
    eligibility:
      "Recognized Bachelor's degree with Mathematics at 10+2 or graduation level and valid MAH-MCA-CET score.",
  },
];

const ADMISSION_FAQS = [
  {
    question: "How do I submit the online admission enquiry / application form?",
    answer:
      "Click the 'Fill Online Admission Form' button on this page to submit your details directly via our official SPCOE Google Admission Form, or contact our Admission Helpline at +91 94033 45000.",
  },
  {
    question: "What is the DTE CAP Code for SPCOE?",
    answer: `The official DTE CAP Code for Sharadchandra Pawar College of Engineering is ${COLLEGE_INFO.dteCode} (Institute Code: ${COLLEGE_INFO.instituteCode}).`,
  },
  {
    question: "Where can I check the fee structure and scholarships?",
    answer:
      "You can view official B.E., M.E., and MCA Fee Structure PDFs on the Fee Structure page and MahaDBT scholarship schemes on the Scholarships page.",
  },
];

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-[#083D6F] text-white py-14 border-b-4 border-[#F7D117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
            <nav className="text-xs text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-[#F7D117]">
                Home
              </Link>
              <span>/</span>
              <span>Admissions</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                Admissions 2027–28
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                `DTE CAP Code: ${COLLEGE_INFO.dteCode}`,
                `Institute Code: ${COLLEGE_INFO.instituteCode}`,
                "AICTE & SPPU Approved",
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

            <div className="max-w-4xl space-y-3">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                B.E. • M.E. • MCA Admissions
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Admissions 2027–28
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Apply online through our official Admission Form or participate
                in Maharashtra State CET Cell CAP rounds using DTE Code{" "}
                <strong>{COLLEGE_INFO.dteCode}</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={ADMISSION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm sm:text-base shadow-md transition-colors"
              >
                <span>Fill Online Admission Form</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <Link
                href="/info/fee-structure"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border-2 border-white text-white hover:bg-white/10 font-semibold text-sm transition-colors"
              >
                View Fee Structure (PDF)
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Online Form Highlight + Eligibility Tracks */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-[#083D6F] text-white rounded-xl p-6 sm:p-8 border-l-8 border-[#F7D117] flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                    Official Online Admission Form
                  </span>
                  <h2 className="font-serif text-2xl font-bold">
                    Register Your Admission Application Online
                  </h2>
                  <p className="text-sm text-slate-200 max-w-xl">
                    Submit your academic details and preferred branch through our
                    official Google Form for CAP counseling and Institute Level
                    / ACAP admission assistance.
                  </p>
                </div>
                <a
                  href={ADMISSION_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Open Admission Form</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Eligibility &amp; Programs
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                    Admission Tracks at SPCOE
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {ADMISSION_TRACKS.map((track) => (
                    <div
                      key={track.title}
                      className="p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 border-t-4 border-t-[#083D6F] space-y-1.5"
                    >
                      <h3 className="font-serif font-bold text-[#083D6F] text-base">
                        {track.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {track.eligibility}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#083D6F] text-[#F7D117] flex items-center justify-center shrink-0">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                      Admissions Resources
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                      Quick Links
                    </h3>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={ADMISSION_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3.5 rounded-lg bg-[#F7D117]/25 border border-[#F7D117] hover:bg-[#F7D117]/40 text-sm font-bold text-[#083D6F]"
                  >
                    Official Google Admission Form ↗
                  </a>
                  <Link
                    href="/info/fee-structure"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                  >
                    Fee Structure (B.E., M.E., MCA) →
                  </Link>
                  <Link
                    href="/info/scholarships"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                  >
                    Scholarships &amp; MahaDBT →
                  </Link>
                  <Link
                    href="/info/undergraduate-programs"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                  >
                    Undergraduate Programs (B.E.) →
                  </Link>
                  <Link
                    href="/info/post-graduate-programs"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                  >
                    Postgraduate Programs (M.E./MCA) →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Admission Cell
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {ADMISSION_FAQS.map((faq, idx) => (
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

        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
