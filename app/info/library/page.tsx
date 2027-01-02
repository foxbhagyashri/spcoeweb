import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import { CheckBadgeIcon, GraduationCapIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title:
    "Central Library | Sharadchandra Pawar College of Engineering (SPCOE)",
  description:
    "Welcome to the Central Library of SPCOE, Otur — Facilities, Vision, Mission, Objectives, Digital Resources, and Library Rules & Regulations.",
};

const LIBRARY_FACILITIES = [
  "Textbooks and Reference Books",
  "National and International Journals",
  "Periodicals and Magazines",
  "Newspapers",
  "Digital Library Facilities",
  "E-Resources and Online Learning Materials",
  "Reading Room Facility",
  "Reference and Research Support",
  "Library Automation and Book Search Facility",
  "Open Access to Library Resources",
  "Internet and Computer Facilities",
];

const LIBRARY_OBJECTIVES = [
  "To provide comprehensive information resources to students and faculty members.",
  "To support teaching, learning and research activities.",
  "To promote reading habits and lifelong learning.",
  "To provide access to digital resources and emerging technologies.",
  "To maintain an organized and user-friendly learning environment.",
  "To continuously improve library services according to the academic needs of users.",
];

const GENERAL_RULES = [
  "Silence to be maintained at all costs.",
  "Identity card is must while entering and using the library.",
  "Use of cell phone and smoking in the library is strictly prohibited.",
  "While entering the library student must sign in a student register / Scan your I-Card.",
  "While entering the library except laptops, students are not allowed to carry their personal belongings (bags, brief-cases, parcels etc.) and eatable items (biscuits, cookies, fruits, chocolates, cold drinks, tea/coffee, etc.).",
  "Students should handle the Library property carefully to avoid loss.",
  "Library facility is to be used for Academic Purpose only.",
];

const SECTION_RULES = [
  {
    number: "8",
    title: "Tentative Library Timings",
    points: [
      "From start to end of each term: 10 A.M. to 5 P.M.",
      "During Examination Reading Hall (On All Days): 10 A.M. to 5 A.M. (Midnight)",
    ],
  },
  {
    number: "9",
    title: "Issue Section",
    points: [
      "Books are issued only to persons having own borrower cards.",
      "Check the Accession number of the books before leaving the counter.",
      "Check the books for missing pages & inform the staff.",
      "Enter your particulars properly in the Register.",
    ],
  },
  {
    number: "10",
    title: "Reference Section",
    points: [
      "Persons without I-cards are not allowed in Reference Section.",
      "Reference books issued on I-card should not be taken out of the section.",
    ],
  },
  {
    number: "11",
    title: "CD ROM",
    points: [
      "Latest I-card holders are only allowed. Submit your I-card at the counter.",
      "In-coming & out-going CD Register particulars must be filled.",
    ],
  },
  {
    number: "12",
    title: "Periodicals",
    points: [
      "Latest I-card holders are only allowed.",
      "Leave the Books / Journals on the table.",
    ],
  },
];

