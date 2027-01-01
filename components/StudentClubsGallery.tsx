"use client";

import React, { useState } from "react";
import { ArrowRightIcon } from "./Icons";

type ClubCategory =
  | "All"
  | "Achievements & Media Highlights"
  | "Campus Activities & Labs";

interface ClubPhoto {
  id: number;
  src: string;
  title: string;
  category: Exclude<ClubCategory, "All">;
  description: string;
}

const CLUB_PHOTOS: ClubPhoto[] = [
  {
    id: 1,
    src: "/images/clubs/club-01.jpg",
    title: "10 Students Selected in Yazaki India (Prabhaat)",
    category: "Achievements & Media Highlights",
    description:
      "Media coverage in Dainik Prabhaat celebrating 10 SPCOE students selected during campus placements at Yazaki.",
  },
  {
    id: 2,
    src: "/images/clubs/club-02.jpg",
    title: "9 Students Selected in QSpiders Pune (Lokmat)",
    category: "Achievements & Media Highlights",
    description:
      "Lokmat feature highlighting 9 SPCOE students selected across Computer, Mechanical, and E&TC departments.",
  },
  {
    id: 3,
    src: "/images/clubs/club-03.jpg",
    title: "13 Students Placed in QSpiders Campus Drive (Lokmat)",
    category: "Achievements & Media Highlights",
    description:
      "Lokmat news report on 13 SPCOE engineering students receiving placement offers via group discussion and technical interviews.",
  },
  {
    id: 4,
    src: "/images/clubs/club-04.jpg",
    title: "GMRT National Science Exhibition Success (Pudhari)",
    category: "Achievements & Media Highlights",
    description:
      "Pudhari coverage of AI & ML students winning 3rd Prize for their 'Teach Connect' innovation at GMRT Khodad.",
  },
  {
    id: 5,
    src: "/images/clubs/club-05.jpg",
    title: "AI Awareness Workshop for Police Officers (Lokmat)",
    category: "Achievements & Media Highlights",
    description:
      "Computer Engineering Department & student coordinators conducting an AI awareness workshop for Otur Police Station officers.",
  },
  {
    id: 6,
    src: "/images/clubs/club-06.jpg",
    title: "21 E&TC Students Placed Across Leading Companies",
    category: "Achievements & Media Highlights",
    description:
      "Newspaper highlight celebrating 21 Electronics & Telecommunication students placed in core and IT companies.",
  },
  {
    id: 7,
    src: "/images/clubs/club-07.jpg",
    title: "13 Students Selected in Campus Interview (Sakal)",
    category: "Achievements & Media Highlights",
    description:
      "Sakal Pune coverage of SPCOE's campus placement drive and selected student cohort.",
  },
  {
    id: 8,
    src: "/images/clubs/club-08.jpg",
    title: "National Science Day Achievement at GMRT (Pudhari)",
    category: "Achievements & Media Highlights",
    description:
      "SPCOE students recognized among 270+ participating colleges at the National Science Day Exhibition.",
  },
  {
    id: 9,
    src: "/images/clubs/club-09.jpg",
    title: "'Teach Connect' 3rd Rank at National Science Exhibition (Lokmat)",
    category: "Achievements & Media Highlights",
    description:
      "Lokmat report on AI & ML students winning 3rd Rank at GMRT and excelling in Navonmesh & Anveshana competitions.",
  },
  {
    id: 10,
    src: "/images/clubs/club-10.jpg",
    title: "GMRT Project Competition Excellence (Prabhaat)",
    category: "Achievements & Media Highlights",
    description:
      "Dainik Prabhaat feature on SPCOE's 'Teach Connect' student team earning national recognition.",
  },
  {
    id: 11,
    src: "/images/clubs/club-11.jpg",
    title: "Awareness Seminar on New Criminal Laws (Pudhari)",
    category: "Achievements & Media Highlights",
    description:
      "Student awareness seminar at SPCOE conducted in collaboration with Otur Police Station.",
  },
  {
    id: 12,
    src: "/images/clubs/club-12.jpg",
    title: "Campus Recruitment Drive Coverage (Sakal)",
    category: "Achievements & Media Highlights",
    description:
      "Sakal feature highlighting SPCOE Training & Placement Cell and successful student selections.",
  },
  {
    id: 13,
    src: "/images/clubs/club-13.jpg",
    title: "Student Club Seminar & Orientation Session",
    category: "Campus Activities & Labs",
    description:
      "Students attending an interactive seminar and professional development session in the SPCOE Seminar Hall.",
  },
  {
    id: 14,
    src: "/images/clubs/club-14.jpg",
    title: "Student Support & Club Coordination Desk",
    category: "Campus Activities & Labs",
    description:
      "Students interacting with faculty and administrative coordinators at the SPCOE student support desk.",
  },
  {
    id: 15,
    src: "/images/clubs/club-15.jpg",
    title: "Mechanical Innovation & Pneumatic Lab Session",
    category: "Campus Activities & Labs",
    description:
      "Students engaged in hands-on technical demonstration on the Pneumatic Brake System in the Mechanical Engineering Lab.",
  },
  {
    id: 16,
    src: "/images/clubs/club-16.jpg",
    title: "Computer Engineering Lab — Coding & UML Session",
    category: "Campus Activities & Labs",
    description:
      "Students practicing programming and system design under faculty guidance in the Computer Engineering Lab.",
  },
  {
    id: 17,
    src: "/images/clubs/club-17.jpg",
    title: "Central Computer Center — Software Development Forum",
    category: "Campus Activities & Labs",
    description:
      "Coding & AI/ML Innovation Club members collaborating in the SPCOE Central Computer Center.",
  },
  {
    id: 18,
    src: "/images/clubs/club-18.jpg",
    title: "Applied Chemistry Lab — Experimental Session",
    category: "Campus Activities & Labs",
    description:
      "First-year engineering students conducting titration and analytical experiments in the Chemistry Lab.",
  },
  {
    id: 19,
    src: "/images/clubs/club-19.jpg",
    title: "Power Electronics Lab — Hardware Prototyping",
    category: "Campus Activities & Labs",
    description:
      "Students testing rectifier and power electronics circuits in the E&TC Power Electronics Lab.",
  },
  {
    id: 20,
    src: "/images/clubs/club-20.jpg",
    title: "Computer Engineering Project & Computing Lab",
    category: "Campus Activities & Labs",
    description:
      "Students working on software projects and technical assignments in the Computer Engineering Lab.",
  },
  {
    id: 21,
    src: "/images/clubs/club-21.jpg",
    title: "E&TC Department Interactive Classroom Session",
    category: "Campus Activities & Labs",
    description:
      "Electronics & Telecommunication Engineering students participating in an interactive academic lecture.",
  },
  {
    id: 22,
    src: "/images/clubs/club-22.jpg",
    title: "Language Lab — Communication & Soft Skills Forum",
    category: "Campus Activities & Labs",
    description:
      "Students developing English communication, aptitude, and interview skills in the SPCOE Language Lab.",
  },
];

