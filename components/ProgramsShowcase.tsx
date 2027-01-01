"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COLLEGE_INFO, ProgramItem, PROGRAMS } from "@/lib/spcoe-data";
import {
  normalizeIndianPhone,
  submitWebsiteEnquiry,
  validateIndianPhone,
} from "@/lib/enquiry";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

interface ProgramsShowcaseProps {
  level: "UG" | "PG";
  title: string;
  subtitle: string;
  badgeText: string;
  eligibilitySummary: string;
  feeRows: {
    category: string;
    tuitionStatus: string;
    applicableFee: string;
    remarks: string;
  }[];
  faqs: { question: string; answer: string }[];
}

export default function ProgramsShowcase({
  level,
  title,
  subtitle,
  badgeText,
  eligibilitySummary,
  feeRows,
  faqs,
}: ProgramsShowcaseProps) {
  const levelPrograms: ProgramItem[] = PROGRAMS.filter(
    (p) => p.level === level
  );
  const [selectedId, setSelectedId] = useState<string>(
    levelPrograms[0]?.id ?? ""
  );

  const selectedProgram =
    levelPrograms.find((p) => p.id === selectedId) ?? levelPrograms[0];

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    program: levelPrograms[0]?.name ?? "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleSelectProgram(prog: ProgramItem) {
    setSelectedId(prog.id);
    setFormData((prev) => ({ ...prev, program: prog.name }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const phoneError = validateIndianPhone(formData.phone);
    if (phoneError) {
      setErrorMsg(phoneError);
      return;
    }

    setIsSubmitting(true);
    const result = await submitWebsiteEnquiry({
      fullName: formData.fullName,
      phoneNumber: formData.phone,
      email: formData.email,
      program: formData.program,
      message: formData.message,
    });
    setIsSubmitting(false);

    if (!result.success) {
      setErrorMsg(result.message);
      return;
    }

    setSubmitted(true);
  }

  return (
    <>
      {/* 1. MITAOE-Inspired Hero Banner */}
      <section className="bg-[#083D6F] text-white py-14 border-b-4 border-[#F7D117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
          <nav className="text-xs text-slate-300 flex items-center gap-2">
            <Link href="/" className="hover:text-[#F7D117]">
              Home
            </Link>
            <span>/</span>
            <span>Programs</span>
            <span>/</span>
            <span className="text-[#F7D117] font-semibold">{title}</span>
          </nav>

          <div className="flex flex-wrap gap-2">
            {[
              COLLEGE_INFO.naacGrade,
              "AICTE Approved",
              "Affiliated to SPPU, Pune",
              `DTE CAP Code: ${COLLEGE_INFO.dteCode}`,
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

          <div className="max-w-4xl space-y-3">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
              {badgeText}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {title}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
              {subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive Program Selector + Basic Details Below */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Click Any Program to View Basic Details
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Select a Specialization
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Showing {levelPrograms.length} SPPU-affiliated programs
            </p>
          </div>

          {/* Clickable Program Cards Grid */}
          <div
            className={`grid gap-4 ${
              levelPrograms.length === 4
                ? "sm:grid-cols-2 lg:grid-cols-4"
                : "sm:grid-cols-3"
            }`}
          >
            {levelPrograms.map((prog) => {
              const isSelected = prog.id === selectedProgram?.id;
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => handleSelectProgram(prog)}
                  className={`text-left rounded-xl p-5 border-2 transition-all flex flex-col justify-between gap-4 ${
                    isSelected
                      ? "bg-[#083D6F] text-white border-[#083D6F] shadow-lg ring-2 ring-[#F7D117]"
                      : "bg-[#f6f7fa] text-slate-900 border-slate-200 hover:border-[#083D6F] hover:bg-white"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          isSelected
                            ? "bg-[#F7D117] text-[#083D6F]"
                            : "bg-[#083D6F]/10 text-[#083D6F]"
                        }`}
                      >
                        {prog.degree}
                      </span>
                      <span
                        className={`text-[11px] font-semibold ${
                          isSelected ? "text-slate-200" : "text-slate-500"
                        }`}
                      >
                        {prog.duration} • {prog.semesters}
                      </span>
                    </div>

                    <h3
                      className={`font-serif text-lg font-bold leading-snug ${
                        isSelected ? "text-white" : "text-[#083D6F]"
                      }`}
                    >
                      {prog.name}
                    </h3>
                  </div>

                  <div
                    className={`pt-3 border-t flex items-center justify-between text-xs font-bold ${
                      isSelected
                        ? "border-white/20 text-[#F7D117]"
                        : "border-slate-200 text-[#178BAA]"
                    }`}
                  >
                    <span>Intake: {prog.intake}</span>
                    <span>{isSelected ? "Selected ✓" : "View Details ↓"}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Basic Detail Panel Displayed Below on Click */}
          {selectedProgram && (
            <div className="rounded-2xl bg-[#f6f7fa] border border-slate-200 border-t-4 border-t-[#F7D117] p-6 sm:p-8 shadow-sm">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-md bg-[#083D6F] text-white text-xs font-bold">
                      {selectedProgram.degree} Program
                    </span>
                    <span className="px-3 py-1 rounded-md bg-[#F7D117]/30 text-[#083D6F] text-xs font-bold">
                      {selectedProgram.duration} • {selectedProgram.semesters}
                    </span>
                    <span className="px-3 py-1 rounded-md bg-white border border-slate-200 text-[#083D6F] text-xs font-bold">
                      Intake: {selectedProgram.intake}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F]">
                    {selectedProgram.name}
                  </h3>

                  <p className="text-slate-700 text-base leading-relaxed">
                    {selectedProgram.description}
                  </p>

                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                      Key Program Highlights
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {selectedProgram.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-sm text-slate-700 bg-white p-3 rounded-lg border border-slate-200"
                        >
                          <CheckBadgeIcon className="w-4 h-4 text-[#083D6F] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/programs/${selectedProgram.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm shadow-xs transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                    <a
                      href="#program-enquiry"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md border-2 border-[#083D6F] text-[#083D6F] hover:bg-[#083D6F] hover:text-white font-bold text-sm transition-colors"
                    >
                      Enquire for {selectedProgram.shortName}
                    </a>
                  </div>
                </div>

                {/* Right Quick Facts Card */}
                <div className="lg:col-span-4 bg-[#083D6F] text-white rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-3 border-b border-white/15 pb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F7D117] text-[#083D6F] flex items-center justify-center shrink-0">
                      <GraduationCapIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#F7D117]">
                        Program Snapshot
                      </p>
                      <p className="font-serif font-bold text-base">
                        {selectedProgram.shortName}
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-2.5 text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-300">Duration:</dt>
                      <dd className="font-bold text-white">
                        {selectedProgram.duration}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-300">Semesters:</dt>
                      <dd className="font-bold text-white">
                        {selectedProgram.semesters}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-300">Sanctioned Intake:</dt>
                      <dd className="font-bold text-[#F7D117]">
                        {selectedProgram.intake}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-300">DTE CAP Code:</dt>
                      <dd className="font-bold text-white">
                        {COLLEGE_INFO.dteCode}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-2 border-t border-white/15 text-xs text-slate-200 leading-relaxed">
                    <strong className="text-[#F7D117]">Eligibility:</strong>{" "}
                    {eligibilitySummary}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Program Fees Section */}
      <section id="program-fees" className="py-16 bg-[#f6f7fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                FRA Maharashtra Regulated
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Program Fees &amp; Scholarship Concessions
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-1.5 max-w-2xl">
                Tuition and development fees are governed by the Fee Regulating
                Authority (FRA), Government of Maharashtra, with full MahaDBT
                scholarship support.
              </p>
            </div>
            <Link
              href="/info/scholarships"
              className="px-5 py-2.5 rounded-md bg-[#083D6F] hover:bg-[#05294c] text-white text-sm font-bold self-start transition-colors"
            >
              View Scholarship Schemes →
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-5 font-bold">Admission Category</th>
                    <th className="py-3.5 px-5 font-bold">
                      Tuition Fee Concession
                    </th>
                    <th className="py-3.5 px-5 font-bold">Fee Applicability</th>
                    <th className="py-3.5 px-5 font-bold">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {feeRows.map((row) => (
                    <tr
                      key={row.category}
                      className="hover:bg-[#f6f7fa] transition-colors"
                    >
                      <td className="py-4 px-5 font-bold text-[#083D6F]">
                        {row.category}
                      </td>
                      <td className="py-4 px-5">
                        <span className="px-2.5 py-1 rounded-full bg-[#F7D117]/30 text-[#083D6F] text-xs font-bold">
                          {row.tuitionStatus}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-semibold text-slate-700">
                        {row.applicableFee}
                      </td>
                      <td className="py-4 px-5 text-slate-600">
                        {row.remarks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-[#eaeef8] border-t border-slate-200 text-xs sm:text-sm text-[#083D6F] flex flex-wrap items-center justify-between gap-2">
              <span>
                Note: For exact current-year FRA approved fee figures, contact
                the Accounts &amp; Admission Cell at{" "}
                <strong>{COLLEGE_INFO.phone}</strong>.
              </span>
              <Link
                href="/info/fee-structure"
                className="font-bold underline hover:text-[#178BAA]"
              >
                Full Fee Policy →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Enquiry Form Section */}
      <section
        id="program-enquiry"
        className="py-16 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Admissions 2027–28
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Program Admission Enquiry
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Get guidance on eligibility, CAP option form filling (DTE Code:{" "}
                {COLLEGE_INFO.dteCode}), scholarships, and campus hostel
                availability.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 flex items-start gap-3">
                <MapPinIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-600">
                  {COLLEGE_INFO.campusAddress}
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${COLLEGE_INFO.rawPhone}`}
                  className="p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 flex items-center gap-3 hover:border-[#083D6F]"
                >
                  <PhoneIcon className="w-5 h-5 text-[#083D6F] shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Helpline
                    </p>
                    <p className="text-sm font-bold text-[#083D6F]">
                      {COLLEGE_INFO.phone}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${COLLEGE_INFO.email}`}
                  className="p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 flex items-center gap-3 hover:border-[#083D6F] min-w-0"
                >
                  <MailIcon className="w-5 h-5 text-[#083D6F] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Email
                    </p>
                    <p className="text-xs font-bold text-[#083D6F] truncate">
                      {COLLEGE_INFO.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#f6f7fa] rounded-xl p-6 sm:p-8 border border-slate-200">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckBadgeIcon className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#083D6F]">
                  Enquiry Submitted
                </h3>
                <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto">
                  Thank you, <strong>{formData.fullName}</strong>. Our Admission
                  Cell will reach out to you at{" "}
                  <strong>{formData.phone}</strong> regarding{" "}
                  <strong>{formData.program}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-md bg-[#083D6F] text-white text-sm font-semibold"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#083D6F]">
                  Enquire About {selectedProgram?.shortName ?? title}
                </h3>
                {errorMsg && (
                  <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Student Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="Enter full name"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[6-9][0-9]{9}"
                      required
                      value={formData.phone}
                      onChange={(e) => {
                        setErrorMsg(null);
                        setFormData({
                          ...formData,
                          phone: normalizeIndianPhone(e.target.value),
                        });
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="student@example.com"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Program of Interest
                    </label>
                    <select
                      value={formData.program}
                      onChange={(e) =>
                        setFormData({ ...formData, program: e.target.value })
                      }
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
                    >
                      {PROGRAMS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.degree} — {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Message / Entrance Score (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Share MHT-CET / JEE / GATE / MCA-CET details or questions..."
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] disabled:opacity-60 text-[#083D6F] font-bold text-sm shadow-xs transition-colors"
                >
                  {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section id="faq" className="py-16 bg-[#eaeef8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Program FAQs
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group bg-white rounded-lg border border-slate-200 overflow-hidden"
              >
                <summary className="cursor-pointer px-5 py-4 font-bold text-[#083D6F] text-sm sm:text-base flex items-center justify-between gap-4 list-none">
                  <span>{faq.question}</span>
                  <span className="text-[#083D6F] bg-[#F7D117] w-6 h-6 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
