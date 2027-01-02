import React from "react";
import Link from "next/link";
import {
  ACCREDITATIONS,
  CAMPUS_MOSAIC,
  TESTIMONIALS,
} from "@/lib/spcoe-data";
import { AccreditationLogo } from "./AccreditationLogos";

export default function HomeHighlights() {
  return (
    <>
      {/* 4. Accreditations & Approvals Band */}
      <section id="accreditations" className="py-14 bg-[#eaeef8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Recognised Excellence
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Accreditations &amp; Approvals
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Recognised by national and state statutory bodies.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {ACCREDITATIONS.map((acc) => (
              <div
                key={acc.title}
                className="bg-white rounded-xl border border-slate-200 hover:border-[#083D6F] p-5 text-center flex flex-col items-center justify-center gap-2.5 min-h-[148px] shadow-xs hover:shadow-md transition-all"
              >
                <AccreditationLogo title={acc.title} />
                <div>
                  <span className="block font-serif text-base font-bold text-[#083D6F]">
                    {acc.title}
                  </span>
                  <span className="block text-xs text-slate-600 mt-0.5">
                    {acc.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Student & Alumni Testimonials */}
      <section id="testimonials" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Student Voices
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              What Students &amp; Alumni Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-xl bg-[#f6f7fa] border border-slate-200 p-6 flex flex-col justify-between gap-5"
              >
                <p className="font-serif text-base sm:text-lg text-slate-800 leading-relaxed">
                  “{t.quote}”
                </p>
                <footer className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#083D6F] text-[#F7D117] font-bold text-sm flex items-center justify-center shrink-0">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#083D6F]">{t.name}</p>
                    <p className="text-xs text-slate-600">{t.role}</p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Campus Life Mosaic Grid */}
      <section id="campus" className="py-16 bg-[#eaeef8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Beyond Classrooms
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Campus Life @ SPCOE
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-1">
                Hostels, laboratories, library, sports, cultural fests, and
                student clubs.
              </p>
            </div>
            <Link
              href="/info/hostel"
              className="px-5 py-2.5 rounded-md border-2 border-[#083D6F] text-[#083D6F] hover:bg-[#083D6F] hover:text-white text-sm font-bold transition-colors"
            >
              Explore Hostel &amp; Campus
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[160px] sm:auto-rows-[180px] gap-3">
            {CAMPUS_MOSAIC.map((tile) => (
              <div
                key={tile.title}
                className={`${tile.span} group relative overflow-hidden rounded-xl bg-gradient-to-br ${tile.gradient} p-5 text-white flex flex-col justify-end shadow-sm`}
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05294C]/85 via-[#083D6F]/25 to-transparent" />
                <div className="relative z-10">
                  <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug">
                    {tile.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1">
                    {tile.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
