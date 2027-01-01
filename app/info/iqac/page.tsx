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
    "NAAC - IQAC (Internal Quality Assurance Cell) | Sharadchandra Pawar College of Engineering (SPCOE)",
  description:
    "Internal Quality Assurance Cell (IQAC) of Sharadchandra Pawar College of Engineering (SPCOE) — Vision, Mission, Objectives, Functions, and NAAC Cycle I & II details.",
};

const IQAC_OBJECTIVES = [
  "To develop a system for conscious, consistent and catalytic improvement in the overall performance of the institution.",
  "To promote quality education and academic excellence.",
  "To ensure effective teaching-learning and evaluation processes.",
  "To encourage research, innovation and extension activities.",
  "To promote faculty development and student participation.",
  "To strengthen industry-institute interaction.",
  "To collect feedback from stakeholders and take appropriate actions.",
  "To ensure documentation and dissemination of quality initiatives.",
];

const IQAC_FUNCTIONS = [
  "Development and application of quality benchmarks.",
  "Preparation and implementation of the Annual Quality Assurance Report (AQAR).",
  "Organization of workshops, seminars and faculty development programmes.",
  "Collection and analysis of feedback from students and stakeholders.",
  "Promotion of research, innovation and best practices.",
  "Monitoring academic and administrative activities.",
  "Coordination of accreditation and quality assessment activities.",
];

const IQAC_FAQS = [
  {
    q: "What is the role of IQAC at SPCOE?",
    a: "The Internal Quality Assurance Cell (IQAC) was established to ensure continuous improvement in the quality of academic and administrative activities through systematic planning, monitoring, evaluation, and implementation of quality enhancement initiatives.",
  },
  {
    q: "How does IQAC support NAAC accreditation and quality benchmarks?",
    a: "IQAC coordinates accreditation and quality assessment activities, prepares and implements the Annual Quality Assurance Report (AQAR), develops quality benchmarks, and monitors academic and administrative processes in accordance with NAAC guidelines.",
  },
  {
    q: "Does IQAC collect feedback from students and stakeholders?",
    a: "Yes. Collecting and analyzing feedback from students, faculty, alumni, employers, and other stakeholders—and taking appropriate corrective actions—is one of the core objectives and functions of IQAC.",
  },
];

