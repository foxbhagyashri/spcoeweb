"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";

interface DepartmentInfo {
  id: string;
  shortName: string;
  name: string;
  programsOffered: string;
  intake: string;
  overview: string;
  highlights: string[];
  labs: string[];
  detailHref: string;
  hod: {
    name: string;
    initials: string;
    designation: string;
    qualification: string;
    message: string;
  };
}

const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: "comp-eng",
    shortName: "Computer",
    name: "Department of Computer Engineering",
    programsOffered: "B.E. (4 Years / 8 Sem.) & M.E. (2 Years / 4 Sem.)",
    intake: "B.E.: 60 Seats • M.E.: 24 Seats",
    overview:
      "Focuses on strong foundations in algorithms, full-stack software engineering, cloud computing, database systems, and cybersecurity aligned with Savitribai Phule Pune University (SPPU).",
    highlights: [
      "Modern programming & full-stack project labs",
      "Coding clubs & Smart India Hackathon mentorship",
      "Strong IT & MNC campus placement track record",
    ],
    labs: [
      "Software Engineering & Full-Stack Lab",
      "Networking, Cloud & Security Lab",
      "PG Research & Computing Lab",
    ],
    detailHref: "/departments/comp-eng",
    hod: {
      name: "Dr. Sunil S. Khatal",
      initials: "SK",
      designation: "Associate Professor & Head of Department",
      qualification: "Computer Engineering • SPCOE Otur",
      message:
        "We nurture analytical problem solvers and industry-ready software engineers through hands-on coding, research, and project mentorship.",
    },
  },
  {
    id: "aiml",
    shortName: "AI & ML",
    name: "Department of Artificial Intelligence & Machine Learning",
    programsOffered: "B.E. in AI & ML (4 Years • 8 Semesters)",
    intake: "60 Seats",
    overview:
      "Equips students with deep learning, neural networks, data science, natural language processing, and intelligent automation skills for next-generation AI careers.",
    highlights: [
      "Dedicated AI & Data Analytics computing setup",
      "Python, TensorFlow & PyTorch practical training",
      "Applied ML & Gen-AI capstone projects",
    ],
    labs: [
      "AI & Deep Learning Computing Lab",
      "Data Science & Intelligent Systems Lab",
    ],
    detailHref: "/departments/aiml",
    hod: {
      name: "Dr. Puja Gholap",
      initials: "PG",
      designation: "Head of Department (AI & ML) • Chairman AINS",
      qualification: "Ph.D. • Contact: +91 97667 89817",
      message:
        "Artificial Intelligence and Machine Learning are transforming the world. Our department is committed to providing quality education, fostering technical excellence, and encouraging creativity, innovation, and research.",
    },
  },
  {
    id: "entc",
    shortName: "E&TC",
    name: "Department of Electronics & Telecommunication Engineering",
    programsOffered: "B.E. (4 Years / 8 Sem.) & M.E. VLSI (2 Years / 4 Sem.)",
    intake: "B.E.: 60 Seats • M.E. VLSI: 24 Seats",
    overview:
      "Bridges core electronics hardware with VLSI design, embedded systems, IoT, wireless communication, and digital signal processing.",
    highlights: [
      "VLSI & Embedded Systems simulation laboratory",
      "IoT & Microcontroller hardware prototyping",
      "Active Industry-Institute Interaction Cell (IIIC) projects",
    ],
    labs: [
      "VLSI & Embedded Systems Lab",
      "Communication & IoT Prototyping Lab",
      "PG VLSI & EDA Simulation Lab",
    ],
    detailHref: "/departments/entc",
    hod: {
      name: "Prof. Bankhele Neeta Baban",
      initials: "BN",
      designation: "HOD / Assistant Professor • 13.5 Years Exp.",
      qualification:
        "Ph.D. Pursuing (E&TC), M.E. (Signal Processing)",
      message:
        "Welcome to the Department of Electronics and Telecommunication Engineering, where we strive to create a vibrant learning environment that nurtures knowledge, innovation, creativity and professional excellence.",
    },
  },
  {
    id: "mech",
    shortName: "Mechanical",
    name: "Department of Mechanical Engineering",
    programsOffered: "B.E. in Mechanical Engineering (4 Years • 8 Semesters)",
    intake: "60 Seats",
    overview:
      "Builds comprehensive engineering capability in CAD/CAM, thermal engineering, robotics, manufacturing processes, and industrial automation.",
    highlights: [
      "Dedicated mechanical workshops & CAD/CAM lab",
      "Industrial plant visits & core training",
      "Design & fabrication project support",
    ],
    labs: [
      "CAD / CAM & Simulation Center",
      "Thermal, Fluid & Central Workshop",
    ],
    detailHref: "/departments/mech",
    hod: {
      name: "Prof. Jadhav Sachin Zambhar",
      initials: "SJ",
      designation: "Head of Department",
      qualification: "Department of Mechanical Engineering • SPCOE Otur",
      message:
        "It gives me immense pleasure to welcome you to the Department of Mechanical Engineering. We focus on effective teaching-learning, hands-on training, industry interaction, research, and overall personality development.",
    },
  },
  {
    id: "mca",
    shortName: "MCA",
    name: "Department of Master of Computer Applications (MCA)",
    programsOffered: "MCA (2 Years • 4 Semesters)",
    intake: "60 Seats",
    overview:
      "Industry-focused postgraduate program preparing graduates for enterprise software development, full-stack engineering, cloud architecture, and IT consulting.",
    highlights: [
      "Enterprise Java, Python & Full-Stack track",
      "Mandatory 6-month industry internship",
      "Dedicated T&P placement & mock interview grooming",
    ],
    labs: [
      "MCA Enterprise Computing Lab",
      "Placement & Soft-Skills Studio",
    ],
    detailHref: "/departments/mca",
    hod: {
      name: "Dr. Monika Dhananjay Rokade",
      initials: "MR",
      designation: "Associate Professor & Head of Department (MCA)",
      qualification: "SPCOE Otur • SPPU Affiliated • Est. 2026–27",
      message:
        "Through quality education, practical exposure and value-based learning, the MCA department strives to produce future-ready professionals equipped to excel in the global IT industry.",
    },
  },
  {
    id: "fe-sci",
    shortName: "First Year (FE)",
    name: "Department of Applied Sciences & Humanities (First Year)",
    programsOffered: "First Year Engineering Foundation (Semesters I & II)",
    intake: "All B.E. Branches",
    overview:
      "Lays the foundational bedrock in Engineering Mathematics, Applied Physics, Applied Chemistry, Engineering Mechanics, Basic Electronics, and Communication Skills.",
    highlights: [
      "Dedicated First-Year induction & mentor-mentee care",
      "Well-equipped Physics, Chemistry & Mechanics labs",
      "Communication skills & programming fundamentals",
    ],
    labs: [
      "Engineering Physics & Chemistry Labs",
      "Language & Basic Computing Lab",
    ],
    detailHref: "/departments/fe-sci",
    hod: {
      name: "Head of Department — Applied Sciences",
      initials: "FE",
      designation: "First Year Engineering Coordinator",
      qualification: "Applied Sciences & Humanities • SPCOE Otur",
      message:
        "We ensure every incoming engineering student transitions smoothly from school to university academics with personal mentorship.",
    },
  },
  {
    id: "me-vlsi",
    shortName: "M.E. VLSI",
    name: "Department of M.E. VLSI & Embedded Systems",
    programsOffered: "M.E. in VLSI & Embedded Systems (2025 Pattern)",
    intake: "24 Seats (DTE: 0632237210)",
    overview:
      "Started in 2012–13 under Electronics & Telecommunication Engineering, offering specialized postgraduate training in VLSI design, embedded systems, and R&D.",
    highlights: [
      "PG Co-Ordinator: Prof. R. S. Bansode",
      "DTE Choice Code: 0632237210 • 24 Seats",
      "Master of Engineering (2025 Pattern) Syllabus",
    ],
    labs: [
      "PG VLSI & EDA Simulation Lab",
      "Embedded Systems & RTOS Lab",
    ],
    detailHref: "/departments/me-vlsi",
    hod: {
      name: "Prof. R. S. Bansode",
      initials: "RB",
      designation: "PG Co-Ordinator (M.E. VLSI & Embedded Systems)",
      qualification: "DTE Code: 0632237210 • Est. 2012–13",
      message:
        "We are resolved to provide quality postgraduate training in VLSI and Embedded Systems, highlighting a solid foundation and encouraging inventiveness.",
    },
  },
];

