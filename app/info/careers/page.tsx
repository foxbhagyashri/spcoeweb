import Link from "next/link";
import Header from "@/components/Header";
import CareerApplicationForm from "@/components/CareerApplicationForm";
import { InstitutionalFooter } from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import { CheckBadgeIcon, MailIcon, PhoneIcon } from "@/components/Icons";

const OPENINGS = [
  "Professor / Associate Professor / Assistant Professor (Computer, AI & ML, E&TC, Mechanical, MCA)",
  "Assistant Professor in Applied Sciences & Humanities (Mathematics, Physics, Chemistry, English)",
  "Laboratory Instructor / Technical Assistant (CSE, AI & ML, E&TC, Mechanical Workshop)",
  "Training & Placement Executive / Administrative Staff",
];

const CAREER_FAQS = [
  {
    question: "What are the eligibility norms for faculty positions at SPCOE?",
    answer:
      "Qualifications, experience, and pay scales for all teaching positions are strictly in accordance with AICTE, New Delhi, DTE Maharashtra, and Savitribai Phule Pune University (SPPU) norms.",
  },
  {
    question: "Can I also send my resume via email?",
    answer: `Yes. In addition to submitting the online career form, candidates may send their updated CV and academic credentials to ${COLLEGE_INFO.email}.`,
  },
  {
    question: "Does SPCOE support faculty research and FDPs?",
    answer:
      "Yes. SPCOE encourages faculty members to publish in peer-reviewed journals, file patents, attend Faculty Development Programs (FDPs), and guide funded projects.",
  },
];

export default function CareersPage() {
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
              <span>More</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">Careers</span>
            </nav>

            <div className="max-w-4xl space-y-2">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Join Our Academic Team • {COLLEGE_INFO.shortName}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Careers @ SPCOE
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Build your academic and research career with a NAAC &lsquo;A&rsquo;
                Grade accredited engineering institution in Pune District.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content: Openings + Career Form */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Current Openings & Contact */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-[#083D6F] text-white rounded-xl p-6 shadow-md border-t-4 border-[#F7D117] space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                    Recruitment Drive
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold mt-1">
                    Current Opportunities
                  </h2>
                </div>

                <ul className="space-y-3 text-sm text-slate-100">
                  {OPENINGS.map((role) => (
                    <li key={role} className="flex items-start gap-2.5">
                      <CheckBadgeIcon className="w-5 h-5 text-[#F7D117] shrink-0 mt-0.5" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-white/15 space-y-2 text-xs text-slate-200">
                  <p className="font-bold text-[#F7D117] uppercase tracking-wider">
                    HR &amp; Principal&apos;s Office
                  </p>
                  <a
                    href={`tel:${COLLEGE_INFO.rawPhone}`}
                    className="flex items-center gap-2 hover:text-[#F7D117]"
                  >
                    <PhoneIcon className="w-4 h-4 text-[#F7D117]" />
                    <span>{COLLEGE_INFO.phone}</span>
                  </a>
                  <a
                    href={`mailto:${COLLEGE_INFO.email}`}
                    className="flex items-center gap-2 hover:text-[#F7D117]"
                  >
                    <MailIcon className="w-4 h-4 text-[#F7D117]" />
                    <span>{COLLEGE_INFO.email}</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right: Career Application Form */}
            <div className="lg:col-span-7">
              <CareerApplicationForm />
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Recruitment FAQs
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {CAREER_FAQS.map((faq, idx) => (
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

        <InstitutionalFooter />
      </main>
    </div>
  );
}
