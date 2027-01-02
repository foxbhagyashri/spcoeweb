import Header from "@/components/Header";
import ProgramsShowcase from "@/components/ProgramsShowcase";
import { InstitutionalFooter } from "@/components/AdmissionEnquiryAndFooter";

const UG_FEES = [
  {
    category: "Full FRA Approved Fee (B.E. 2026–27)",
    tuitionStatus: "Tuition ₹67,901 + Dev ₹9,099",
    applicableFee: "₹77,000 Total Fee",
    remarks: "As approved by Fee Regulating Authority (FRA), Maharashtra",
  },
  {
    category: "OPEN / OBC / EBC / EWS / SEBC (Boys)",
    tuitionStatus: "Tuition ₹33,950 + Dev ₹9,099",
    applicableFee: "₹43,049 Total Fee",
    remarks: "Via MahaDBT Scholarship Portal for eligible CAP candidates",
  },
  {
    category: "OPEN / OBC / EBC / EWS / SEBC (Girls)",
    tuitionStatus: "Tuition ₹0 + Dev ₹9,099",
    applicableFee: "₹9,099 Total Fee",
    remarks: "100% Tuition Fee waiver for eligible girl students",
  },
  {
    category: "SC / ST (Boys & Girls)",
    tuitionStatus: "Tuition ₹0 + Dev ₹0",
    applicableFee: "₹0 Total Fee",
    remarks: "Subject to Maharashtra Govt. MahaDBT verification & CAP allotment",
  },
  {
    category: "DT / VJ / NT / SBC & TFWS (Boys & Girls)",
    tuitionStatus: "Tuition ₹0 + Dev ₹9,099",
    applicableFee: "₹9,099 Total Fee",
    remarks: "100% Tuition Fee waiver as per DTE / MahaDBT norms",
  },
];

const UG_FAQS = [
  {
    question: "Which B.E. undergraduate programs are offered at SPCOE?",
    answer:
      "SPCOE offers 4-year (8-semester) B.E. degrees in Computer Engineering (60 seats), Artificial Intelligence & Machine Learning (60 seats), Electronics & Telecommunication Engineering (60 seats), and Mechanical Engineering (60 seats).",
  },
  {
    question: "What entrance exams are accepted for First Year B.E. admission?",
    answer:
      "Valid scores in MHT-CET or JEE Main are accepted through the Maharashtra State CET Cell Centralized Admission Process (CAP) using DTE Code 06322.",
  },
  {
    question: "Is Direct Second Year (DSE) lateral entry available?",
    answer:
      "Yes. Eligible Diploma in Engineering graduates can apply for Direct Second Year B.E. admission through State CET Cell DSE CAP rounds.",
  },
  {
    question: "Are scholarships available for B.E. students?",
    answer:
      "Yes. Eligible CAP-admitted students can avail EBC / Rajarshi Shahu Maharaj, OBC, SC/ST, VJNT, SBC, Minority, and AICTE Pragati/Saksham scholarships via MahaDBT.",
  },
];

export default function UndergraduateProgramsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />
      <main className="flex-1">
        <ProgramsShowcase
          level="UG"
          title="Undergraduate Programs (B.E.)"
          subtitle="Four-year (8-semester) Bachelor of Engineering degree programs affiliated to Savitribai Phule Pune University (SPPU) and approved by AICTE."
          badgeText="Bachelor of Engineering • 4 Years • 8 Semesters"
          eligibilitySummary="10+2 (PCM) with valid MHT-CET or JEE Main score via CAP (DTE Code: 06322), or Diploma for Direct Second Year."
          feeRows={UG_FEES}
          faqs={UG_FAQS}
        />
        <InstitutionalFooter />
      </main>
    </div>
  );
}