export default function LibraryPage() {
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
                Central Library
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                "Textbooks & Reference Books",
                "Digital Library & E-Resources",
                "Open Access & Reading Hall",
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
                Knowledge Resource Center
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Welcome to Central Library
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Supporting teaching, learning, research, and innovation by
                providing the right information to the right users at the right
                time.
              </p>
            </div>
          </div>
        </section>

        {/* Library Photo Gallery & Welcome */}
        <section className="py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            {/* 2 Uploaded Library Images */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src="/images/library-reading.jpg"
                    alt="SPCOE students studying in the Central Library book stacks"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                    Open Access Stacks
                  </p>
                  <h2 className="font-serif text-lg font-bold text-[#083D6F] mt-0.5">
                    Textbooks, Reference Books &amp; Reading Environment
                  </h2>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src="/images/library-counter.jpg"
                    alt="SPCOE Central Library Librarian Issue Counter and Collection Board"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                    Circulation &amp; Library Automation
                  </p>
                  <h2 className="font-serif text-lg font-bold text-[#083D6F] mt-0.5">
                    Librarian Desk &amp; Issue-Return Counter
                  </h2>
                </div>
              </div>
            </div>

            {/* Welcome Content & Facilities */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#083D6F] text-[#F7D117] flex items-center justify-center shrink-0">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                      About Central Library
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-[#083D6F]">
                      Welcome to Central Library
                    </h2>
                  </div>
                </div>

                <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                  <p>
                    The Central Library of Sharadchandra Pawar College of
                    Engineering is an important academic resource center that
                    supports teaching, learning, research and innovation. Our
                    library is committed to providing the right information to
                    the right users at the right time.
                  </p>
                  <p>
                    The library serves as a knowledge hub for students, faculty
                    members and researchers by providing access to a wide range
                    of textbooks, reference books, journals, periodicals,
                    newspapers and digital learning resources across various
                    disciplines of engineering, technology and management.
                  </p>
                  <p>
                    In today&apos;s rapidly evolving technological era, the
                    Central Library provides a learning-friendly environment
                    that encourages independent study, academic excellence and
                    lifelong learning. The library continuously strives to
                    enhance its services through modern information and
                    communication technologies.
                  </p>
                  <p>
                    The library aims to support the academic and research
                    activities of the institution by ensuring easy access to
                    relevant learning materials and information resources.
                  </p>
                </div>
              </div>

              {/* Right Column: Librarian Profile + Library Facilities */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#083D6F] text-white rounded-2xl p-6 shadow-md border-t-4 border-[#F7D117] flex items-center gap-4">
                  <img
                    src="/images/librarian.jpg"
                    alt="Mr. Badhe Shyamrao Balu - Librarian, SPCOE Central Library"
                    className="w-24 h-28 rounded-xl object-cover object-top border-2 border-[#F7D117] bg-white shrink-0"
                  />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                      Librarian
                    </span>
                    <h2 className="font-serif text-xl font-bold text-white mt-0.5 leading-snug">
                      Mr. Badhe Shyamrao Balu
                    </h2>
                    <p className="text-xs text-blue-100 mt-1">
                      Central Library, Sharadchandra Pawar College of Engineering
                    </p>
                  </div>
                </div>

                {/* Library Facilities */}
                <div className="bg-white rounded-2xl border border-slate-200 border-t-4 border-t-[#083D6F] shadow-sm p-6 sm:p-8 space-y-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                    Resources &amp; Services
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                    Library Facilities
                  </h2>
                </div>

                <ul className="space-y-2.5">
                  {LIBRARY_FACILITIES.map((facility) => (
                    <li
                      key={facility}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                    >
                      <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                      <span>{facility}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#083D6F] text-white rounded-2xl p-6 sm:p-8 shadow-md border-t-4 border-[#F7D117] space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#F7D117] text-[#083D6F] text-xs font-extrabold uppercase tracking-wider">
                  Vision
                </span>
                <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
                  To develop the Central Library as a dynamic knowledge and
                  learning resource center that promotes academic excellence,
                  research, innovation and lifelong learning by providing quality
                  information resources and modern library services.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 border-t-4 border-t-[#083D6F] space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#eaeef8] text-[#083D6F] text-xs font-extrabold uppercase tracking-wider">
                  Mission
                </span>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  To provide efficient and user-friendly library services by
                  ensuring access to quality information resources, digital
                  technologies and learning materials, thereby empowering
                  students, faculty members and researchers to enhance their
                  knowledge, skills and professional competencies.
                </p>
              </div>
            </div>

            {/* Objectives */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                  Core Goals
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                  Objectives
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {LIBRARY_OBJECTIVES.map((obj, idx) => (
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

            {/* Library Rules & Regulations */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                  Guidelines for Users
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                  Library Rules &amp; Regulations
                </h2>
              </div>

              <div className="space-y-3">
                {GENERAL_RULES.map((rule, idx) => (
                  <div
                    key={rule}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#f6f7fa] border border-slate-200"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#083D6F] text-[#F7D117] text-xs font-extrabold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-5 pt-2">
                {SECTION_RULES.map((section) => (
                  <div
                    key={section.number}
                    className="p-5 rounded-xl bg-[#eaeef8]/60 border border-[#083D6F]/15 space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#083D6F] text-[#F7D117] text-xs font-extrabold flex items-center justify-center shrink-0">
                        {section.number}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                        {section.title}
                      </h3>
                    </div>
                    <ul className="space-y-2 pl-2">
                      {section.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <span className="text-[#083D6F] font-bold mt-0.5">
                            •
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
