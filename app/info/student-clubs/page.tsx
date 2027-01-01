import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import StudentClubsGallery from "@/components/StudentClubsGallery";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import { CheckBadgeIcon, GraduationCapIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title:
    "Student Clubs & Chapters | Sharadchandra Pawar College of Engineering (SPCOE)",
  description:
    "Explore technical, coding, AI/ML, robotics, mechanical innovation, cultural clubs, and student achievements at SPCOE, Otur.",
};

const CLUB_CHAPTERS = [
  {
    name: "Coding & AI/ML Innovation Club",
    desc: "Organizes hackathons, Smart India Hackathon prep, full-stack workshops, and national project exhibitions like GMRT Science Day.",
  },
  {
    name: "Robotics, IoT & Embedded Makers Forum",
    desc: "Hands-on hardware prototyping, VLSI/embedded design, and inter-collegiate technical competitions.",
  },
  {
    name: "Mechanical & Design Innovation Club",
    desc: "Practical engineering builds, CAD/CAM modeling, pneumatic/hydraulic experiments, and industry visits.",
  },
  {
    name: "Cultural, Literary & Photography Clubs",
    desc: "Fosters communication, leadership, traditional celebrations, seminars, and campus media coverage.",
  },
];

export default function StudentClubsPage() {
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
              <span>Campus Life</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                Student Clubs
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                "Coding & AI/ML Club",
                "Robotics & IoT Forum",
                "Cultural & Literary Clubs",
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
                Technical, Coding &amp; Cultural Forums
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Student Clubs &amp; Chapters
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Student-driven clubs across Computer, AI &amp; ML, E&amp;TC,
                and Mechanical departments foster peer learning, national
                hackathon participation, and career readiness.
              </p>
            </div>
          </div>
        </section>

        {/* Active Clubs Overview */}
        <section className="py-12 bg-[#f6f7fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLUB_CHAPTERS.map((club) => (
              <div
                key={club.name}
                className="bg-white rounded-2xl border border-slate-200 border-t-4 border-t-[#083D6F] p-5 shadow-sm space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#083D6F] text-[#F7D117] flex items-center justify-center">
                  <GraduationCapIcon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-lg font-bold text-[#083D6F]">
                  {club.name}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {club.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 15 Uploaded Student Club & Achievement Photos */}
        <StudentClubsGallery />

        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
