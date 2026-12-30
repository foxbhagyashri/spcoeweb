import React from "react";
import Image from "next/image";

interface AccreditationLogoProps {
  title: string;
}

const IMAGE_LOGOS: Record<
  string,
  { src: string; alt: string; wide?: boolean }
> = {
  NAAC: {
    src: "/images/accreditations/naac.png",
    alt: "National Assessment and Accreditation Council (NAAC) Official Logo",
  },
  AICTE: {
    src: "/images/accreditations/aicte.png",
    alt: "All India Council for Technical Education (AICTE) Official Logo",
  },
  SPPU: {
    src: "/images/accreditations/sppu.png",
    alt: "Savitribai Phule Pune University (SPPU) Official Logo",
  },
  "DTE Maharashtra": {
    src: "/images/accreditations/dte.jpg",
    alt: "Directorate of Technical Education (DTE) Maharashtra Official Logo",
  },
  IQAC: {
    src: "/images/accreditations/iqac.jpg",
    alt: "Internal Quality Assurance Cell (IQAC) Logo",
    wide: true,
  },
  "IQAC & NBA": {
    src: "/images/accreditations/iqac.jpg",
    alt: "Internal Quality Assurance Cell (IQAC) Logo",
    wide: true,
  },
};

export function AccreditationLogo({ title }: AccreditationLogoProps) {
  const logo = IMAGE_LOGOS[title];

  if (!logo) {
    return null;
  }

  return (
    <div
      className={`${
        logo.wide ? "w-32 h-16" : "w-16 h-16"
      } relative flex items-center justify-center shrink-0`}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.wide ? 128 : 64}
        height={64}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
