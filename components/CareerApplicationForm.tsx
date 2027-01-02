"use client";

import React, { useState } from "react";
import { CheckBadgeIcon } from "./Icons";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  normalizeIndianPhone,
  submitWebsiteEnquiry,
  validateIndianPhone,
} from "@/lib/enquiry";

const POSITIONS = [
  "Assistant Professor",
  "Associate Professor",
  "Professor",
  "Lab Instructor / Technical Assistant",
  "Training & Placement Officer",
  "Administrative / Office Staff",
];

const DEPARTMENTS = [
  "Computer Engineering",
  "Artificial Intelligence & Machine Learning (AI & ML)",
  "Electronics & Telecommunication (E&TC)",
  "Mechanical Engineering",
  "Master of Computer Applications (MCA)",
  "Applied Sciences & Humanities (First Year)",
  "Administration / Central Office",
];

const QUALIFICATIONS = [
  "Ph.D.",
  "M.E. / M.Tech.",
  "MCA / M.Sc.",
  "B.E. / B.Tech.",
  "Diploma / Graduate",
];

export default function CareerApplicationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: POSITIONS[0],
    department: DEPARTMENTS[0],
    qualification: QUALIFICATIONS[0],
    experience: "",
    resumeName: "",
    coverNote: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setErrorMsg("Please enter your full name and email address.");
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
      program: `Career: ${formData.position} — ${formData.department}`,
      message: formData.coverNote,
    });
    setIsSubmitting(false);

    if (!result.success) {
      setErrorMsg(result.message);
      return;
    }

    setSubmitted(true);
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
      {submitted ? (
        <div className="py-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckBadgeIcon className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#083D6F]">
            Application Submitted
          </h3>
          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto">
            Thank you, <strong>{formData.fullName}</strong>. Your application for{" "}
            <strong>{formData.position}</strong> in{" "}
            <strong>{formData.department}</strong> has been recorded. Our HR
            &amp; Principal&apos;s Office will contact you at{" "}
            <strong>{formData.email}</strong>. You may also email your full CV
            directly to <strong>{COLLEGE_INFO.email}</strong>.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormData({
                fullName: "",
                email: "",
                phone: "",
                position: POSITIONS[0],
                department: DEPARTMENTS[0],
                qualification: QUALIFICATIONS[0],
                experience: "",
                resumeName: "",
                coverNote: "",
              });
            }}
            className="px-5 py-2.5 rounded-md bg-[#083D6F] text-white text-sm font-semibold hover:bg-[#05294c]"
          >
            Submit Another Application
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border-b border-slate-200 pb-3 mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
              Online Recruitment Form
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#083D6F] mt-0.5">
              Apply for Faculty &amp; Staff Positions
            </h3>
          </div>

          {errorMsg && (
            <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder="Dr. / Prof. / Mr. / Ms. Full Name"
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
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="applicant@example.com"
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Position Applied For *
              </label>
              <select
                value={formData.position}
                onChange={(e) =>
                  setFormData({ ...formData, position: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
              >
                {POSITIONS.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Department *
              </label>
              <select
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Highest Qualification *
              </label>
              <select
                value={formData.qualification}
                onChange={(e) =>
                  setFormData({ ...formData, qualification: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
              >
                {QUALIFICATIONS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Experience (Years)
              </label>
              <input
                type="text"
                value={formData.experience}
                onChange={(e) =>
                  setFormData({ ...formData, experience: e.target.value })
                }
                placeholder="e.g. 5 Years"
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Upload Resume / CV (PDF, DOC, DOCX)
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                setFormData({
                  ...formData,
                  resumeName: file ? file.name : "",
                });
              }}
              className="w-full rounded-md border border-slate-300 px-3.5 py-2 text-sm bg-slate-50 file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-[#083D6F] file:text-white hover:file:bg-[#05294c]"
            />
            {formData.resumeName && (
              <p className="text-xs text-[#178BAA] font-semibold mt-1">
                Selected file: {formData.resumeName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Research Publications / Cover Note (Optional)
            </label>
            <textarea
              rows={3}
              value={formData.coverNote}
              onChange={(e) =>
                setFormData({ ...formData, coverNote: e.target.value })
              }
              placeholder="Briefly mention your specialization, teaching experience, or publications..."
              className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-7 py-3 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] disabled:opacity-60 text-[#083D6F] font-bold text-sm shadow-sm transition-colors"
          >
            {isSubmitting ? "Submitting..." : "Submit Career Application"}
          </button>
        </form>
      )}
    </div>
  );
}