export default function AcademicDepartmentsClient() {
  const [activeId, setActiveId] = useState<string>(DEPARTMENTS[0].id);

  const activeDept =
    DEPARTMENTS.find((d) => d.id === activeId) ?? DEPARTMENTS[0];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Click Any Department Tab to View Details &amp; HOD Profile
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Academic Departments
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            {DEPARTMENTS.length} Departments • SPPU Affiliated
          </p>
        </div>

        {/* Interactive Department Tabs */}
        <div
          role="tablist"
          aria-label="SPCOE Academic Departments"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3"
        >
          {DEPARTMENTS.map((dept) => {
            const isActive = dept.id === activeDept.id;
            return (
              <button
                key={dept.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveId(dept.id)}
                className={`px-4 py-3.5 rounded-xl border-2 text-left transition-all flex flex-col justify-between gap-1 ${
                  isActive
                    ? "bg-[#083D6F] text-white border-[#083D6F] shadow-md ring-2 ring-[#F7D117]"
                    : "bg-[#f6f7fa] text-[#083D6F] border-slate-200 hover:border-[#083D6F] hover:bg-white"
                }`}
              >
                <span className="font-serif font-bold text-sm sm:text-base leading-snug">
                  {dept.shortName}
                </span>
                <span
                  className={`text-[11px] font-semibold ${
                    isActive ? "text-[#F7D117]" : "text-slate-500"
                  }`}
                >
                  {isActive ? "Selected ✓" : "View Dept ↓"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Department Details + HOD Photo & Person Details */}
        <div className="rounded-2xl bg-[#f6f7fa] border border-slate-200 border-t-4 border-t-[#F7D117] p-6 sm:p-8 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: HOD Photo & Person Details Card */}
            <aside className="lg:col-span-4 bg-[#083D6F] text-white rounded-xl p-6 shadow-md space-y-5">
              <div className="flex flex-col items-center text-center space-y-3 pb-4 border-b border-white/15">
                {/* HOD Portrait Frame */}
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#F7D117] to-[#e5bf0d] p-1 shadow-lg">
                  <div className="w-full h-full rounded-full bg-[#05294c] flex flex-col items-center justify-center text-white">
                    <span className="font-serif text-2xl font-extrabold text-[#F7D117]">
                      {activeDept.hod.initials}
                    </span>
                    <span className="text-[9px] uppercase tracking-widest text-slate-300 mt-0.5">
                      HOD Profile
                    </span>
                  </div>
                </div>

                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F7D117] text-[#083D6F] text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                    Head of Department
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white leading-snug">
                    {activeDept.hod.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#F7D117] mt-0.5">
                    {activeDept.hod.designation}
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {activeDept.hod.qualification}
                  </p>
                </div>
              </div>

              <blockquote className="text-xs sm:text-sm text-slate-100 italic leading-relaxed border-l-2 border-[#F7D117] pl-3">
                “{activeDept.hod.message}”
              </blockquote>

              <div className="pt-3 border-t border-white/15 space-y-2 text-xs text-slate-200">
                <a
                  href={`tel:${COLLEGE_INFO.rawPhone}`}
                  className="flex items-center gap-2 hover:text-[#F7D117]"
                >
                  <PhoneIcon className="w-4 h-4 text-[#F7D117] shrink-0" />
                  <span>{COLLEGE_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${COLLEGE_INFO.email}`}
                  className="flex items-center gap-2 hover:text-[#F7D117] truncate"
                >
                  <MailIcon className="w-4 h-4 text-[#F7D117] shrink-0" />
                  <span className="truncate">{COLLEGE_INFO.email}</span>
                </a>
              </div>
            </aside>

            {/* Right: Department Details & View Department Details Button */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-[#083D6F] text-white text-xs font-bold">
                  {activeDept.programsOffered}
                </span>
                <span className="px-3 py-1 rounded-md bg-[#F7D117]/30 text-[#083D6F] text-xs font-bold">
                  Intake: {activeDept.intake}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F]">
                {activeDept.name}
              </h3>

              <p className="text-slate-700 text-base leading-relaxed">
                {activeDept.overview}
              </p>

              <div className="grid sm:grid-cols-2 gap-5 pt-1">
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                    Department Highlights
                  </p>
                  <ul className="space-y-2">
                    {activeDept.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckBadgeIcon className="w-4 h-4 text-[#083D6F] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                    Key Laboratories
                  </p>
                  <ul className="space-y-2">
                    {activeDept.labs.map((lab) => (
                      <li
                        key={lab}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckBadgeIcon className="w-4 h-4 text-[#178BAA] shrink-0 mt-0.5" />
                        <span>{lab}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  href={activeDept.detailHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm shadow-xs transition-colors"
                >
                  <span>View Department Details</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md border-2 border-[#083D6F] text-[#083D6F] hover:bg-[#083D6F] hover:text-white font-bold text-sm transition-colors"
                >
                  Admission Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
