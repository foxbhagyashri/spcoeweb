import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import PlacementDirectory from "@/components/PlacementDirectory";
import { RecruiterLogo } from "@/components/RecruiterLogos";
import { COLLEGE_INFO, RECRUITERS } from "@/lib/spcoe-data";
import { CheckBadgeIcon, GraduationCapIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title:
    "Training & Placement Cell | Sharadchandra Pawar College of Engineering (SPCOE)",
  description:
    "SPCOE Training & Placement Cell — TPO Message (Prof. Rahul Sitaram Bansode), Placement Highlights (2024–25 & 2025–26), Top Recruiters, and Student Placement Directory.",
};

const KEY_ACTIVITIES = [
  "Industry interaction, employer outreach and recruitment coordination.",
  "Career guidance, resume preparation and interview-readiness support.",
  "Training in aptitude, communication, group discussion and technical fundamentals.",
  "Coordination of campus recruitment drives, placement interviews and selection updates.",
  "Maintaining student placement records and alumni/employer engagement.",
];

const TPO_PROFILE = [
  { label: "Name", value: "Prof. Rahul Sitaram Bansode" },
  { label: "Designation", value: "Training & Placement Officer (TPO)" },
  {
    label: "Additional Roles",
    value:
      "PG Coordinator, NAAC & IQAC Coordinator & Assistant Professor, Department of E&TC Engineering",
  },
  {
    label: "Qualification",
    value: "B.E. (Electronics & Telecommunication)",
  },
  {
    label: "Postgraduate Qualification",
    value: "M.E. (VLSI & Embedded Systems)",
  },
  { label: "Research Qualification", value: "Ph.D. (Pursuing)" },
  { label: "Mobile Number", value: "+91 9370808404 / +91 9970957573" },
  { label: "Email", value: "rahulbansodespcoe@gmail.com" },
];

const PLACEMENT_HIGHLIGHTS = [
  { department: "Computer", y2425: 19, y2526: 11, total: 30 },
  { department: "E&TC", y2425: 26, y2526: 19, total: 45 },
  { department: "Mechanical", y2425: 21, y2526: 19, total: 40 },
];

