import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO, PROGRAMS, RECRUITERS, TESTIMONIALS } from "@/lib/spcoe-data";
import { PROGRAM_DETAIL_MAP } from "@/lib/program-details";
import { RecruiterLogo } from "@/components/RecruiterLogos";
import ProgramEnquiryPopup from "@/components/ProgramEnquiryPopup";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

export function generateStaticParams() {
  return PROGRAMS.map((prog) => ({
    id: prog.id,
  }));
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const program = PROGRAMS.find((p) => p.id === id);

  if (!program) {
    notFound();
  }

  const extra = PROGRAM_DETAIL_MAP[program.id] ?? PROGRAM_DETAIL_MAP["comp-eng"];
  const backHref =
    program.level === "UG"
      ? "/info/undergraduate-programs"
      : "/info/post-graduate-programs";
  const backLabel =
    program.level === "UG"
      ? "Undergraduate Programs"
      : "Postgraduate Programs";

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-[#083D6F] text-white py-14 border-b-4 border-[#F7D117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
            <nav className="text-xs text-slate-300 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-[#F7D117]">
                Home
              </Link>
              <span>/</span>
              <Link href={backHref} className="hover:text-[#F7D117]">
                {backLabel}
              </Link>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                {program.name}
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-[#F7D117] text-[#083D6F] text-xs font-extrabold">
                {program.degree} • {program.duration} ({program.semesters})
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">
                Intake: {program.intake}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">
                {COLLEGE_INFO.naacGrade} • SPPU Affiliated
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">
                DTE CAP Code: {COLLEGE_INFO.dteCode}
              </span>
            </div>

            <div className="max-w-4xl space-y-3">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                {program.degree} in {program.name}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {program.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
              >
                <span>Apply Now (2027–28)</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border-2 border-white text-white hover:bg-white/10 font-semibold text-sm transition-colors"
              >
                ← All {backLabel}
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Facts Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <article className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Duration
              </p>
              <p className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                {program.duration}
              </p>
            </article>
            <article className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Semesters
              </p>
              <p className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                {program.semesters}
              </p>
            </article>
            <article className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Sanctioned Intake
              </p>
              <p className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                {program.intake}
              </p>
            </article>
            <article className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                DTE CAP Code
              </p>
              <p className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                {COLLEGE_INFO.dteCode}
              </p>
            </article>
          </div>
        </section>

        {/* MITAOE-Style Section Jump Bar */}
        <div className="bg-[#eaeef8] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap gap-2">
            {[
              { label: "1. Overview", href: "#overview" },
              { label: "2. Curriculum", href: "#curriculum" },
              { label: "3. Labs", href: "#labs" },
              { label: "4. Faculty", href: "#faculty" },
              { label: "5. Placements & Job Profiles", href: "#careers" },
              { label: "6. Program Fees", href: "#fees" },
              { label: "7. Admission Process", href: "#admission-process" },
              { label: "8. Testimonials", href: "#testimonials" },
              { label: "9. FAQs", href: "#faq" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#083D6F] text-[#083D6F] hover:text-white text-xs font-bold border border-slate-200 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* 1. Overview / About the Program */}
        <section id="overview" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  01 • Overview / About the Program
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  Program Focus &amp; Objectives
                </h2>
              </div>

              <p className="text-slate-700 text-base leading-relaxed">
                {extra.overviewFocus}
              </p>

              <div className="space-y-2.5">
                <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                  Program Objectives
                </h3>
                <ul className="space-y-2.5">
                  {extra.objectives.map((obj) => (
                    <li
                      key={obj}
                      className="flex items-start gap-3 p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200"
                    >
                      <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-slate-700">
                        {obj}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-[#083D6F] text-white rounded-xl p-6 space-y-4 border-t-4 border-[#F7D117]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F7D117] text-[#083D6F] flex items-center justify-center shrink-0">
                  <GraduationCapIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#F7D117]">
                    Eligibility &amp; Affiliation
                  </p>
                  <h3 className="font-serif text-lg font-bold">
                    Admission Criteria
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-100 leading-relaxed">
                {extra.eligibility}
              </p>

              <dl className="grid grid-cols-2 gap-3 pt-2 border-t border-white/15 text-xs">
                <div className="bg-white/10 rounded-lg p-3">
                  <dt className="text-slate-300 uppercase tracking-wider text-[10px] font-bold">
                    Duration
                  </dt>
                  <dd className="font-serif text-base font-bold text-white mt-0.5">
                    {program.duration}
                  </dd>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <dt className="text-slate-300 uppercase tracking-wider text-[10px] font-bold">
                    Semesters
                  </dt>
                  <dd className="font-serif text-base font-bold text-white mt-0.5">
                    {program.semesters}
                  </dd>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <dt className="text-slate-300 uppercase tracking-wider text-[10px] font-bold">
                    Sanctioned Intake
                  </dt>
                  <dd className="font-serif text-base font-bold text-[#F7D117] mt-0.5">
                    {program.intake}
                  </dd>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <dt className="text-slate-300 uppercase tracking-wider text-[10px] font-bold">
                    DTE CAP Code
                  </dt>
                  <dd className="font-serif text-base font-bold text-[#F7D117] mt-0.5">
                    {COLLEGE_INFO.dteCode}
                  </dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-white/15 space-y-2 text-xs text-slate-200">
                <p>
                  <strong className="text-[#F7D117]">University:</strong>{" "}
                  {COLLEGE_INFO.affiliation}
                </p>
                <p>
                  <strong className="text-[#F7D117]">Approval:</strong>{" "}
                  {COLLEGE_INFO.approval}
                </p>
              </div>
              <Link
                href="/info/scholarships"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
              >
                <span>Scholarships &amp; Fee Waivers</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </aside>
          </div>
        </section>

        {/* 2. Curriculum & Learning Approach */}
        <section
          id="curriculum"
          className="py-16 bg-[#f6f7fa] border-y border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                02 • Curriculum &amp; Learning Approach
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Key Subjects &amp; Pedagogy
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                {extra.pedagogy}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {extra.subjects.map((subject, idx) => (
                <div
                  key={subject}
                  className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#083D6F] p-5 flex items-center gap-3 shadow-xs"
                >
                  <span className="w-8 h-8 rounded-md bg-[#F7D117] text-[#083D6F] font-extrabold text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="font-semibold text-[#083D6F] text-sm sm:text-base">
                    {subject}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Labs & Infrastructure */}
        <section id="labs" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                03 • Labs &amp; Infrastructure
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Department Laboratories &amp; Facilities
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {extra.labs.map((lab) => (
                <article
                  key={lab.name}
                  className="rounded-xl bg-[#f6f7fa] border border-slate-200 border-t-4 border-t-[#F7D117] p-6 space-y-2.5"
                >
                  <h3 className="font-serif text-xl font-bold text-[#083D6F]">
                    {lab.name}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {lab.description}
                  </p>
                </article>
              ))}
            </div>

            {program.id === "comp-eng" && (
              <div className="grid md:grid-cols-3 gap-6 pt-2">
                {[
                  {
                    src: "/images/labs/comp-lab-01.jpg",
                    title: "Computer Engineering Workstation Lab",
                  },
                  {
                    src: "/images/labs/comp-lab-02.jpg",
                    title: "ME Lab-II & Research Computing Facility",
                  },
                  {
                    src: "/images/labs/comp-lab-03.jpg",
                    title: "Software & UML Practical Lab Session",
                  },
                ].map((photo) => (
                  <div
                    key={photo.src}
                    className="rounded-xl bg-[#f6f7fa] border border-slate-200 overflow-hidden shadow-xs"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="px-4 py-3 text-sm font-bold text-[#083D6F]">
                      {photo.title}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {program.id === "aiml" && (
              <div className="pt-2 max-w-2xl">
                <div className="rounded-xl bg-[#f6f7fa] border border-slate-200 overflow-hidden shadow-xs">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src="/images/labs/aiml-lab-01.jpg"
                      alt="AI & ML Computing & Language Lab"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="px-4 py-3 text-sm font-bold text-[#083D6F]">
                    AI &amp; ML Computing &amp; Language Lab
                  </p>
                </div>
              </div>
            )}

            {program.id === "entc" && (
              <div className="grid md:grid-cols-3 gap-6 pt-2">
                {[
                  {
                    src: "/images/labs/entc-lab-01.jpg",
                    title: "Oscilloscope & Signal Analysis Lab",
                  },
                  {
                    src: "/images/labs/entc-lab-02.jpg",
                    title: "Digital Electronics & Breadboard Lab",
                  },
                  {
                    src: "/images/labs/entc-lab-03.jpg",
                    title: "Power Electronics & Circuit Testing Lab",
                  },
                ].map((photo) => (
                  <div
                    key={photo.src}
                    className="rounded-xl bg-[#f6f7fa] border border-slate-200 overflow-hidden shadow-xs"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="px-4 py-3 text-sm font-bold text-[#083D6F]">
                      {photo.title}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {program.id === "mech" && (
              <div className="grid md:grid-cols-3 gap-6 pt-2">
                {[
                  {
                    src: "/images/labs/mech-lab-01.jpg",
                    title: "Thermal & Fluid Mechanics (TMC) Lab",
                  },
                  {
                    src: "/images/labs/mech-lab-02.jpg",
                    title: "Central Machine Shop & Workshop",
                  },
                  {
                    src: "/images/labs/mech-lab-03.jpg",
                    title: "Heat Transfer & Fluid Machinery Lab",
                  },
                ].map((photo) => (
                  <div
                    key={photo.src}
                    className="rounded-xl bg-[#f6f7fa] border border-slate-200 overflow-hidden shadow-xs"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="px-4 py-3 text-sm font-bold text-[#083D6F]">
                      {photo.title}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {program.id === "mca" && (
              <div className="grid md:grid-cols-3 gap-6 pt-2">
                {[
                  {
                    src: "/images/labs/mca-lab-01.jpg",
                    title: "Central Computer Center & MCA Lab",
                  },
                  {
                    src: "/images/labs/mca-lab-02.jpg",
                    title: "Enterprise Software & Programming Lab",
                  },
                  {
                    src: "/images/labs/mca-lab-03.jpg",
                    title: "Application Development & UML Lab",
                  },
                ].map((photo) => (
                  <div
                    key={photo.src}
                    className="rounded-xl bg-[#f6f7fa] border border-slate-200 overflow-hidden shadow-xs"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="px-4 py-3 text-sm font-bold text-[#083D6F]">
                      {photo.title}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4. Faculty & Mentorship */}
        <section
          id="faculty"
          className="py-16 bg-[#eaeef8] border-y border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  04 • Faculty &amp; Mentorship
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F]">
                  Dedicated Faculty &amp; Outcome-Based Mentorship
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  {extra.facultyHighlight}
                </p>
              </div>
              {program.id === "mech" ? (
                <div className="lg:col-span-4 bg-[#083D6F] text-white rounded-xl p-5 flex items-center gap-4 border-t-4 border-[#F7D117]">
                  <img
                    src="/images/hod-mech.jpg"
                    alt="Prof. Jadhav Sachin Zambhar - HOD Mechanical Engineering"
                    className="w-20 h-24 rounded-xl object-cover object-top border-2 border-[#F7D117] bg-white shrink-0"
                  />
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F7D117]">
                      Head of Department
                    </p>
                    <p className="font-serif text-base font-bold text-white leading-snug">
                      Prof. Jadhav Sachin Zambhar
                    </p>
                    <p className="text-xs text-blue-100">
                      Department of Mechanical Engineering
                    </p>
                  </div>
                </div>
              ) : (
                <div className="lg:col-span-4 bg-[#083D6F] text-white rounded-xl p-5 space-y-2">
                  <p className="text-xs font-bold uppercase text-[#F7D117]">
                    Student Support
                  </p>
                  <p className="text-sm font-semibold">
                    1:15 Mentor-Mentee Guidance • Technical Clubs • Research &amp;
                    Paper Publishing Support
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. Placements & Job Profiles */}
        <section
          id="careers"
          className="py-16 bg-[#083D6F] text-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                  05 • Placements &amp; Job Profiles
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                  Industry Job Profiles &amp; Top Recruiters
                </h2>
                <p className="text-slate-200 text-sm sm:text-base mt-2 max-w-2xl">
                  Supported by SPCOE&apos;s Training &amp; Placement Cell (
                  {COLLEGE_INFO.tpCoordinator}) with aptitude, soft-skills, and
                  technical mock interview training.
                </p>
              </div>
              <a
                href="#enquiry"
                className="px-5 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm self-start transition-colors"
              >
                Enquire for Admissions
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {extra.careerRoles.map((role) => (
                <div
                  key={role}
                  className="p-4 rounded-xl bg-white/10 border border-white/15 flex items-center gap-3"
                >
                  <CheckBadgeIcon className="w-5 h-5 text-[#F7D117] shrink-0" />
                  <span className="font-semibold text-sm sm:text-base">
                    {role}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-white/10 border border-white/15 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F7D117] text-center mb-5">
                Prominent Recruiters
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {RECRUITERS.map((company) => (
                  <div
                    key={company}
                    className="px-4 py-3.5 rounded-lg bg-white flex items-center justify-center min-h-[60px]"
                  >
                    <RecruiterLogo name={company} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Program Fees & Refundable Caution Money Deposit */}
        <section id="fees" className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  06 • Program Fees &amp; Deposit (A.Y. 2026–27)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  Program Fees &amp; Refundable Caution Money Deposit
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-1.5 max-w-2xl">
                  Official category-wise {program.degree} fee structure for A.Y.
                  2026–27 as regulated by the Fee Regulating Authority (FRA),
                  Government of Maharashtra.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 self-start">
                <a
                  href={
                    program.degree === "MCA"
                      ? "/docs/FEES-DETAILS-MCA-2026-27.pdf"
                      : program.degree === "M.E."
                        ? "/docs/FEES-DETAILS-ME-2026-27.pdf"
                        : "/docs/BE-FEES-DETAILS-26-27.pdf"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-md bg-[#083D6F] hover:bg-[#05294c] text-white text-sm font-bold transition-colors"
                >
                  View Official Fee PDF
                </a>
                <Link
                  href="/info/scholarships"
                  className="px-5 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] text-sm font-bold transition-colors"
                >
                  Explore Scholarships →
                </Link>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                        <th className="py-3.5 px-4 font-bold">Category</th>
                        <th className="py-3.5 px-4 font-bold">Tuition Fee</th>
                        <th className="py-3.5 px-4 font-bold">
                          Development Fee
                        </th>
                        <th className="py-3.5 px-4 font-bold">Other Fee</th>
                        <th className="py-3.5 px-4 font-bold">Total Fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {(program.degree === "MCA"
                        ? [
                          {
                            cat: "OPEN / OBC / EBC / EWS / SEBC (Boys)",
                            tuition: "₹40,909",
                            dev: "₹8,182",
                            other: "₹0",
                            total: "₹49,091",
                          },
                          {
                            cat: "OPEN / OBC / EBC / EWS / SEBC (Girls)",
                            tuition: "₹0",
                            dev: "₹8,182",
                            other: "₹0",
                            total: "₹8,182",
                          },
                          {
                            cat: "SC / ST (Boys & Girls)",
                            tuition: "₹0",
                            dev: "₹0",
                            other: "₹0",
                            total: "₹0",
                          },
                          {
                            cat: "DT / VJ / NT / SBC (Boys & Girls)",
                            tuition: "₹0",
                            dev: "₹8,182",
                            other: "₹0",
                            total: "₹8,182",
                          },
                          {
                            cat: "TFWS (Boys & Girls)",
                            tuition: "₹0",
                            dev: "₹8,182",
                            other: "₹0",
                            total: "₹8,182",
                          },
                        ]
                        : program.degree === "M.E."
                          ? [
                            {
                              cat: "Full FRA Approved Fee (M.E.)",
                              tuition: "₹64,035",
                              dev: "₹8,965",
                              other: "₹0",
                              total: "₹73,000",
                            },
                            {
                              cat: "OPEN / OBC / EBC / EWS / SEBC (Boys)",
                              tuition: "₹32,017",
                              dev: "₹8,965",
                              other: "₹0",
                              total: "₹40,982",
                            },
                            {
                              cat: "OPEN / OBC / EBC / EWS / SEBC (Girls)",
                              tuition: "₹0",
                              dev: "₹8,965",
                              other: "₹0",
                              total: "₹8,965",
                            },
                            {
                              cat: "SC / ST (Boys & Girls)",
                              tuition: "₹0",
                              dev: "₹0",
                              other: "₹0",
                              total: "₹0",
                            },
                            {
                              cat: "DT / VJ / NT / SBC (Boys & Girls)",
                              tuition: "₹0",
                              dev: "₹8,965",
                              other: "₹0",
                              total: "₹8,965",
                            },
                          ]
                          : [
                            {
                              cat: "Full FRA Approved Fee (B.E.)",
                              tuition: "₹67,901",
                              dev: "₹9,099",
                              other: "₹0",
                              total: "₹77,000",
                            },
                            {
                              cat: "OPEN / OBC / EBC / EWS / SEBC (Boys)",
                              tuition: "₹33,950",
                              dev: "₹9,099",
                              other: "₹0",
                              total: "₹43,049",
                            },
                            {
                              cat: "OPEN / OBC / EBC / EWS / SEBC (Girls)",
                              tuition: "₹0",
                              dev: "₹9,099",
                              other: "₹0",
                              total: "₹9,099",
                            },
                            {
                              cat: "SC / ST (Boys & Girls)",
                              tuition: "₹0",
                              dev: "₹0",
                              other: "₹0",
                              total: "₹0",
                            },
                            {
                              cat: "DT / VJ / NT / SBC (Boys & Girls)",
                              tuition: "₹0",
                              dev: "₹9,099",
                              other: "₹0",
                              total: "₹9,099",
                            },
                            {
                              cat: "TFWS (Boys & Girls)",
                              tuition: "₹0",
                              dev: "₹9,099",
                              other: "₹0",
                              total: "₹9,099",
                            },
                          ]
                      ).map((row) => (
                        <tr key={row.cat} className="hover:bg-[#f6f7fa]">
                          <td className="py-3 px-4 font-bold text-[#083D6F]">
                            {row.cat}
                          </td>
                          <td className="py-3 px-4 text-slate-700">
                            {row.tuition}
                          </td>
                          <td className="py-3 px-4 text-slate-700">
                            {row.dev}
                          </td>
                          <td className="py-3 px-4 text-slate-700">
                            {row.other}
                          </td>
                          <td className="py-3 px-4 font-extrabold text-[#083D6F]">
                            {row.total}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-xl bg-[#f6f7fa] border border-slate-200 border-t-4 border-t-[#083D6F] p-6 space-y-3">
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#F7D117] text-[#083D6F] text-xs font-extrabold">
                  One-Time • Refundable
                </span>
                <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                  Refundable Caution Money Deposit
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A one-time refundable Caution Money / Library &amp; Laboratory
                  deposit is collected at the time of admission as per
                  institutional norms and is{" "}
                  <strong className="text-[#083D6F]">100% refundable</strong>{" "}
                  upon completion of the degree.
                </p>
                <p className="text-xs text-slate-500">
                  Contact Accounts Cell: <strong>{COLLEGE_INFO.phone}</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Admission Process */}
        <section
          id="admission-process"
          className="py-16 bg-[#f6f7fa] border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                07 • Step-by-Step Guide
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Admission Process (2027–28)
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  step: "01",
                  title: "Entrance Examination",
                  desc:
                    program.level === "UG"
                      ? "Appear for MHT-CET or JEE Main (or hold an Engineering Diploma for Direct Second Year)."
                      : "Appear for GATE (for M.E.) or MAH-MCA-CET (for MCA).",
                },
                {
                  step: "02",
                  title: "CET Cell Registration",
                  desc: "Register online on the Maharashtra State CET Cell CAP portal and complete document verification.",
                },
                {
                  step: "03",
                  title: `Choose DTE Code ${COLLEGE_INFO.dteCode}`,
                  desc: `Fill your CAP option form selecting Sharadchandra Pawar College of Engineering (Code: ${COLLEGE_INFO.dteCode}) for ${program.shortName}.`,
                },
                {
                  step: "04",
                  title: "Reporting & Confirmation",
                  desc: "Report to the SPCOE Otur campus with original documents, fee/scholarship forms, and confirm admission.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#F7D117] p-6 space-y-2.5 shadow-xs"
                >
                  <span className="inline-flex w-9 h-9 rounded-lg bg-[#083D6F] text-[#F7D117] font-extrabold text-sm items-center justify-center">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Student Testimonials */}
        <section id="testimonials" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                08 • Student Voices
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Student Testimonials
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-xl bg-[#f6f7fa] border border-slate-200 p-6 flex flex-col justify-between gap-5"
                >
                  <p className="font-serif text-base text-slate-800 leading-relaxed">
                    “{t.quote}”
                  </p>
                  <footer className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-[#083D6F] text-[#F7D117] font-bold text-sm flex items-center justify-center shrink-0">
                      {t.initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#083D6F]">
                        {t.name}
                      </p>
                      <p className="text-xs text-slate-600">{t.role}</p>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQs */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                09 • Program FAQs
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  question: `What is the duration and intake for ${program.degree} in ${program.name}?`,
                  answer: `The ${program.degree} in ${program.name} is a ${program.duration} (${program.semesters}) program with a sanctioned intake of ${program.intake}, affiliated to Savitribai Phule Pune University (SPPU).`,
                },
                {
                  question: "What is the DTE CAP Code for applying to this program?",
                  answer: `Use DTE CAP Code ${COLLEGE_INFO.dteCode} when selecting Sharadchandra Pawar College of Engineering in the Maharashtra State CET Cell CAP rounds.`,
                },
                {
                  question: "Is the Caution Money Deposit refundable?",
                  answer:
                    "Yes. The Caution Money Deposit collected at admission is 100% refundable upon successful completion of the program, subject to library and laboratory clearance.",
                },
                {
                  question: "Are scholarships and hostel facilities available?",
                  answer:
                    "Yes. Eligible CAP-admitted students receive MahaDBT state scholarships (EBC, OBC, SC/ST, VJNT, SBC, Minority), and separate boys & girls hostels (200+ capacity) are available on campus.",
                },
              ].map((faq, idx) => (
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

        {/* 10. Enquiry Form & Footer */}
        <AdmissionEnquiryAndFooter />
      </main>

      {/* Auto-popup enquiry form (opens after 5s, auto-closes after 5s) */}
      <ProgramEnquiryPopup programTitle={`${program.degree} in ${program.name}`} />
    </div>
  );
}
