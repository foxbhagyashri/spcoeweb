"use client";

import React, { useState } from "react";
import Image from "next/image";
import { COLLEGE_INFO, PROGRAMS } from "@/lib/spcoe-data";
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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
  }

  return (
    <>
      {/* Admission Enquiry & Contact Section */}
      <section id="enquiry" className="py-16 bg-[#f4f9fb] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#008db8]">
                  Admissions &amp; Reach Us
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0a2e8a] mt-1">
                  Admission Enquiry 2026–27
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2">
                  Have questions about B.E., M.E., or MCA admissions, CAP
                  rounds (DTE Code: {COLLEGE_INFO.dteCode}), or hostel
                  facilities? Reach out to our Admission Cell.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 text-[#008db8] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#0a2e8a]">
                      Campus Address (Otur)
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {COLLEGE_INFO.campusAddress}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 text-[#0a2e8a] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#0a2e8a]">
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
                    className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3 hover:border-[#008db8] transition-colors"
                  >
                    <PhoneIcon className="w-5 h-5 text-[#008db8] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">
                        Helpline
                      </p>
                      <p className="text-sm font-bold text-[#0a2e8a]">
                        {COLLEGE_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${COLLEGE_INFO.email}`}
                    className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3 hover:border-[#008db8] transition-colors min-w-0"
                  >
                    <MailIcon className="w-5 h-5 text-[#008db8] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase text-slate-500">
                        Email
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#0a2e8a] truncate">
                        {COLLEGE_INFO.email}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#15803d] flex items-center justify-center mx-auto">
                    <CheckBadgeIcon className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#0a2e8a]">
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
                    className="px-5 py-2.5 rounded-lg bg-[#004b63] text-white text-sm font-semibold hover:bg-[#003647]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-serif text-xl font-bold text-[#0a2e8a] mb-2">
                    Request Admission Counseling
                  </h3>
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
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008db8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="e.g. 98XXXXXXXX"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008db8]"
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
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008db8]"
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
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#008db8]"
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
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008db8]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 rounded-lg bg-[#008db8] hover:bg-[#007396] text-white font-bold text-sm shadow-sm transition-colors"
                  >
                    Submit Admission Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Footer */}
      <footer className="bg-[#003647] text-slate-200 pt-14 pb-8 border-t-4 border-[#008db8]">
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
                  <p className="text-[10px] uppercase tracking-wider text-cyan-300 font-bold">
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
              <p className="text-xs font-semibold text-cyan-300">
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
                  <a href="#about" className="hover:text-cyan-300">
                    About Institute &amp; Principal
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-cyan-300">
                    B.E., M.E. &amp; MCA Programs
                  </a>
                </li>
                <li>
                  <a href="#notices" className="hover:text-cyan-300">
                    Notices &amp; Academic Calendar
                  </a>
                </li>
                <li>
                  <a href="#placements" className="hover:text-cyan-300">
                    Training &amp; Placement Cell
                  </a>
                </li>
                <li>
                  <a href="#facilities" className="hover:text-cyan-300">
                    Library, Hostels &amp; Labs
                  </a>
                </li>
              </ul>
            </div>

            {/* Statutory & Student Support */}
            <div>
              <h4 className="font-serif text-sm font-bold text-white mb-3">
                Student Support &amp; Cells
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#statutory" className="hover:text-cyan-300">
                    IQAC &amp; NAAC Accreditation
                  </a>
                </li>
                <li>
                  <a href="#statutory" className="hover:text-cyan-300">
                    Anti-Ragging Committee
                  </a>
                </li>
                <li>
                  <a href="#statutory" className="hover:text-cyan-300">
                    Grievance Redressal Cell
                  </a>
                </li>
                <li>
                  <a href="#statutory" className="hover:text-cyan-300">
                    Internal Complaint &amp; Women Cell
                  </a>
                </li>
                <li>
                  <a href="#statutory" className="hover:text-cyan-300">
                    NSS &amp; Industry-Institute Cell
                  </a>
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
    </>
  );
}
