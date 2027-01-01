import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const GRIEVANCE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfsHRThYHAXXR2yNGZ9RL7LhC3v7yJimsKBMKxXRtE8R3-v2Q/viewform";

export const metadata: Metadata = {
  title:
    "Online Grievance Redressal System | Sharadchandra Pawar College of Engineering (SPCOE)",
  description:
    "Submit academic, administrative, or campus grievances online through the official SPCOE Grievance Redressal System portal and Google Form.",
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Submit Grievance Online",
    desc: "Fill out the official SPCOE Online Grievance Redressal Google Form with accurate details regarding your concern.",
  },
  {
    step: "02",
    title: "Committee Review & Acknowledgment",
    desc: "The Grievance Redressal Cell reviews the submission confidentially and assigns it to the concerned department or committee.",
  },
  {
    step: "03",
    title: "Fair Resolution & Action",
    desc: "Appropriate corrective measures are taken promptly in accordance with AICTE, SPPU, and institutional guidelines.",
  },
  {
    step: "04",
    title: "Feedback & Closure",
    desc: "The complainant is informed of the resolution and outcome to ensure transparency and student satisfaction.",
  },
];

const FAQS = [
  {
    q: "Who can submit a grievance on the Online Grievance Redressal System?",
    a: "All enrolled students, parents, faculty members, and staff of Sharadchandra Pawar College of Engineering (SPCOE), Otur can submit genuine academic, administrative, examination, or campus-related grievances.",
  },
  {
    q: "How do I submit my grievance online?",
    a: "Click the 'Submit Grievance Form' button on this page to open the official SPCOE Online Grievance Redressal Google Form, fill in the required details, and submit your response.",
  },
  {
    q: "Is my identity and grievance kept confidential?",
    a: "Yes. All grievances submitted through the portal are handled with strict confidentiality by the Grievance Redressal Committee to ensure a safe, fair, and unbiased review process.",
  },
  {
    q: "What types of issues can be reported?",
    a: "You may report concerns related to academics, examination & evaluation, hostel or transport facilities, library services, scholarship or fee matters, and general campus infrastructure.",
  },
];

