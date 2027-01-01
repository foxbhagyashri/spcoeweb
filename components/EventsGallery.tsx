"use client";

import React, { useState } from "react";
import { ArrowRightIcon } from "./Icons";

type EventCategory =
  | "All"
  | "Cultural & Traditional"
  | "Workshops & Training"
  | "NSS & Social Outreach"
  | "Wellness & Fitness";

interface EventItem {
  id: number;
  src: string;
  title: string;
  category: Exclude<EventCategory, "All">;
  description: string;
}

const EVENTS_DATA: EventItem[] = [
  {
    id: 1,
    src: "/images/events/event-01.jpg",
    title: "Traditional Day — Faculty & Staff",
    category: "Cultural & Traditional",
    description:
      "SPCOE faculty and staff members celebrating Traditional Day together on the lush green campus.",
  },
  {
    id: 2,
    src: "/images/events/event-02.jpg",
    title: "Ganeshotsav Celebration @ SPCOE",
    category: "Cultural & Traditional",
    description:
      "Students and faculty gathering for Ganeshotsav aarti and festive celebrations inside the college.",
  },
  {
    id: 3,
    src: "/images/events/event-03.jpg",
    title: "Aptitude & Placement Training Seminar",
    category: "Workshops & Training",
    description:
      "Industry-aligned aptitude test preparation and career readiness session conducted with Rubicon.",
  },
  {
    id: 4,
    src: "/images/events/event-04.jpg",
    title: "Placement Readiness & Skill Cohort",
    category: "Workshops & Training",
    description:
      "Participating students, faculty coordinators, and trainers in front of the SPCOE Main Building.",
  },
  {
    id: 5,
    src: "/images/events/event-05.jpg",
    title: "Self-Defense & Student Wellness Workshop",
    category: "Wellness & Fitness",
    description:
      "Hands-on self-defense, discipline, and physical wellness training session for students.",
  },
  {
    id: 6,
    src: "/images/events/event-06.jpg",
    title: "Five-Day Full Stack Hands-On Workshop",
    category: "Workshops & Training",
    description:
      "Interactive five-day technical workshop on practical implementation of Full Stack projects with placement-focused logic.",
  },
  {
    id: 7,
    src: "/images/events/event-07.jpg",
    title: "Save Girl Child Awareness Rally",
    category: "NSS & Social Outreach",
    description:
      "SPCOE students leading a community awareness rally under the Save Girl Child Campaign.",
  },
  {
    id: 8,
    src: "/images/events/event-08.jpg",
    title: "Ganeshotsav Welcome at Main Entrance",
    category: "Cultural & Traditional",
    description:
      "Students and faculty welcoming Lord Ganesha at the SPCOE campus entrance with traditional music.",
  },
  {
    id: 9,
    src: "/images/events/event-09.jpg",
    title: "Traditional Day Cultural Gathering",
    category: "Cultural & Traditional",
    description:
      "Vibrant cultural celebration and group showcase in the SPCOE seminar hall.",
  },
  {
    id: 10,
    src: "/images/events/event-10.jpg",
    title: "NSS Free Health Checkup Camp",
    category: "NSS & Social Outreach",
    description:
      "Joint medical and health checkup camp organized by the SPCOE NSS unit for local villagers.",
  },
  {
    id: 11,
    src: "/images/events/event-11.jpg",
    title: "NSS Tree Plantation Drive",
    category: "NSS & Social Outreach",
    description:
      "NSS volunteers planting saplings to promote environmental sustainability and green campus initiatives.",
  },
  {
    id: 12,
    src: "/images/events/event-12.jpg",
    title: "NSS Special Residential Camp — Dingore",
    category: "NSS & Social Outreach",
    description:
      "SPCOE NSS volunteers and faculty coordinators during the rural community outreach camp at Dingore.",
  },
  {
    id: 13,
    src: "/images/events/event-13.jpg",
    title: "Voluntary Blood Donation Camp",
    category: "NSS & Social Outreach",
    description:
      "Students and volunteers participating in the campus Blood Donation Camp to support healthcare.",
  },
  {
    id: 14,
    src: "/images/events/event-14.jpg",
    title: "NSS Blood Donation & Community Service",
    category: "NSS & Social Outreach",
    description:
      "Faculty, NSS coordinators, and student donors at the annual blood donation initiative.",
  },
  {
    id: 15,
    src: "/images/events/event-15.jpg",
    title: "Morning Yoga & NSS Fitness Session",
    category: "Wellness & Fitness",
    description:
      "Early morning yoga and physical fitness session conducted during the NSS Special Camp.",
  },
];

const CATEGORIES: EventCategory[] = [
  "All",
  "Cultural & Traditional",
  "Workshops & Training",
  "NSS & Social Outreach",
  "Wellness & Fitness",
];

export default function EventsGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<EventCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredEvents =
    selectedCategory === "All"
      ? EVENTS_DATA
      : EVENTS_DATA.filter((item) => item.category === selectedCategory);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredEvents[lightboxIndex] ?? null : null;

  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredEvents.length) % filteredEvents.length
    );
  };

  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredEvents.length);
  };

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header & Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Campus Life Highlights
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Photo Gallery — Events @ SPCOE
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
          {filteredEvents.map((item, idx) => (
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