export default function TrainingAndPlacementPage() {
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
              <span className="text-[#F7D117] font-semibold">
                Training &amp; Placement
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                "115+ Placements (2024–26)",
                "Highest Package: 21 LPA",
                COLLEGE_INFO.naacGrade,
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
                Career Guidance &amp; Industry Connect
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Training &amp; Placement Cell
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-3xl">
                Bridging academic learning with industry expectations through
                structured aptitude, technical, communication, and campus
                recruitment drives.
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
            {/* 1. Placement Cell Overview & Key Activities */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#083D6F] text-[#F7D117] flex items-center justify-center shrink-0">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                      01 • About T&amp;P Cell
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-[#083D6F]">
                      Placement Cell
                    </h2>
                  </div>
                </div>

                <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                  <p>
                    The Training &amp; Placement Cell at Sharadchandra Pawar
                    College of Engineering, Dumbarwadi, works as a bridge
                    between students and industry. The Cell supports students in
                    career planning, employability-skill development, aptitude
                    and technical preparation, interview readiness, and
                    coordination of recruitment activities with prospective
                    employers.
                  </p>
                  <p>
                    The Placement Cell aims to facilitate meaningful career
                    opportunities by connecting academic learning with industry
                    expectations. It encourages students to build technical
                    competence, professional communication, teamwork,
                    adaptability, and lifelong learning.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 border-t-4 border-t-[#083D6F] shadow-sm p-6 sm:p-8 space-y-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                    Core Initiatives
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                    Our Key Activities
                  </h2>
                </div>
                <ul className="space-y-3">
                  {KEY_ACTIVITIES.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 2. TPO Message & Profile */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left: TPO Profile Card */}
              <aside className="lg:col-span-4 bg-[#083D6F] text-white rounded-2xl p-6 shadow-md border-t-4 border-[#F7D117] space-y-5">
                <div className="rounded-xl overflow-hidden border-2 border-[#F7D117] bg-white">
                  <img
                    src="/images/tpo-rahul-bansode.jpg"
                    alt="Prof. Rahul Sitaram Bansode - Training & Placement Officer, SPCOE"
                    className="w-full h-72 object-cover object-top"
                  />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Training &amp; Placement Officer
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                    Prof. Rahul Sitaram Bansode
                  </h3>
                  <p className="text-xs text-blue-100 mt-1">
                    At.: Dumbarwadi, Otur, Tal. Junnar, Dist.: Pune - 410 504
                  </p>
                </div>

                <div className="bg-white/10 rounded-xl p-4 space-y-2.5 text-xs sm:text-sm">
                  {TPO_PROFILE.map((row) => (
                    <div
                      key={row.label}
                      className="border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="text-[#F7D117] font-bold uppercase text-[10px] block">
                        {row.label}
                      </span>
                      <span className="text-slate-100 font-medium break-words">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </aside>

              {/* Right: TPO Message */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                    Leadership Message
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                    Training &amp; Placement Officer&apos;s Message
                  </h2>
                </div>

                <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                  <p>
                    It gives me immense pleasure to welcome you to the Training
                    &amp; Placement Cell of Sharadchandra Pawar College of
                    Engineering, Dumbarwadi.
                  </p>
                  <p>
                    The Training &amp; Placement Cell plays a vital role in
                    shaping students&apos; careers by providing opportunities to
                    connect with leading industries and organizations. Our
                    primary objective is to bridge the gap between academic
                    knowledge and industry requirements by developing
                    students&apos; technical competencies, professional skills,
                    communication abilities and overall confidence.
                  </p>
                  <p>
                    We are committed to providing students with quality
                    training, career guidance, aptitude preparation, technical
                    interview practice and industry exposure to help them become
                    competent and employable professionals.
                  </p>
                  <p>
                    We continuously strive to establish strong relationships with
                    industries and reputed organizations to facilitate campus
                    recruitment, internships, industrial visits and
                    collaborative activities. We also encourage students to
                    develop a positive attitude, professional ethics, leadership
                    qualities and a commitment to lifelong learning.
                  </p>
                  <p>
                    I strongly believe that every student has unique potential,
                    and with the right guidance, dedication and opportunities,
                    they can achieve remarkable success in their professional
                    careers.
                  </p>
                  <p>
                    I extend my sincere gratitude to our management, Principal,
                    faculty members, recruiting partners, alumni and parents for
                    their continuous support and cooperation.
                  </p>
                  <p className="font-semibold text-[#083D6F]">
                    Let&apos;s work together towards building successful careers
                    and creating future-ready professionals.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <p className="text-sm font-bold text-[#178BAA]">
                    Best Wishes!
                  </p>
                  <p className="font-serif text-lg font-bold text-[#083D6F]">
                    Prof. Rahul Sitaram Bansode
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Training &amp; Placement Officer, SPCOE Dumbarwadi (Otur)
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Placement Highlights Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
                  02 • Department-Wise Summary
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  Placement Highlights
                </h2>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-5 font-bold">Department</th>
                      <th className="py-3.5 px-5 font-bold">2024–25</th>
                      <th className="py-3.5 px-5 font-bold">2025–26</th>
                      <th className="py-3.5 px-5 font-bold">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {PLACEMENT_HIGHLIGHTS.map((row) => (
                      <tr key={row.department} className="hover:bg-[#f6f7fa]">
                        <td className="py-3.5 px-5 font-bold text-[#083D6F]">
                          {row.department}
                        </td>
                        <td className="py-3.5 px-5 text-slate-700 font-semibold">
                          {row.y2425}
                        </td>
                        <td className="py-3.5 px-5 text-slate-700 font-semibold">
                          {row.y2526}
                        </td>
                        <td className="py-3.5 px-5 font-extrabold text-[#083D6F]">
                          {row.total}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#eaeef8] font-extrabold text-[#083D6F]">
                      <td className="py-3.5 px-5">Total</td>
                      <td className="py-3.5 px-5">66</td>
                      <td className="py-3.5 px-5">49</td>
                      <td className="py-3.5 px-5">115</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4. Our Recruiters */}
            <div className="bg-[#083D6F] text-white rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#F7D117]">
                  03 • Industry Partners
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                  Our Recruiters
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
                {RECRUITERS.map((company) => (
                  <div
                    key={company}
                    className="px-4 py-3.5 rounded-xl bg-white flex items-center justify-center min-h-[64px]"
                  >
                    <RecruiterLogo name={company} />
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Student Placement Directory */}
            <PlacementDirectory />
          </div>
        </section>

        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
