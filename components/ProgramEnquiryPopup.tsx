"use client";

import React, { useEffect, useState } from "react";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import { CheckBadgeIcon, CloseIcon } from "./Icons";

interface ProgramEnquiryPopupProps {
  programTitle: string;
}

export default function ProgramEnquiryPopup({
  programTitle,
}: ProgramEnquiryPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
  });

  // Open popup 5 seconds after page load
  useEffect(() => {
    const openTimer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);
    return () => clearTimeout(openTimer);
  }, []);

  // Auto-close 5 seconds after opening (unless user is actively interacting or submitted)
  useEffect(() => {
    if (!isOpen || isInteracting || submitted) return;
    const closeTimer = setTimeout(() => {
      setIsOpen(false);
    }, 5000);
    return () => clearTimeout(closeTimer);
  }, [isOpen, isInteracting, submitted]);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Admission Enquiry for ${programTitle}`}
    >
      <div
        onFocusCapture={() => setIsInteracting(true)}
        className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border-t-4 border-t-[#F7D117] border border-slate-200 relative space-y-4"
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close enquiry popup"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#083D6F]"
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckBadgeIcon className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#083D6F]">
              Enquiry Submitted
            </h3>
            <p className="text-sm text-slate-600">
              Thank you, <strong>{formData.fullName}</strong>. Our Admission Cell
              will call you at <strong>{formData.phone}</strong> regarding{" "}
              <strong>{programTitle}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-5 py-2 rounded-md bg-[#083D6F] text-white text-sm font-bold"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="pr-6">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#178BAA]">
                Admissions 2027–28 • DTE Code {COLLEGE_INFO.dteCode}
              </span>
              <h3 className="font-serif text-xl font-bold text-[#083D6F] mt-0.5 leading-snug">
                Quick Enquiry: {programTitle}
              </h3>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Student Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => {
                  setIsInteracting(true);
                  setFormData({ ...formData, fullName: e.target.value });
                }}
                placeholder="Enter your full name"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => {
                  setIsInteracting(true);
                  setFormData({ ...formData, phone: e.target.value });
                }}
                placeholder="e.g. 98XXXXXXXX"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setIsInteracting(true);
                  setFormData({ ...formData, email: e.target.value });
                }}
                placeholder="student@example.com"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm shadow-xs transition-colors"
            >
              Request Counseling Call
            </button>

            {!isInteracting && (
              <p className="text-[11px] text-slate-400 text-center">
                Auto-closing in 5 seconds unless you interact with the form.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
