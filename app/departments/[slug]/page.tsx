import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO, RECRUITERS } from "@/lib/spcoe-data";
import { DEPARTMENT_DETAILS } from "@/lib/department-details";
import { RecruiterLogo } from "@/components/RecruiterLogos";
import AimlDepartmentExtras from "@/components/AimlDepartmentExtras";
import EntcDepartmentExtras from "@/components/EntcDepartmentExtras";
import CompEngDepartmentExtras from "@/components/CompEngDepartmentExtras";
import VlsiDepartmentExtras from "@/components/VlsiDepartmentExtras";
import McaDepartmentExtras from "@/components/McaDepartmentExtras";
import MechDepartmentExtras from "@/components/MechDepartmentExtras";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/Icons";

export function generateStaticParams() {
  return DEPARTMENT_DETAILS.map((dept) => ({
    slug: dept.slug,
  }));
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = DEPARTMENT_DETAILS.find((d) => d.slug === slug);

  if (!dept) {
    notFound();
  }

  const departmentFaqs = [
    {
      question: `Which programs are offered by the ${dept.name}?`,
      answer: `${dept.name} offers ${dept.programsOffered} with a sanctioned intake of ${dept.intake}, affiliated to Savitribai Phule Pune University (SPPU).`,
    },
    {
      question: "What laboratory facilities are available in this department?",
      answer: `The department features ${dept.labs.map((l) => l.name).join(", ")}, along with high-speed campus Wi-Fi and Central Digital Library access.`,
    },
    {
      question: "How does the department support student placements?",
      answer:
        "Through the Training & Placement Cell and Industry-Institute Interaction Cell (IIIC), students receive aptitude training, technical workshops, and campus recruitment drives.",
    },
    {
      question: "What is the DTE CAP Code for admission to this department?",
      answer: `Use DTE CAP Code ${COLLEGE_INFO.dteCode} during Maharashtra State CET Cell CAP rounds to select Sharadchandra Pawar College of Engineering.`,
    },
  ];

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
              <Link
                href="/info/academic-departments"
                className="hover:text-[#F7D117]"
              >
                Academic Departments
              </Link>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                {dept.shortName}
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-[#F7D117] text-[#083D6F] text-xs font-extrabold">
                {dept.programsOffered}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">
                Intake: {dept.intake}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">
                {COLLEGE_INFO.naacGrade} • DTE Code: {COLLEGE_INFO.dteCode}
              </span>
            </div>

            <div className="max-w-4xl space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                {dept.name}
              </h1>
              <p className="text-slate-200 text-sm sm:text-base">
                {dept.duration} • Affiliated to {COLLEGE_INFO.affiliation}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={dept.programLink}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
              >
                <span>View Program Curriculum &amp; Fees</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/info/academic-departments"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border-2 border-white text-white hover:bg-white/10 font-semibold text-sm transition-colors"
              >
                ← All Academic Departments
              </Link>
            </div>
          </div>
        </section>

        {/* Section Jump Bar */}
        <div className="bg-[#eaeef8] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap gap-2">
            {[
              { label: "1. HOD Message", href: "#hod" },
              { label: "2. Vision & Mission", href: "#vision-mission" },
              { label: "3. PEOs & PSOs", href: "#peo-pso" },
              { label: "4. Laboratories", href: "#labs" },
              { label: "5. Faculty", href: "#faculty" },
              { label: "6. Placements", href: "#placements" },
              { label: "7. FAQs", href: "#faq" },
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

        {/* 1. Message from the Head of Department (HOD) */}
        <section
          id="hod"
          className="py-16 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="bg-[#f6f7fa] rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 flex flex-col items-center text-center space-y-3 bg-white rounded-xl p-6 border border-slate-200">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#F7D117] to-[#e5bf0d] p-1 shadow-lg">
                  {dept.slug === "mech" ? (
                    <img
                      src="/images/hod-mech.jpg"
                      alt={dept.hod.name}
                      className="w-full h-full rounded-full object-cover object-top bg-white"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#083D6F] flex flex-col items-center justify-center text-white">
                      <span className="font-serif text-3xl font-extrabold text-[#F7D117]">
                        {dept.hod.initials}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-slate-300 mt-0.5">
                        HOD Profile
                      </span>
                    </div>
                  )}
                </div>
                <div>
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#F7D117] text-[#083D6F] text-[11px] font-extrabold uppercase">
                    Head of Department
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#083D6F] mt-1.5">
                    {dept.hod.name}
                  </h2>
                  <p className="text-xs font-semibold text-[#178BAA]">
                    {dept.hod.designation}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {dept.hod.qualification}
                  </p>
                </div>

                <div className="w-full pt-3 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                  <a
                    href={`tel:${(dept.hod.contactPhone ?? COLLEGE_INFO.rawPhone).replace(/\s+/g, "")}`}
                    className="flex items-center justify-center gap-2 hover:text-[#083D6F] font-semibold"
                  >
                    <PhoneIcon className="w-4 h-4 text-[#083D6F]" />
                    <span>{dept.hod.contactPhone ?? COLLEGE_INFO.phone}</span>
                  </a>
                  <a
                    href={`mailto:${COLLEGE_INFO.email}`}
                    className="flex items-center justify-center gap-2 hover:text-[#083D6F] font-semibold"
                  >
                    <MailIcon className="w-4 h-4 text-[#083D6F]" />
                    <span>{COLLEGE_INFO.email}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    01 • Message from the Head of Department
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                    From the HOD&apos;s Desk
                  </h2>
                </div>

                {dept.hod.messageParagraphs ? (
                  <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                    {dept.hod.messageParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === dept.hod.messageParagraphs!.length - 1
                            ? "font-serif font-bold text-[#083D6F] pt-1 border-l-4 border-[#F7D117] pl-3"
                            : ""
                        }
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ) : (
                  <blockquote className="font-serif text-lg sm:text-xl text-[#083D6F] italic leading-relaxed border-l-4 border-[#F7D117] pl-4">
                    “{dept.hod.message}”
                  </blockquote>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Department Vision & Mission */}
        <section id="vision-mission" className="py-16 bg-[#f6f7fa] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                02 • Department Philosophy
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Vision &amp; Mission
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 bg-[#083D6F] text-white rounded-xl p-6 sm:p-8 border-l-8 border-[#F7D117] space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                  Department Vision
                </p>
                <p className="font-serif text-lg sm:text-xl font-bold leading-snug">
                  “{dept.vision}”
                </p>
              </div>

              <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  Department Mission
                </p>
                <ul className="space-y-3">
                  {dept.mission.map((m, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200"
                    >
                      <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {m}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PEOs & PSOs */}
        <section id="peo-pso" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                03 • Outcome-Based Education
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Program Educational Objectives (PEOs) &amp; Specific Outcomes
                (PSOs)
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#083D6F]">
                  Program Educational Objectives (PEOs)
                </h3>
                <div className="space-y-3">
                  {dept.peos.map((peo) => (
                    <div
                      key={peo.title}
                      className="p-4 rounded-xl bg-[#f6f7fa] border border-slate-200 border-l-4 border-l-[#083D6F]"
                    >
                      <p className="font-bold text-sm text-[#083D6F]">
                        {peo.title}
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        {peo.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#083D6F]">
                  Program Specific Outcomes (PSOs)
                </h3>
                <div className="space-y-3">
                  {dept.psos.map((pso) => (
                    <div
                      key={pso.title}
                      className="p-4 rounded-xl bg-[#f6f7fa] border border-slate-200 border-l-4 border-l-[#F7D117]"
                    >
                      <p className="font-bold text-sm text-[#083D6F]">
                        {pso.title}
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        {pso.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Laboratories */}
        <section
          id="labs"
          className="py-16 bg-[#f6f7fa] border-y border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                04 • Infrastructure
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Department Laboratories
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {dept.labs.map((lab) => (
                <article
                  key={lab.name}
                  className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#F7D117] p-6 space-y-2.5 shadow-xs"
                >
                  <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                    {lab.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lab.description}
                  </p>
                </article>
              ))}
            </div>

            {dept.slug === "comp-eng" && (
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
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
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

            {dept.slug === "aiml" && (
              <div className="pt-2 max-w-2xl">
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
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

            {dept.slug === "entc" && (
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
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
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

            {dept.slug === "mech" && (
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
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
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

            {dept.slug === "mca" && (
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
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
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

        {/* 5. Faculty */}
        <section id="faculty" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                05 • Academic Mentors
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Faculty &amp; Research Specializations
              </h2>
              <p className="text-slate-600 text-base mt-2 max-w-3xl">
                {dept.facultySummary}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {dept.facultySpecializations.map((spec) => (
                <div
                  key={spec}
                  className="p-4 rounded-xl bg-[#f6f7fa] border border-slate-200 flex items-center gap-3"
                >
                  <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0" />
                  <span className="text-sm font-bold text-[#083D6F]">
                    {spec}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Computer Engineering Rich Department Data (PG Co-Ordinator, 195 PCs, POs) */}
        {dept.slug === "comp-eng" && <CompEngDepartmentExtras />}

        {/* M.E. VLSI & Embedded Systems Rich Department Data */}
        {dept.slug === "me-vlsi" && <VlsiDepartmentExtras />}

        {/* MCA Rich Department Data (POs & Syllabus) */}
        {dept.slug === "mca" && <McaDepartmentExtras />}

        {/* Mechanical Engineering Rich Department Data (POs, Topper Results, Publications) */}
        {dept.slug === "mech" && <MechDepartmentExtras />}

        {/* AI & ML Rich Department Data (CSOs, Results, Research, Patents, Books, AI NEXUS) */}
        {dept.slug === "aiml" && <AimlDepartmentExtras />}

        {/* E&TC Rich Department Data (POs, Topper Results, 28 Publications, TECHNOVA) */}
        {dept.slug === "entc" && <EntcDepartmentExtras />}

        {/* 6. Placements & Corporate Relations */}
        <section id="placements" className="py-16 bg-[#083D6F] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                06 • Placements &amp; Corporate Relations
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                Job Profiles &amp; Top Recruiters
              </h2>
              <p className="text-slate-200 text-sm sm:text-base mt-2 max-w-2xl">
                Supported by SPCOE&apos;s Training &amp; Placement Cell (
                {COLLEGE_INFO.tpCoordinator}) with intensive aptitude, soft
                skills, and mock interview training.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dept.jobProfiles.map((role) => (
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

        {/* 7. FAQs */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                07 • Department FAQs
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {departmentFaqs.map((faq, idx) => (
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

        {/* 8. Admission Enquiry & Footer */}
        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
