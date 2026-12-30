import Header from "@/components/Header";
import ProgramsShowcase from "@/components/ProgramsShowcase";
import { InstitutionalFooter } from "@/components/AdmissionEnquiryAndFooter";

const UG_FEES = [
  {
    category: "Open / General Category",
    tuitionStatus: "Standard FRA Fee",
    applicableFee: "100% Tuition + Development Fee",
    remarks: "As approved by Fee Regulating Authority (FRA), Maharashtra",
  },
  {
    category: "OBC / EBC / EWS / SEBC",
    tuitionStatus: "50% Tuition Waiver",
    applicableFee: "50% Tuition + 100% Development Fee",
    remarks: "Via MahaDBT Scholarship Portal for eligible CAP candidates",
  },
  {
    category: "SC / ST / VJNT / SBC / TFWS",
    tuitionStatus: "100% Tuition Waiver",
    applicableFee: "0% Tuition Fee (Nominal Exam/Univ Fee)",
    remarks: "Subject to Maharashtra Govt. MahaDBT verification & CAP allotment",
  },
  {
    category: "Direct Second Year (DSE)",
    tuitionStatus: "Category-Wise Applicable",
    applicableFee: "3 Years (6 Semesters) Track",
    remarks: "For Diploma in Engineering graduates via DTE CAP rounds",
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