export default function IqacPage() {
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
              <span>Quality Assurance</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                NAAC - IQAC
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                COLLEGE_INFO.naacGrade,
                "Internal Quality Assurance Cell",
                "NAAC Cycle I & Cycle II",
                "Continuous Quality Improvement",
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
                Quality Assurance &amp; Accreditation
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                NAAC — Internal Quality Assurance Cell (IQAC)
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-3xl">
                Promoting academic excellence, strengthening teaching-learning
                processes, encouraging research and innovation, and ensuring
                continuous institutional quality improvement in accordance with
                NAAC guidelines.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Main Column */}
            <div className="lg:col-span-8 space-y-8">
              {/* About IQAC */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#083D6F] text-[#F7D117] flex items-center justify-center shrink-0">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                      Overview
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-[#083D6F]">
                      About IQAC
                    </h2>
                  </div>
                </div>

                <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                  <p>
                    The Internal Quality Assurance Cell (IQAC) of Sharadchandra
                    Pawar College of Engineering was established to ensure
                    continuous improvement in the quality of academic and
                    administrative activities of the institution.
                  </p>
                  <p>
                    IQAC plays a significant role in developing a quality
                    culture within the institution through systematic planning,
                    monitoring, evaluation, and implementation of various quality
                    enhancement initiatives.
                  </p>
                  <p>
                    The main objective of IQAC is to promote academic
                    excellence, improve teaching-learning processes, encourage
                    research and innovation, enhance institutional performance,
                    and ensure continuous quality improvement in accordance with
                    NAAC guidelines.
                  </p>
                </div>
              </div>

              {/* Vision & Mission of IQAC */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-[#083D6F] text-white rounded-2xl p-6 sm:p-7 shadow-md border-t-4 border-[#F7D117] space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#F7D117] text-[#083D6F] text-xs font-extrabold uppercase tracking-wider">
                    Vision of IQAC
                  </span>
                  <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
                    To establish a culture of quality, excellence and continuous
                    improvement in all academic and administrative activities of
                    the institution.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-slate-200 border-t-4 border-t-[#083D6F] space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#eaeef8] text-[#083D6F] text-xs font-extrabold uppercase tracking-wider">
                    Mission of IQAC
                  </span>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    To facilitate quality enhancement through innovative
                    practices, stakeholder participation, effective governance
                    and continuous institutional development.
                  </p>
                </div>
              </div>

              {/* Objectives of IQAC */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                    Core Mandate
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                    Objectives of IQAC
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {IQAC_OBJECTIVES.map((obj, idx) => (
                    <div
                      key={obj}
                      className="flex items-start gap-3 p-4 rounded-xl bg-[#f6f7fa] border border-slate-200"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#083D6F] text-[#F7D117] text-xs font-extrabold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {obj}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Functions of IQAC */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                    Key Responsibilities
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                    Functions of IQAC
                  </h2>
                </div>

                <ul className="space-y-3">
                  {IQAC_FUNCTIONS.map((fn) => (
                    <li
                      key={fn}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                      <span>{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* NAAC Cycle I & II */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                    Accreditation Cycles
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                    NAAC Cycle I &amp; Cycle II
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="p-5 rounded-xl bg-[#f6f7fa] border border-slate-200 space-y-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#083D6F] text-[#F7D117] text-xs font-bold">
                      Cycle I
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                      NAAC Cycle I
                    </h3>
                    <p className="text-sm text-slate-600">
                      Institutional assessment and accreditation records for
                      NAAC Cycle I.
                    </p>
                    <Link
                      href="/info/about-institute"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#083D6F] hover:text-[#178BAA]"
                    >
                      <span>View Institutional Profile</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="p-5 rounded-xl bg-[#eaeef8] border border-[#083D6F]/20 space-y-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F7D117] text-[#083D6F] text-xs font-bold">
                      Cycle II • {COLLEGE_INFO.naacGrade}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                      NAAC Cycle II
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-700 font-medium">
                      <li className="flex items-center gap-2">
                        <CheckBadgeIcon className="w-4 h-4 text-[#083D6F]" />
                        <span>NAAC Accreditation Certificate</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckBadgeIcon className="w-4 h-4 text-[#083D6F]" />
                        <span>NAAC Criteria Documentation</span>
                      </li>
                    </ul>
                    <Link
                      href="/info/aicte-feedback"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#083D6F] hover:text-[#178BAA]"
                    >
                      <span>View Regulatory &amp; Quality Records</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* IQAC Coordinator Card */}
              <div className="bg-[#083D6F] text-white rounded-2xl p-6 shadow-md border-t-4 border-[#F7D117] space-y-4">
                <div className="rounded-xl overflow-hidden border-2 border-[#F7D117] bg-white">
                  <img
                    src="/images/iqac-coordinator.jpg"
                    alt="Dr. Monika D. Rokade - IQAC Coordinator, SPCOE"
                    className="w-full h-72 object-cover object-top"
                  />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    IQAC Coordinator
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                    Dr. Monika D. Rokade
                  </h3>
                </div>

                <div className="bg-white/10 rounded-xl p-4 space-y-2 text-sm">
                  <div>
                    <span className="text-blue-200 text-[11px] uppercase font-bold block">
                      Accreditation Status
                    </span>
                    <span className="font-bold text-[#F7D117]">
                      NAAC Accredited - A Grade
                    </span>
                  </div>
                  <div>
                    <span className="text-blue-200 text-[11px] uppercase font-bold block">
                      Email
                    </span>
                    <a
                      href="mailto:monikarokade4@gmail.com"
                      className="font-semibold text-white hover:text-[#F7D117] break-all"
                    >
                      monikarokade4@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#083D6F]">
                  Quality &amp; Accreditation
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Sharadchandra Pawar College of Engineering (SPCOE), Otur is
                  proud to be a {COLLEGE_INFO.naacGrade} Accredited Institution
                  and ISO 9001:2015 Certified.
                </p>
                <div className="pt-3 border-t border-slate-200 space-y-2 text-sm">
                  <p>
                    <span className="text-slate-500 text-xs uppercase font-bold block">
                      Principal&apos;s Office
                    </span>
                    <a
                      href={`tel:${COLLEGE_INFO.rawPhone}`}
                      className="font-bold text-[#083D6F] hover:text-[#178BAA]"
                    >
                      {COLLEGE_INFO.phone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`mailto:${COLLEGE_INFO.email}`}
                      className="font-semibold text-slate-700 hover:text-[#083D6F] break-all"
                    >
                      {COLLEGE_INFO.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
                <h3 className="text-base font-extrabold text-[#083D6F]">
                  Related Quality Pages
                </h3>
                <Link
                  href="/info/nba"
                  className="flex items-center justify-between p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  <span>NBA Accreditation Readiness</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/info/aicte-feedback"
                  className="flex items-center justify-between p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  <span>AICTE Approvals &amp; EoA</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/info/mandatory-disclosure"
                  className="flex items-center justify-between p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  <span>Mandatory Disclosure</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/info/about-institute"
                  className="flex items-center justify-between p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  <span>About Institute</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-[#eaeef8] py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="text-center">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#083D6F]">
                Help &amp; Information
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {IQAC_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
                >
                  <summary className="flex items-center justify-between cursor-pointer font-bold text-[#083D6F] text-sm sm:text-base list-none">
                    <span>{faq.q}</span>
                    <span className="ml-4 text-xl font-bold text-[#083D6F] group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {faq.a}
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
