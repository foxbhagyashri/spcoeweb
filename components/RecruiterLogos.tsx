import React from "react";

interface RecruiterLogoProps {
  name: string;
}

export function RecruiterLogo({ name }: RecruiterLogoProps) {
  switch (name) {
    case "Capgemini":
      return (
        <div className="flex items-center justify-center gap-2" aria-label="Capgemini">
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 4C9.5 4 4 9.5 4 16s5.5 12 12 12c4.8 0 9-2.8 10.9-7-2.2 1.8-5.1 2.6-8 2.2-5.1-.7-8.7-5.4-8-10.5.5-3.6 2.9-6.4 6.1-7.6-.3-.1-.7-.1-1-.1z"
              fill="#0070AD"
            />
            <circle cx="22.5" cy="11.5" r="3.5" fill="#12ABDB" />
          </svg>
          <span className="font-sans font-bold text-[15px] tracking-tight text-[#0070AD]">
            Capgemini
          </span>
        </div>
      );

    case "Wipro":
      return (
        <div className="flex items-center justify-center gap-2" aria-label="Wipro">
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="12" stroke="#341B6F" strokeWidth="2.5" strokeDasharray="4 2" />
            <circle cx="16" cy="6" r="2.2" fill="#E11D48" />
            <circle cx="25" cy="12" r="2.2" fill="#F59E0B" />
            <circle cx="22" cy="23" r="2.2" fill="#10B981" />
            <circle cx="10" cy="23" r="2.2" fill="#0EA5E9" />
            <circle cx="7" cy="12" r="2.2" fill="#8B5CF6" />
          </svg>
          <span className="font-sans font-extrabold text-[15px] tracking-tight text-[#341B6F]">
            wipro
          </span>
        </div>
      );

    case "HP":
      return (
        <div className="flex items-center justify-center gap-2" aria-label="HP">
          <svg className="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="13" fill="#0096D6" />
            <text
              x="16"
              y="21"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="800"
              fontStyle="italic"
              fontFamily="sans-serif"
            >
              hp
            </text>
          </svg>
          <span className="font-sans font-bold text-sm text-[#0096D6]">
            HP Inc.
          </span>
        </div>
      );

    case "TCS":
      return (
        <div className="flex items-center justify-center gap-2" aria-label="TCS">
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none">
            <rect x="3" y="6" width="26" height="20" rx="4" fill="#1E3A8A" />
            <path d="M9 12h14M16 12v9" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="23" cy="11" r="2" fill="#EC4899" />
          </svg>
          <span className="font-sans font-extrabold text-[15px] tracking-wide text-[#1E3A8A]">
            TCS
          </span>
        </div>
      );

    case "Infosys":
      return (
        <div className="flex items-center justify-center gap-2" aria-label="Infosys">
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none">
            <polygon points="16,4 28,26 4,26" fill="#007CC3" opacity="0.18" />
            <path d="M16 6v20M10 12l6-6 6 6" stroke="#007CC3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-serif font-bold text-[16px] tracking-tight text-[#007CC3]">
            Infosys
          </span>
        </div>
      );

    case "Tech Mahindra":
      return (
        <div className="flex items-center justify-center gap-1.5" aria-label="Tech Mahindra">
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 32 32" fill="none">
            <path d="M6 22V10l10 8 10-8v12" stroke="#E31837" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-sans font-bold text-[13.5px] tracking-tight text-[#231F20]">
            Tech <span className="text-[#E31837]">Mahindra</span>
          </span>
        </div>
      );

    case "Cognizant":
      return (
        <div className="flex items-center justify-center gap-2" aria-label="Cognizant">
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none">
            <path d="M16 4L27 16 16 28 5 16 16 4z" fill="#0033A0" />
            <path d="M16 9l7 7-7 7-7-7 7-7z" fill="#26EFE9" />
          </svg>
          <span className="font-sans font-bold text-[14.5px] tracking-tight text-[#0033A0]">
            Cognizant
          </span>
        </div>
      );

    case "Accenture":
      return (
        <div className="flex items-center justify-center gap-1.5" aria-label="Accenture">
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 32 32" fill="none">
            <path d="M9 7l14 9-14 9" stroke="#A100FF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-sans font-bold text-[15px] tracking-tight text-[#111827]">
            accenture
          </span>
        </div>
      );

    case "KPIT Technologies":
      return (
        <div className="flex items-center justify-center gap-1.5" aria-label="KPIT Technologies">
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none">
            <rect x="4" y="6" width="24" height="20" rx="4" fill="#1F2937" />
            <circle cx="11" cy="16" r="3" fill="#84CC16" />
            <path d="M17 11l6 5-6 5" stroke="#84CC16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-sans font-extrabold text-[14px] tracking-wide text-[#1F2937]">
            KPIT
          </span>
        </div>
      );

    case "Persistent Systems":
      return (
        <div className="flex items-center justify-center gap-1.5" aria-label="Persistent Systems">
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="11" fill="#F97316" />
            <path d="M12 21V11h5a3.5 3.5 0 010 7h-5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-sans font-bold text-[14px] tracking-tight text-[#EA580C]">
            Persistent
          </span>
        </div>
      );

    default:
      return (
        <span className="font-bold text-sm text-[#083D6F]">{name}</span>
      );
  }
}
