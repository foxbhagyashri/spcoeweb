"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { COLLEGE_INFO, KEY_METRICS } from "@/lib/spcoe-data";
import { ArrowRightIcon, CheckBadgeIcon, MapPinIcon } from "./Icons";

interface HeroSlide {
  id: string;
  tabLabel: string;
  tabSummary: string;
  image?: string;
  video?: string;
  alt: string;
  eyebrow: string;
  headline: string;
  subtext: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "campus-video",
    tabLabel: "Campus Tour",
    tabSummary: "Watch SPCOE Otur Campus, Labs & Student Life",
    video: "/videos/spcoe-website.mp4",
    alt: "Sharadchandra Pawar College of Engineering campus tour video",
    eyebrow: `Welcome to SPCOE • DTE Code ${COLLEGE_INFO.dteCode} • Since 2009`,
    headline: "Empowering Future Engineers Through Innovation & Excellence",
    subtext:
      "NAAC 'A' Grade Accredited & AICTE Approved engineering campus at Dumbarwadi (Otur), Dist. Pune — offering B.E., M.E., and MCA programs.",
    primaryCta: { label: "Explore Programs", href: "/#programs" },
    secondaryCta: { label: "Admission Enquiry", href: "/#enquiry" },
  },
  {
    id: "scholarships",
    tabLabel: "Scholarships",
    tabSummary: "MahaDBT, EBC, OBC, SC/ST, VJNT & Minority Fee Schemes",
    image: "/images/hero-campus.jpg",
    alt: "Sharadchandra Pawar College of Engineering campus at Otur, Pune",
    eyebrow: `Scholarships & Admissions 2027–28 • DTE Code ${COLLEGE_INFO.dteCode}`,
    headline: "Your Future Starts Here — Scholarships, Private Scholarships & Financial Aid",
    subtext:
      "Full Maharashtra State Government scholarship facilitation (EBC / Rajarshi Shahu Maharaj, OBC, SC/ST, VJNT, Minority) and FRA-approved fee transparency.",
    primaryCta: { label: "Explore Scholarships", href: "/info/scholarships" },
    secondaryCta: { label: "Admission Enquiry", href: "/#enquiry" },
  },
  {
    id: "placements",
    tabLabel: "Placements",
    tabSummary: "Capgemini, Wipro, TCS, Infosys, HP & T&P Grooming",
    image: "/images/hero-labs.jpg",
    alt: "Students preparing for technical placements in SPCOE laboratory",
    eyebrow: "Training & Placement Cell • Learn Today, Lead Tomorrow",
    headline: "Career-Focused Placements & Industry Readiness",
    subtext:
      "Structured aptitude training, coding bootcamps, GD & mock interviews coordinated by our T&P Cell, connecting students with leading IT and core recruiters.",
    primaryCta: { label: "Explore Placements", href: "/#placements" },
    secondaryCta: { label: "Industry Cell (IIIC)", href: "/info/institution-industry-cell" },
  },
  {
    id: "programs",
    tabLabel: "Academic Programs",
    tabSummary: "B.E. (Comp, AI & ML, E&TC, Mech), M.E. & MCA",
    image: "/images/hero-labs.jpg",
    alt: "SPCOE students working in AI, Computer, and Electronics Engineering labs",
    eyebrow: "Academic Programs • SPPU Affiliated & AICTE Approved",
    headline: "Discover Your Engineering Path (UG & PG)",
    subtext:
      "7 degree programs: B.E. in Computer, AI & ML, E&TC, and Mechanical Engineering; M.E. in Computer & VLSI; and Postgraduate MCA.",
    primaryCta: { label: "Explore Programs", href: "/#programs" },
    secondaryCta: {
      label: "Academic Calendar",
      href: "http://collegecirculars.unipune.ac.in/sites/documents/Academic%20Calender/Forms/AllItems.aspx",
    },
  },
  {
    id: "facilities",
    tabLabel: "Campus Facilities",
    tabSummary: "Central Library, 200+ Hostel Capacity, Wi-Fi & Sports",
    image: "/images/hero-library.jpg",
    alt: "SPCOE Central Library and Digital Learning Hub with sunlit reading spaces",
    eyebrow: "Campus Facilities • Experience Learning Beyond Classrooms",
    headline: "Modern Library, Labs, Hostels & Sports Campus",
    subtext:
      "Separate boys & girls hostels (200+ seats), print & e-journal Central Library, high-speed campus Wi-Fi, seminar halls, gymkhana, and NSS.",
    primaryCta: { label: "Explore Campus", href: "/#campus" },
    secondaryCta: { label: "Hostel Details", href: "/info/hostel" },
  },
  {
    id: "usps",
    tabLabel: "College USPs",
    tabSummary: "NAAC ‘A’ Grade • Since 2009 • DTE Code 06322 • OBE",
    image: "/images/hero-campus.jpg",
    alt: "SPCOE green residential campus in Pune District",
    eyebrow: "College USPs (Unique Selling Points) • Since 2009",
    headline: "NAAC Grade ‘A’ Accredited Engineering Excellence",
    subtext:
      "Outcome-Based Education (OBE), dedicated mentor-mentee guidance, strong industry-institute interaction, and a serene residential campus in Pune District.",
    primaryCta: { label: "Why SPCOE", href: "/#about" },
    secondaryCta: { label: "Accreditations", href: "/#accreditations" },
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
      className="relative bg-[#0E5BA8] text-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="SPCOE Highlights"
    >
      {/* Background Image Slider */}
      <div className="relative min-h-[540px] lg:min-h-[590px] flex items-center">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${idx === activeIndex ? "opacity-100 z-0" : "opacity-0 z-0"
              }`}
            aria-hidden={idx !== activeIndex}
          >
            {slide.video ? (
              <video
                src={slide.video}
                autoPlay
                muted
                loop
                playsInline
                aria-label={slide.alt}
                className="w-full h-full object-cover object-center"
              />
            ) : slide.image ? (
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            ) : null}
          </div>
        ))}

        {/* Light Academic Blue Overlay (hidden on video-only slide) */}
        {!currentSlide.video && (
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#083D6F]/75 via-[#0E5BA8]/55 to-[#178BAA]/25" />
        )}

        {/* Foreground Content (hidden on 1st video slide; continues from 2nd slide) */}
        {!currentSlide.video && (
          <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20 lg:pt-14 lg:pb-22">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Left Slide Content */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7D117] text-[#083D6F] text-xs font-extrabold tracking-wide">
                    <CheckBadgeIcon className="w-4 h-4" />
                    {COLLEGE_INFO.naacGrade}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">
                    AICTE Approved • SPPU Affiliated
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">
                    DTE CAP Code: {COLLEGE_INFO.dteCode}
                  </span>
                </div>

                <p className="text-[#F7D117] text-xs sm:text-sm font-bold uppercase tracking-widest">
                  {currentSlide.eyebrow}
                </p>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-bold leading-tight text-white">
                  {currentSlide.headline}
                </h1>

                <p className="flex items-center gap-2 text-slate-200 text-sm sm:text-base">
                  <MapPinIcon className="w-4 h-4 text-[#F7D117] shrink-0" />
                  <span>
                    {COLLEGE_INFO.trustName} {COLLEGE_INFO.name},{" "}
                    {COLLEGE_INFO.locationTag}
                  </span>
                </p>

                <p className="text-slate-100 text-base sm:text-lg leading-relaxed max-w-2xl">
                  {currentSlide.subtext}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={currentSlide.primaryCta.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm sm:text-base shadow-md transition-all"
                  >
                    <span>{currentSlide.primaryCta.label}</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                  {currentSlide.secondaryCta.href.startsWith("http") ? (
                    <a
                      href={currentSlide.secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-transparent hover:bg-white/10 border-2 border-white text-white font-semibold text-sm sm:text-base transition-all"
                    >
                      <span>{currentSlide.secondaryCta.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={currentSlide.secondaryCta.href}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-transparent hover:bg-white/10 border-2 border-white text-white font-semibold text-sm sm:text-base transition-all"
                    >
                      <span>{currentSlide.secondaryCta.label}</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Right: Interactive 5 Key Pillars Card */}
              <div className="lg:col-span-5">
                <div className="rounded-xl bg-[#083D6F]/65 backdrop-blur-md border border-white/25 p-5 sm:p-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                      SPCOE Key Pillars
                    </p>
                    <span className="text-[11px] text-slate-300">
                      Click to preview
                    </span>
                  </div>

                  <div className="space-y-2">
                    {HERO_SLIDES.map((pillar, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-all flex items-start justify-between gap-3 ${isActive
                            ? "bg-[#F7D117] text-[#083D6F] border-[#F7D117] shadow-sm"
                            : "bg-white/5 hover:bg-white/15 text-white border-white/10"
                            }`}
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-sm leading-snug">
                              {pillar.tabLabel}
                            </p>
                            <p
                              className={`text-xs mt-0.5 truncate ${isActive ? "text-[#05294c]" : "text-slate-300"
                                }`}
                            >
                              {pillar.tabSummary}
                            </p>
                          </div>
                          <ArrowRightIcon
                            className={`w-4 h-4 shrink-0 mt-1 ${isActive ? "text-[#083D6F]" : "text-[#F7D117]"
                              }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Slider Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#05294c]/75 hover:bg-[#F7D117] hover:text-[#083D6F] border border-white/30 text-white items-center justify-center transition-colors"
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
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#05294c]/75 hover:bg-[#F7D117] hover:text-[#083D6F] border border-white/30 text-white items-center justify-center transition-colors"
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
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}: ${slide.tabLabel}`}
              className={`h-1.5 rounded-full transition-all ${idx === activeIndex
                ? "w-9 bg-[#F7D117]"
                : "w-6 bg-white/40 hover:bg-white/75"
                }`}
            />
          ))}
        </div>
      </div>

      {/* 2. USP / Key Facts Strip (Matching HTML Layout) */}
      <div className="bg-white border-y border-slate-200 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {KEY_METRICS.map((metric) => (
            <article key={metric.label} className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {metric.label}
              </p>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {metric.sub}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