const CATEGORIES: ClubCategory[] = [
  "All",
  "Campus Activities & Labs",
  "Achievements & Media Highlights",
];

export default function StudentClubsGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<ClubCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    selectedCategory === "All"
      ? CLUB_PHOTOS
      : CLUB_PHOTOS.filter((item) => item.category === selectedCategory);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
  };

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header & Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Campus Activities &amp; Student Achievements
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Photo Gallery — Student Clubs &amp; Highlights
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                    isActive
                      ? "bg-[#083D6F] text-[#F7D117] shadow-sm"
                      : "bg-[#f6f7fa] text-[#083D6F] border border-slate-200 hover:border-[#083D6F]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-[#f6f7fa] rounded-2xl overflow-hidden border border-slate-200 hover:border-[#083D6F] hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#083D6F]/90 text-[#F7D117] text-[11px] font-bold shadow">
                  {item.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#083D6F] group-hover:text-[#178BAA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#083D6F]">
                  <span>View Photo</span>
                  <ArrowRightIcon className="w-3.5 h-3.5 text-[#178BAA] group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#083D6F] text-white">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F7D117]">
                  {activeLightboxItem.category}
                </span>
                <h3 className="font-serif text-base sm:text-lg font-bold">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-bold"
              >
                Close ✕
              </button>
            </div>

            <div className="bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-4 bg-[#f6f7fa]">
              <p className="text-sm text-slate-700 flex-1">
                {activeLightboxItem.description}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrev}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-[#083D6F]"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="px-3.5 py-2 rounded-lg bg-[#083D6F] hover:bg-[#062d52] text-xs font-bold text-[#F7D117]"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
