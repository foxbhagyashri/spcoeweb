import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const SCHOLARSHIP_SCHEMES = [
  {
    title: "Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti (EBC)",
    authority: "Government of Maharashtra • MahaDBT",
    benefit: "50% Tuition & Exam Fee Concession",
    eligibility:
      "Open / Economically Backward Class (EBC) students admitted through CAP rounds with annual family income within prescribed state limits.",
  },
  {
    title: "Post-Matric Scholarship for SC / ST / VJNT / SBC / OBC",
    authority: "Social Justice & Tribal Development Dept. • MahaDBT",
    benefit: "50% to 100% Tuition & Exam Fee Waiver",
    eligibility:
      "Maharashtra domicile students from SC, ST, VJNT, SBC, and OBC categories admitted via CAP rounds with valid caste & income certificates.",
  },
  {
    title: "Dr. Panjabrao Deshmukh Vasatigruh Nirvah Bhatta Yojna",
    authority: "Directorate of Technical Education (DTE) • MahaDBT",
    benefit: "Hostel & Maintenance Allowance",
    eligibility:
      "Registered labor / marginal landholder wards and EBC students residing in hostels or rented accommodation.",
  },
  {
    title: "Minority & AICTE Pragati / Saksham Scholarships",
    authority: "State Minority Dept. & AICTE, New Delhi",
    benefit: "Annual Financial Assistance",
    eligibility:
      "Eligible minority community students, meritorious girl students (Pragati), and differently-abled students (Saksham) pursuing technical degrees.",
  },
  {
    title: "SGMSPM / SPCOE Institutional Financial Assistance",
    authority: "Shri Gajanan Maharaj Shikshan Prasarak Mandal",
    benefit: "Merit & Need-Based Support",
    eligibility:
      "Extended by SGMSPM to meritorious and economically disadvantaged students so financial constraints never hinder academic aspirations.",
  },
];

const REQUIRED_DOCUMENTS = [
  "CAP Allotment Letter & MHT-CET / GATE / MCA-CET Score Card",
  "Aadhaar Card & Aadhaar-Seeded Bank Account Passbook",
  "Income Certificate (valid for current financial year from Tahsildar)",
  "Maharashtra Domicile Certificate & Nationality Certificate",
  "Caste Certificate, Caste Validity & Non-Creamy Layer (if applicable)",
  "Previous Academic Marksheets (10th, 12th / Diploma / Graduation)",
  "Ration Card / Leaving Certificate / Hostel Bonafide (if applicable)",
];

const SCHOLARSHIP_FAQS = [
  {
    question: "How do SPCOE students apply for Government scholarships?",
    answer:
      "Eligible students admitted through DTE CAP rounds (Code 06322) apply online via the official MahaDBT portal (mahadbt.maharashtra.gov.in). SPCOE's dedicated Scholarship Cell guides every student through form submission and verification.",
  },
  {
    question: "Are scholarships available for both UG (B.E.) and PG (M.E. / MCA) students?",
    answer:
      "Yes. Eligible students across B.E., M.E., and MCA programs admitted through the Centralized Admission Process (CAP) can avail applicable state and central government scholarship schemes.",
  },
  {
    question: "Does the college assist economically disadvantaged students directly?",
    answer:
      "Yes. Guided by SGMSPM's philosophy, the society extends scholarships and financial assistance to meritorious and economically disadvantaged students.",
  },
];

export default function ScholarshipsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Page Banner */}
        <section className="bg-[#083D6F] text-white py-14 border-b-4 border-[#F7D117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
            <nav className="text-xs text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-[#F7D117]">
                Home
              </Link>
              <span>/</span>
              <span>Admissions</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">Scholarships</span>
            </nav>

            <div className="space-y-2 max-w-4xl">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Admissions &amp; Financial Aid • DTE Code {COLLEGE_INFO.dteCode}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Scholarships &amp; Financial Assistance
              </h1>
              <p className="text-slate-200 text-sm sm:text-base max-w-2xl">
                Ensuring financial constraints never hinder your engineering
                dreams — full MahaDBT Government scholarship facilitation and
                SGMSPM merit support.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/docs/SCHOLARSHIP-DETAILS.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm shadow-sm transition-colors"
                >
                  <span>View Scholarship Details (PDF)</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
                <a
                  href="/docs/SCHOLARSHIP-DETAILS.pdf"
                  download="SPCOE-SCHOLARSHIP-DETAILS.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border-2 border-white text-white hover:bg-white/10 font-semibold text-sm transition-colors"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Scholarship Schemes */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  Available Schemes
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  Government &amp; Institutional Scholarships
                </h2>
              </div>

              <div className="space-y-4">
                {SCHOLARSHIP_SCHEMES.map((scheme) => (
                  <article
                    key={scheme.title}
                    className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#083D6F] p-6 shadow-xs space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                        {scheme.authority}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#F7D117] text-[#083D6F] text-xs font-extrabold">
                        {scheme.benefit}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#083D6F]">
                      {scheme.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {scheme.eligibility}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Right Sidebar: Documents & Admissions Links */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#083D6F] text-white rounded-xl p-6 shadow-md border-t-4 border-[#F7D117] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-[#F7D117] text-[#083D6F] flex items-center justify-center shrink-0">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                      Checklist
                    </p>
                    <h3 className="font-serif text-lg font-bold">
                      Documents Required
                    </h3>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-100">
                  {REQUIRED_DOCUMENTS.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <CheckBadgeIcon className="w-4 h-4 text-[#F7D117] shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                  Admissions Links
                </p>
                <Link
                  href="/info/admissions"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Admissions 2027–28 →
                </Link>
                <Link
                  href="/info/fee-structure"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Fee Structure (FRA) →
                </Link>
                <Link
                  href="/info/institute-level-acap"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Institute Level / ACAP →
                </Link>

                <Link
                  href="/#enquiry"
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
                >
                  <span>Enquire for Scholarship Help</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* Official Scholarship Details PDF Viewer */}
        <section className="py-12 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  Official Document
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-0.5">
                  SPCOE Scholarship Details (PDF)
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/docs/SCHOLARSHIP-DETAILS.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md bg-[#083D6F] hover:bg-[#05294c] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  Open in New Tab
                </a>
                <a
                  href="/docs/SCHOLARSHIP-DETAILS.pdf"
                  download="SPCOE-SCHOLARSHIP-DETAILS.pdf"
                  className="px-4 py-2 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] text-xs sm:text-sm font-bold transition-colors"
                >
                  Download PDF
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm bg-slate-100">
              <iframe
                src="/docs/SCHOLARSHIP-DETAILS.pdf"
                title="SPCOE Scholarship Details PDF"
                className="w-full h-[640px]"
              />
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Scholarship Desk
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {SCHOLARSHIP_FAQS.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group bg-white rounded-lg border border-slate-200 overflow-hidden"
                >
                  <summary className="cursor-pointer px-5 py-4 font-bold text-[#083D6F] text-sm sm:text-base flex items-center justify-between gap-4 list-none">
                    <span>{faq.question}</span>
                    <span className="text-[#083D6F] bg-[#F7D117] w-6 h-6 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
