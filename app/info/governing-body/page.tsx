import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

interface GoverningMember {
  srNo: number;
  name: string;
  designation: string;
  roleType: "executive" | "member" | "exofficio";
}

const GOVERNING_MEMBERS: GoverningMember[] = [
  {
    srNo: 1,
    name: "Hon. Shri. Vishal Tambe",
    designation: "President",
    roleType: "executive",
  },
  {
    srNo: 2,
    name: "Hon. Shri. Vaibhav Tambe",
    designation: "Secretary",
    roleType: "executive",
  },
  {
    srNo: 3,
    name: "Hon. Shri. Mayur Dhamale",
    designation: "Treasurer",
    roleType: "executive",
  },
  {
    srNo: 4,
    name: "Hon. Shri. Shrihari Tambe",
    designation: "Member",
    roleType: "member",
  },
  {
    srNo: 5,
    name: "Shri. Krishnarao S. Patil",
    designation: "Member",
    roleType: "member",
  },
  {
    srNo: 6,
    name: "Shri. Shital Kumar Salunke",
    designation: "Member",
    roleType: "member",
  },
  {
    srNo: 7,
    name: "Shri. Subhash Hande",
    designation: "Member",
    roleType: "member",
  },
  {
    srNo: 8,
    name: "AICTE, Nominee",
    designation: "Ex-officio",
    roleType: "exofficio",
  },
  {
    srNo: 9,
    name: "Director of Technical Education",
    designation: "Ex-officio",
    roleType: "exofficio",
  },
  {
    srNo: 10,
    name: "University Nominee",
    designation: "Ex-officio",
    roleType: "exofficio",
  },
  {
    srNo: 11,
    name: "Dr. Govind U. Kharat",
    designation: "Member-Secretary",
    roleType: "executive",
  },
];

const GOVERNING_FAQS = [
  {
    question: "How is the SPCOE Governing Body constituted?",
    answer:
      "The Governing Body is constituted as per AICTE, DTE Maharashtra, and Savitribai Phule Pune University (SPPU) norms, comprising trust leadership, eminent members, ex-officio regulatory nominees, and the Principal as Member-Secretary.",
  },
  {
    question: "Who serves as the President and Member-Secretary?",
    answer:
      "Hon. Shri. Vishal Tambe serves as the President, Hon. Shri. Vaibhav Tambe as the Secretary, and Principal Dr. Govind U. Kharat serves as the Member-Secretary.",
  },
  {
    question: "What are the key responsibilities of the Governing Body?",
    answer:
      "It oversees strategic institutional planning, academic quality assurance (NAAC/IQAC), faculty & infrastructure development, and regulatory compliance.",
  },
];

export default function GoverningBodyPage() {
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
              <span>Governance</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                Governing Body
              </span>
            </nav>

            <div className="space-y-2 max-w-4xl">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Institutional Governance • AICTE, DTE &amp; SPPU Norms
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Governing Body
              </h1>
              <p className="text-slate-200 text-sm sm:text-base max-w-2xl">
                Members of the Governing Body guiding Sharadchandra Pawar
                College of Engineering (SPCOE), Otur, toward academic excellence
                and institutional integrity.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Governing Body Table */}
            <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Official Composition
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-0.5">
                    Governing Body Members
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F7D117]/25 text-[#083D6F] text-xs font-bold">
                  11 Members
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-5 font-bold w-20">Sr. No.</th>
                      <th className="py-3.5 px-5 font-bold">
                        Name of the Member
                      </th>
                      <th className="py-3.5 px-5 font-bold">Designation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
                    {GOVERNING_MEMBERS.map((member) => (
                      <tr
                        key={member.srNo}
                        className="hover:bg-[#f6f7fa] transition-colors"
                      >
                        <td className="py-3.5 px-5 font-semibold text-slate-500">
                          {String(member.srNo).padStart(2, "0")}
                        </td>
                        <td className="py-3.5 px-5 font-semibold text-[#083D6F]">
                          {member.name}
                        </td>
                        <td className="py-3.5 px-5">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                              member.roleType === "executive"
                                ? "bg-[#F7D117] text-[#083D6F]"
                                : member.roleType === "exofficio"
                                ? "bg-[#178BAA]/15 text-[#083D6F] border border-[#178BAA]/30"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {member.designation}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#083D6F] text-white rounded-xl p-6 shadow-md border-t-4 border-[#F7D117] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-[#F7D117] text-[#083D6F] flex items-center justify-center shrink-0">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                      Key Functions
                    </p>
                    <h3 className="font-serif text-lg font-bold">
                      Governance Mandate
                    </h3>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-100">
                  {[
                    "Strategic academic & infrastructure planning",
                    "NAAC & IQAC quality benchmark oversight",
                    "Faculty development & research promotion",
                    "Compliance with AICTE, DTE & SPPU norms",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckBadgeIcon className="w-4 h-4 text-[#F7D117] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                  Governance Links
                </p>
                <Link
                  href="/info/founder"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Founder →
                </Link>
                <Link
                  href="/info/president-desk"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  President Desk →
                </Link>
                <Link
                  href="/info/secretary-desk"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Secretary Desk →
                </Link>
                <Link
                  href="/info/statutory-committees"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Statutory Committees →
                </Link>

                <Link
                  href="/info/mandatory-disclosure"
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
                >
                  <span>Mandatory Disclosure</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Institutional Governance
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {GOVERNING_FAQS.map((faq, idx) => (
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
