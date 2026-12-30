import Header from "@/components/Header";
import ProgramsShowcase from "@/components/ProgramsShowcase";
import { InstitutionalFooter } from "@/components/AdmissionEnquiryAndFooter";

const PG_FEES = [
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
    remarks: "Applicable for eligible CAP-admitted candidates via MahaDBT",
  },
  {
    category: "SC / ST / VJNT / SBC",
    tuitionStatus: "100% Tuition Waiver",
    applicableFee: "0% Tuition Fee (Nominal Exam/Univ Fee)",
    remarks: "Subject to valid Caste, Validity & Income documents on MahaDBT",
  },
  {
    category: "GATE Qualified (M.E.)",
    tuitionStatus: "Merit / Stipend Norms",
    applicableFee: "As per AICTE / DTE Guidelines",
    remarks: "Priority in M.E. CAP allotment under DTE Code 06322",
  },
];

const PG_FAQS = [
  {
    question: "Which Postgraduate programs are offered at SPCOE?",
    answer:
      "SPCOE offers 2-year (4-semester) Postgraduate programs: M.E. in Computer Engineering (24 seats), M.E. in VLSI & Embedded Systems (24 seats), and Master of Computer Applications — MCA (60 seats).",
  },
  {
    question: "What are the eligibility criteria for M.E. and MCA?",
    answer:
      "For M.E., candidates require a B.E./B.Tech degree in the relevant branch with a valid GATE score (or non-GATE sponsored/CAP criteria). For MCA, candidates require a recognized Bachelor's degree with Mathematics and a valid MAH-MCA-CET score.",
  },
  {
    question: "Do M.E. and MCA programs include research and internships?",
    answer:
      "Yes. M.E. programs emphasize research publications and dissertation work, while MCA includes a dedicated 6-month industry internship and placement grooming track.",
  },
  {
    question: "What is the DTE CAP Code for PG admissions at SPCOE?",
    answer:
      "Use DTE CAP Code 06322 when selecting Sharadchandra Pawar College of Engineering in M.E. or MCA CAP rounds.",
  },
];

export default function PostgraduateProgramsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />
      <main className="flex-1">
        <ProgramsShowcase
          level="PG"
          title="Postgraduate Programs (M.E. & MCA)"
          subtitle="Two-year (4-semester) specialized Master of Engineering and Master of Computer Applications programs affiliated to SPPU, Pune."
          badgeText="Postgraduate Degrees • 2 Years • 4 Semesters"
          eligibilitySummary="Valid GATE score for M.E. programs or MAH-MCA-CET score for MCA through DTE Maharashtra CAP (Code: 06322)."
          feeRows={PG_FEES}
          faqs={PG_FAQS}
        />
        <InstitutionalFooter />
      </main>
    </div>
  );
}