export default function OnlineGrievanceRedressalPage() {
  return (
    <div className="min-h-screen bg-white text-[#1A202C] flex flex-col">
      <Header />

      {/* Hero Banner */}
      <section className="relative bg-[#083D6F] text-white py-14 sm:py-20 overflow-hidden border-b-4 border-[#F7D117]">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #F7D117 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F7D117] mb-3">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/80">Campus Life &amp; Governance</span>
            <span>/</span>
            <span>Online Grievance Redressal</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-[#F7D117]/15 border border-[#F7D117]/40 text-[#F7D117] text-xs font-bold px-3 py-1 rounded-full mb-4">
            <CheckBadgeIcon className="w-4 h-4" />
            AICTE &amp; SPPU Compliant Grievance Redressal Cell
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl">
            Online Grievance Redressal System
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            SPCOE is committed to maintaining a transparent, supportive, and
            fair campus environment. Students, parents, and staff can lodge
            grievances online for prompt and confidential resolution.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={GRIEVANCE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#F7D117] text-[#083D6F] font-extrabold text-sm sm:text-base shadow-lg hover:bg-yellow-300 transition-colors"
            >
              Submit Grievance Form
              <ArrowRightIcon className="w-5 h-5" />
            </a>
            <Link
              href="/info/anti-ragging"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-colors"
            >
              Anti-Ragging &amp; Statutory Cells
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Primary Google Form Card */}
            <div className="bg-white rounded-2xl border-2 border-[#083D6F]/15 shadow-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#083D6F] text-[#F7D117] flex items-center justify-center shrink-0">
                  <GraduationCapIcon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#083D6F]">
                    Official Online Portal
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#083D6F] mt-1">
                    Lodge Your Grievance Online
                  </h2>
                  <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                    Use the official SPCOE Online Grievance Redressal Google
                    Form below to submit your concern directly to the Grievance
                    Redressal Committee. All submissions are reviewed promptly
                    and confidentially.
                  </p>

                  <div className="mt-5 p-4 rounded-xl bg-[#eaeef8] border border-[#083D6F]/15">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#083D6F]">
                      Official Google Form Link
                    </p>
                    <a
                      href={GRIEVANCE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-xs sm:text-sm font-medium text-[#083D6F] underline break-all hover:text-blue-700"
                    >
                      {GRIEVANCE_FORM_URL}
                    </a>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={GRIEVANCE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#083D6F] text-white font-bold text-sm hover:bg-[#062d52] transition-colors shadow-sm"
                    >
                      Open Grievance Google Form
                      <ArrowRightIcon className="w-4 h-4 text-[#F7D117]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Process Steps */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#083D6F]">
                Grievance Redressal Process
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Every grievance submitted is addressed through a structured,
                time-bound institutional mechanism.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#083D6F]/30 transition-colors"
                  >
                    <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-md bg-[#083D6F] text-[#F7D117]">
                      Step {item.step}
                    </span>
                    <h3 className="mt-3 font-bold text-[#083D6F] text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Objectives & Scope */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#083D6F]">
                Objectives of the Grievance Redressal Cell
              </h2>
              <ul className="mt-4 space-y-3 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                  <span>
                    Uphold the dignity of the college by ensuring strife-free
                    atmosphere through healthy student-teacher and
                    student-management relationships.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                  <span>
                    Provide a fair, impartial, and accessible online mechanism
                    for students, parents, and staff to voice concerns without
                    fear of victimization.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                  <span>
                    Ensure timely resolution of academic, examination,
                    infrastructure, and administrative grievances in line with
                    AICTE and Savitribai Phule Pune University (SPPU) norms.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            <div className="bg-[#083D6F] text-white rounded-2xl p-6 shadow-md border-t-4 border-[#F7D117]">
              <h3 className="text-lg font-extrabold text-[#F7D117]">
                Need Immediate Assistance?
              </h3>
              <p className="mt-2 text-sm text-blue-100 leading-relaxed">
                For urgent concerns or direct communication with the Grievance
                Redressal Cell / Principal&apos;s Office:
              </p>
              <div className="mt-4 space-y-2.5 text-sm">
                <div>
                  <span className="text-blue-200 block text-xs uppercase font-bold">
                    Helpline Phone
                  </span>
                  <a
                    href={`tel:${COLLEGE_INFO.rawPhone}`}
                    className="font-bold text-white hover:text-[#F7D117]"
                  >
                    {COLLEGE_INFO.phone}
                  </a>
                </div>
                <div>
                  <span className="text-blue-200 block text-xs uppercase font-bold">
                    Official Email
                  </span>
                  <a
                    href={`mailto:${COLLEGE_INFO.email}`}
                    className="font-bold text-white hover:text-[#F7D117] break-all"
                  >
                    {COLLEGE_INFO.email}
                  </a>
                </div>
                <div>
                  <span className="text-blue-200 block text-xs uppercase font-bold">
                    DTE Code / Accreditation
                  </span>
                  <span className="font-semibold text-white">
                    DTE: {COLLEGE_INFO.dteCode} • {COLLEGE_INFO.naacGrade}
                  </span>
                </div>
              </div>
              <a
                href={GRIEVANCE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F7D117] text-[#083D6F] font-extrabold text-sm hover:bg-yellow-300 transition-colors"
              >
                Submit Grievance Now
                <ArrowRightIcon className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-base font-extrabold text-[#083D6F]">
                Related Statutory &amp; Support Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-semibold">
                <li>
                  <Link
                    href="/info/anti-ragging"
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-[#083D6F]"
                  >
                    <span>Anti-Ragging Committee</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/info/internal-complaint-committee"
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-[#083D6F]"
                  >
                    <span>Internal Complaint Committee (ICC)</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/info/aicte-feedback"
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-[#083D6F]"
                  >
                    <span>AICTE</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/info/contact-us"
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-[#083D6F]"
                  >
                    <span>Contact Us</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      {/* FAQs Section */}
      <section className="bg-[#eaeef8] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#083D6F]">
              Help &amp; Information
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#083D6F] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
              >
                <summary className="flex items-center justify-between cursor-pointer font-bold text-[#083D6F] text-sm sm:text-base list-none">
                  <span>{faq.q}</span>
                  <span className="ml-4 text-xl font-bold text-[#083D6F] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AdmissionEnquiryAndFooter />
    </div>
  );
}
