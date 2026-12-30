"use client";

import React from "react";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import { PhoneIcon } from "./Icons";

export default function FloatingWhatsAppCall() {
  const whatsappUrl = `https://wa.me/91${COLLEGE_INFO.rawPhone}?text=${encodeURIComponent(
    "Hello SPCOE Admission Cell, I would like to know more about admissions for 2027–28."
  )}`;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
      aria-label="Quick Contact Actions"
    >
      {/* Direct Call Button */}
      <a
        href={`tel:+91${COLLEGE_INFO.rawPhone}`}
        aria-label={`Call ${COLLEGE_INFO.phone}`}
        className="group flex items-center gap-2.5 rounded-full bg-[#083D6F] hover:bg-[#05294c] text-white px-4 py-3 shadow-lg border-2 border-[#F7D117] transition-all hover:scale-105"
      >
        <PhoneIcon className="w-5 h-5 text-[#F7D117] shrink-0" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          Call Now
        </span>
      </a>

      {/* WhatsApp Chat / Call Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 py-3 shadow-xl border-2 border-white transition-all hover:scale-105"
      >
        <svg
          className="w-6 h-6 fill-current shrink-0"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.32-1.66a11.86 11.86 0 005.74 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zm-8.46 18.3h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.85 9.85 0 01-1.51-5.24c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 012.89 6.98c0 5.44-4.43 9.87-9.85 9.87zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
        </svg>
        <span className="hidden sm:inline text-xs font-extrabold tracking-wide">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
