"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { COLLEGE_INFO, KEY_METRICS } from "@/lib/spcoe-data";
import { ArrowRightIcon, CheckBadgeIcon, MapPinIcon } from "./Icons";

interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  subtext: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "campus",
    image: "/images/hero-campus.jpg",
    alt: "Sharadchandra Pawar College of Engineering green campus and academic building at Otur, Pune",
    eyebrow: `${COLLEGE_INFO.trustName} • Since 2009`,
    headline: COLLEGE_INFO.name,
    subtext:
      "Empowering future-ready engineers through outcome-based technical education, modern laboratories, and strong ethical values in Pune District.",
  },
  {
    id: "labs",
    image: "/images/hero-labs.jpg",
    alt: "Students and faculty collaborating in SPCOE AI, Computer, and Electronics Engineering laboratory",
    eyebrow: "Industry-Aligned Innovation",
    headline: "Cutting-Edge AI, Computing & Core Engineering Labs",
    subtext:
      "Hands-on project mentorship across Computer Engineering, AI & Machine Learning, Electronics & Telecommunication, and Mechanical Engineering.",
  },
  {
    id: "library",
    image: "/images/hero-library.jpg",
    alt: "SPCOE Central Library and Digital Learning Hub with sunlit reading spaces",
    eyebrow: "Academic & Research Excellence",
    headline: "Central Library, Digital Hub & 200+ Hostel Campus",
    subtext:
      "Rich print & digital journal collections, high-speed campus Wi-Fi, and dedicated boys & girls hostels supporting focused student life.",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative bg-[#003647] text-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="SPCOE Campus Highlights"
    >
      {/* Background Image Slider */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${idx === activeIndex ? "opacity-100 z-0" : "opacity-0 z-0"
              }`}
            aria-hidden={idx !== activeIndex}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Logo-Matched Deep Teal & Royal Blue Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#003647]/95 via-[#004b63]/80 to-[#0a2e8a]/60" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#003647]/85 via-transparent to-[#003647]/35" />

        {/* Foreground Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-24 lg:pt-16 lg:pb-28">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Slide Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#008db8]/30 border border-cyan-300/50 text-cyan-200 text-xs font-bold tracking-wide backdrop-blur-xs">
                  <CheckBadgeIcon className="w-4 h-4" />
                  {COLLEGE_INFO.naacGrade} Accredited
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-slate-100 text-xs font-semibold backdrop-blur-xs">
                  AICTE Approved • SPPU Affiliated
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-slate-100 text-xs font-semibold backdrop-blur-xs">
                  DTE Code: {COLLEGE_INFO.dteCode}
                </span>
              </div>

              <div className="space-y-2.5">
                <p className="text-cyan-300 text-xs sm:text-sm font-bold uppercase tracking-widest">
                  {currentSlide.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white drop-shadow-sm">
                  {currentSlide.headline}
                </h2>
                <p className="flex items-center gap-2 text-slate-200 text-sm sm:text-base">
                  <MapPinIcon className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span>{COLLEGE_INFO.locationTag}</span>
                </p>
              </div>

              <p className="text-slate-100 text-base sm:text-lg leading-relaxed max-w-2xl">
                {currentSlide.subtext}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#programs"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#008db8] hover:bg-[#00a3d1] text-white font-bold text-sm sm:text-base shadow-lg shadow-cyan-950/40 transition-all"
                >
                  <span>Explore Programs</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm sm:text-base backdrop-blur-xs transition-all"
                >
                  <span>Admission Enquiry 2026–27</span>
                </a>
              </div>
            </div>

            {/* Right Institutional Highlight Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#003647]/85 backdrop-blur-md border border-cyan-300/25 p-6 sm:p-7 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-cyan-300 font-bold">
                      Admissions Portal
                    </p>
                    <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                      B.E. • M.E. • MCA
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-md bg-[#008db8] text-white text-xs font-extrabold">
                    2026–27
                  </span>
                </div>

                <ul className="space-y-3 text-sm text-slate-100">
                  <li className="flex items-start gap-2.5">
                    <CheckBadgeIcon className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>4 UG Engineering Branches:</strong> Computer, AI &amp;
                      ML, E&amp;TC, and Mechanical Engineering
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckBadgeIcon className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>3 PG Programs:</strong> M.E. Computer, M.E. VLSI &amp;
                      Embedded Systems, and MCA
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckBadgeIcon className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>Centralized CAP Code:</strong> {COLLEGE_INFO.dteCode}{" "}
                      (Institute Code: {COLLEGE_INFO.instituteCode})
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckBadgeIcon className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>Campus Facilities:</strong> Central Library, 200+
                      Hostel Seats, Wi-Fi &amp; T&amp;P Cell
                    </span>
                  </li>
                </ul>

                <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs text-slate-200">
                  <span>Admission Helpline: {COLLEGE_INFO.phone}</span>
                  <a
                    href="#notices"
                    className="text-cyan-300 font-semibold hover:underline"
                  >
                    View Notices →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls: Prev / Next & Dots */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#003647]/75 hover:bg-[#008db8] border border-white/25 text-white items-center justify-center transition-colors backdrop-blur-xs"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#003647]/75 hover:bg-[#008db8] border border-white/25 text-white items-center justify-center transition-colors backdrop-blur-xs"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}: ${slide.headline}`}
              className={`h-2.5 rounded-full transition-all ${idx === activeIndex
                ? "w-8 bg-cyan-300"
                : "w-2.5 bg-white/50 hover:bg-white/80"
                }`}
            />
          ))}
        </div>
      </div>

      {/* Overlapping Key Metrics Ribbon */}
      <div className="relative z-20 bg-[#f4f9fb] pt-0 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {KEY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-white rounded-xl p-5 shadow-md border border-slate-200/80 border-t-4 border-t-[#008db8] mt-15"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {metric.label}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#0a2e8a] mt-1">
                  {metric.value}
                </p>
                <p className="text-xs text-[#008db8] font-semibold mt-1">
                  {metric.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
