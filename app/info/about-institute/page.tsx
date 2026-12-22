import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const INSTITUTE_METRICS = [
  { label: "NAAC Accreditation", value: "Grade 'A'", sub: "Quality Assured Institution" },
  {
    label: "Prestigious Recognition",
    value: "Award 2024",
    sub: "Engineering Institute of the Year",
  },
  {
    label: "University Affiliation",
    value: "SPPU, Pune",
    sub: "AICTE & DTE Maharashtra Approved",
  },
  {
    label: "DTE CAP Code",
    value: COLLEGE_INFO.dteCode,
    sub: `Institute Code: ${COLLEGE_INFO.instituteCode}`,
  },
];

const CORE_PILLARS = [
  {
    title: "Academic Excellence",
    detail:
      "Outcome-based SPPU curriculum delivery, continuous assessment, and dedicated faculty mentorship.",
  },
  {
    title: "Quality Education",
    detail:
      "NAAC 'A' Grade standards with modern laboratories, central library resources, and ICT-enabled classrooms.",
  },
  {
    title: "Innovation",
    detail:
      "Experiential learning, project-based engineering, and industry-aligned technical practices.",
  },
  {
    title: "Student Success",
    detail:
      "Holistic development combining technical competence, critical thinking, creativity, and ethical values.",
  },
];

const INSTITUTE_FAQS = [
  {
    question: "What recognitions has SPCOE Otur achieved?",
    answer:
      "Sharadchandra Pawar College of Engineering (SPCOE), Otur, is a NAAC 'A' Grade Accredited Institution and the recipient of the prestigious 'Engineering Institute of the Year Award 2024.'",
  },
  {
    question: "Which university is SPCOE affiliated to?",
    answer:
      "SPCOE is permanently affiliated to Savitribai Phule Pune University (SPPU), approved by AICTE New Delhi, and recognized by DTE Maharashtra (CAP Code: 06322).",
  },
  {
    question: "How does SPCOE prepare students for industry careers?",
    answer:
      "Through industry interaction, experiential learning, skill development, innovative academic practices, and a dedicated Training & Placement Cell, SPCOE equips students with strong technical knowledge and practical competencies.",
  },
  {
    question: "Where is the SPCOE campus located?",
    answer: COLLEGE_INFO.campusAddress,
  },
];

export default function AboutInstitutePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Page Banner */}
        <section className="bg-[#083D6F] text-white py-14 border-b-4 border-[#F7D117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
            <nav className="text-xs text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-[#F7D117]">
                Home
              </Link>
              <span>/</span>
              <span>About Us</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                About Institute
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                "NAAC A Grade Accredited Institution",
                "Engineering Institute of the Year Award 2024",
                "Approved by AICTE",
                "Affiliated to SPPU, Pune",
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

            <div className="max-w-4xl space-y-3">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                About Institute • Since 2009
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight uppercase">
                Sharadchandra Pawar College of Engineering (SPCOE)
              </h1>
              <p className="text-slate-200 text-base sm:text-lg italic border-l-4 border-[#F7D117] pl-4">
                “SPCOE – Building Engineers, Creating Opportunities, Shaping the
                Future.”
              </p>
            </div>
          </div>
        </section>

        {/* Key Institute Metrics */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {INSTITUTE_METRICS.map((item) => (
              <article key={item.label} className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {item.sub}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-8 space-y-6">
              <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Recognition &amp; Institutional Commitment
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                    NAAC &lsquo;A&rsquo; Grade &amp; Engineering Institute of the
                    Year 2024
                  </h2>
                </div>

                <p className="text-slate-700 leading-relaxed text-base">
                  <strong className="text-[#083D6F]">
                    Sharadchandra Pawar College of Engineering (SPCOE), Otur,
                  </strong>{" "}
                  is proud to be recognized as a{" "}
                  <strong className="text-[#083D6F]">
                    NAAC A Grade Accredited Institution
                  </strong>{" "}
                  and the recipient of the prestigious{" "}
                  <strong className="text-[#083D6F]">
                    “Engineering Institute of the Year Award 2024.”
                  </strong>
                </p>

                <p className="text-slate-700 leading-relaxed text-base">
                  These prestigious recognitions reflect our unwavering
                  commitment to academic excellence, innovation, quality
                  education, industry-oriented learning, and the holistic
                  development of our students.
                </p>

                <p className="text-slate-700 leading-relaxed text-base">
                  This achievement stands as a testament to the collective
                  dedication and continuous efforts of our management,
                  principal, faculty members, staff, students, alumni, and
                  stakeholders, who work together to foster an educational
                  environment that promotes knowledge, innovation, research, and
                  professional excellence.
                </p>
              </article>

              <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Empowering Future Engineers
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                    Industry-Oriented &amp; Experiential Learning
                  </h2>
                </div>

                <p className="text-slate-700 leading-relaxed text-base">
                  At SPCOE, we are committed to empowering the next generation of
                  engineers with strong technical knowledge, practical
                  competencies, critical thinking abilities, creativity, and
                  ethical values. Through industry interaction, experiential
                  learning, skill development, and innovative academic
                  practices, we strive to prepare our students to meet the
                  challenges and opportunities of a rapidly evolving
                  technological world.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  {CORE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 border-t-4 border-t-[#083D6F]"
                    >
                      <h3 className="font-serif font-bold text-[#083D6F] text-base">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="bg-[#083D6F] text-white rounded-xl p-6 sm:p-8 shadow-md space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                  Academic Excellence. Quality Education. Innovation. Student
                  Success.
                </p>
                <p className="font-serif text-xl sm:text-2xl font-bold leading-snug">
                  SPCOE – Building Engineers, Creating Opportunities, Shaping
                  the Future.
                </p>
              </article>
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
                      Explore SPCOE
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                      Institutional Links
                    </h3>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Link
                    href="/info/principal-message"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="text-xs font-bold uppercase text-[#178BAA]">
                      Principal&apos;s Message
                    </p>
                    <p className="font-serif font-bold text-[#083D6F] text-sm mt-0.5">
                      {COLLEGE_INFO.principal.name}
                    </p>
                  </Link>

                  <Link
                    href="/info/vision-mission"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="font-bold text-[#083D6F] text-sm">
                      Vision &amp; Mission →
                    </p>
                  </Link>

                  <Link
                    href="/info/about-trust"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="font-bold text-[#083D6F] text-sm">
                      About Trust (SGMSPM) →
                    </p>
                  </Link>

                  <Link
                    href="/info/mandatory-disclosure"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="font-bold text-[#083D6F] text-sm">
                      Mandatory Disclosure →
                    </p>
                  </Link>
                </div>

                <Link
                  href="/#programs"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
                >
                  <span>Explore Academic Programs</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                About SPCOE Otur
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {INSTITUTE_FAQS.map((faq, idx) => (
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
