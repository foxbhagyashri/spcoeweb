import React from "react";
import Link from "next/link";
import { RECOGNITIONS } from "@/lib/spcoe-data";
import { ArrowRightIcon, CheckBadgeIcon } from "./Icons";

export default function StudentPlacementsSection() {
  const placements = RECOGNITIONS.filter(
    (item) => item.category === "placement"
  );

  return (
    <section
      id="student-placements"
      className="py-16 bg-white border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Career Outcomes
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#083D6F] mt-1">
              Student Placements
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              Consistent campus placements across leading IT services, product
              engineering, and core manufacturing companies.
            </p>
          </div>

          <Link
            href="/#placements"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm self-start transition-colors shadow-xs"
          >
            <span>Training &amp; Placement Cell</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {placements.map((item) => (
            <article
              key={item.id}
              className="bg-[#f6f7fa] rounded-xl border border-slate-200 border-t-4 border-t-[#083D6F] p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7D117]/30 text-[#083D6F] text-xs font-bold">
                  <CheckBadgeIcon className="w-3.5 h-3.5 text-[#083D6F]" />
                  {item.badge}
                </span>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#083D6F] leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                  {item.subtitle}
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
