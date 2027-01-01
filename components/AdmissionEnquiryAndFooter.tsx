"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { COLLEGE_INFO, PROGRAMS } from "@/lib/spcoe-data";
import {
  normalizeIndianPhone,
  submitWebsiteEnquiry,
  validateIndianPhone,
} from "@/lib/enquiry";
import { CheckBadgeIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

export default function AdmissionEnquiryAndFooter() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    program: PROGRAMS[0].name,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
      {/* Innovation Yellow CTA Band (Matching HTML Layout + Brand Guidelines) */}
      <div className="bg-[#F7D117] text-[#083D6F] py-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Ready to join SPCOE?
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#05294c] mt-0.5">
              Use DTE CAP Code <strong>{COLLEGE_INFO.dteCode}</strong> or
              request counseling for 2027–28 admissions.
            </p>
          </div>
          <a
            href="#enquiry"
            className="px-6 py-3 rounded-md bg-[#083D6F] hover:bg-[#05294c] text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
          >
            Apply for Admission
          </a>
        </div>
      </div>

      {/* Admission Enquiry & Contact Section */}
      <section id="enquiry" className="py-16 bg-[#f6f7fa] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  Admissions &amp; Reach Us
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  Admission Enquiry 2027–28
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2">
                  Have questions about B.E., M.E., or MCA admissions, CAP
                  rounds (DTE Code: {COLLEGE_INFO.dteCode}), or hostel
                  facilities? Reach out to our Admission Cell.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-white border border-slate-200 flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#083D6F]">
                      Campus Address (Otur)
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {COLLEGE_INFO.campusAddress}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-white border border-slate-200 flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 text-[#178BAA] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#083D6F]">
                      Pune Corporate Office
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {COLLEGE_INFO.corporateOffice}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <a
                    href={`tel:${COLLEGE_INFO.rawPhone}`}
                    className="p-4 rounded-lg bg-white border border-slate-200 flex items-center gap-3 hover:border-[#083D6F] transition-colors"
                  >
                    <PhoneIcon className="w-5 h-5 text-[#083D6F] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">
                        Helpline
                      </p>
                      <p className="text-sm font-bold text-[#083D6F]">
                        {COLLEGE_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${COLLEGE_INFO.email}`}
                    className="p-4 rounded-lg bg-white border border-slate-200 flex items-center gap-3 hover:border-[#083D6F] transition-colors min-w-0"
                  >
                    <MailIcon className="w-5 h-5 text-[#083D6F] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase text-slate-500">
                        Email
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#083D6F] truncate">
                        {COLLEGE_INFO.email}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckBadgeIcon className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#083D6F]">
                    Enquiry Received
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto">
                    Thank you, <strong>{formData.fullName}</strong>. Our SPCOE
                    Admission Cell will contact you at{" "}
                    <strong>{formData.phone}</strong> regarding{" "}
                    <strong>{formData.program}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        phone: "",
                        email: "",
                        program: PROGRAMS[0].name,
                        message: "",
                      });
                    }}
                    className="px-5 py-2.5 rounded-md bg-[#083D6F] text-white text-sm font-semibold hover:bg-[#05294c]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-serif text-xl font-bold text-[#083D6F] mb-2">
                    Request Admission Counseling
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
                        placeholder="Enter your full name"
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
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
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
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
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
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
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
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
                      Query / CET / GATE Score (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Share your entrance exam details or questions..."
                      className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-7 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] disabled:opacity-60 text-[#083D6F] font-bold text-sm shadow-sm transition-colors"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Admission Enquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <InstitutionalFooter />
    </>
  );
}

export function InstitutionalFooter() {
  return (
    <footer className="bg-[#05294c] text-slate-200 pt-14 pb-8 border-t-4 border-[#F7D117]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/15">
          {/* Brand with Official Logo */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-white">
              <div className="w-12 h-12 rounded-full bg-white p-0.5 shrink-0 flex items-center justify-center shadow-sm">
                <Image
                  src="/images/spcoe-logo.png"
                  alt="SPCOE Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#F7D117] font-bold">
                  SGMSPM&apos;s • Since 2009
                </p>
                <p className="font-serif font-bold text-base leading-tight">
                  {COLLEGE_INFO.shortName}, Otur (Pune)
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              {COLLEGE_INFO.trustName} {COLLEGE_INFO.name}. Approved by
              AICTE, DTE Maharashtra &amp; Affiliated to Savitribai Phule Pune
              University (SPPU).
            </p>
            <p className="text-xs font-semibold text-[#F7D117]">
              DTE Code: {COLLEGE_INFO.dteCode} • {COLLEGE_INFO.naacGrade}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/info/about-institute" className="hover:text-[#F7D117]">
                  About Institute &amp; Trust
                </Link>
              </li>
              <li>
                <Link href="/#programs" className="hover:text-[#F7D117]">
                  B.E., M.E. &amp; MCA Programs
                </Link>
              </li>
              <li>
                <Link href="/info/admissions" className="hover:text-[#F7D117]">
                  Admissions &amp; Fee Structure
                </Link>
              </li>
              <li>
                <a
                  href="http://collegecirculars.unipune.ac.in/sites/documents/Academic%20Calender/Forms/AllItems.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7D117]"
                >
                  Academic Calendar
                </a>
              </li>
              <li>
                <Link href="/info/ai-integration-guidelines" className="hover:text-[#F7D117]">
                  AI Integration Guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Statutory & Student Support */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white mb-3">
              Governance &amp; Cells
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/info/iqac" className="hover:text-[#F7D117]">
                  IQAC
                </Link>
              </li>
              <li>
                <Link href="/info/anti-ragging" className="hover:text-[#F7D117]">
                  Anti-Ragging Committee
                </Link>
              </li>
              <li>
                <Link href="/info/grievance-redressal" className="hover:text-[#F7D117]">
                  Grievance Redressal Cell
                </Link>
              </li>
              <li>
                <Link href="/info/internal-complaint-committee" className="hover:text-[#F7D117]">
                  Internal Complaint Committee
                </Link>
              </li>
              <li>
                <Link href="/info/mandatory-disclosure" className="hover:text-[#F7D117]">
                  Mandatory Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white mb-3">
              Contact Information
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>{COLLEGE_INFO.campusAddress}</li>
              <li>
                <strong className="text-white">Phone:</strong>{" "}
                {COLLEGE_INFO.phone}
              </li>
              <li>
                <strong className="text-white">Email:</strong>{" "}
                {COLLEGE_INFO.email}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <p>© 2026 {COLLEGE_INFO.name}, Otur. All Rights Reserved.</p>
          <p>
            DTE Code: {COLLEGE_INFO.dteCode} | Affiliated to SPPU, Pune
          </p>
        </div>
      </div>
    </footer>
  );
}
