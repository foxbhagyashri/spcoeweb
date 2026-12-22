import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const CORE_MISSIONS = [
  "We at SPCOE shall strive continuously to achieve Academic excellence in science, Engineering and technology through dedication to duty, innovation in teaching and faith in human values.",
  "To enable our students to develop into outstanding professionals with high ethical standards to face the challenges of the next millennium.",
  "To fulfill the expectation of our society by equipping our students to stride forth as resourceful citizens, aware of their immense responsibility to make the world a better place.",
];

const MISSION_PILLARS = [
  "We will achieve through the sustained team effort, making SPCOE “The Leader of Leaders”.",
  "The mission of SPCOE is to advance knowledge and educate students in science, technology, and other areas of scholarship that will best serve the nation and the world in the 21st century.",
  "The Institute is committed to generating, disseminating, and preserving knowledge, and to working with others to bring this knowledge to bear on the world’s great challenges.",
  "SPCOE is dedicated to providing its students with an education that combines rigorous academic study and the excitement of discovery with the support and intellectual stimulation of a diverse campus community.",
  "We seek to develop the ability and passion to work wisely, creatively, and effectively for the betterment of humankind.",
];

const VISION_FAQS = [
  {
    question: "What is the Vision of Sharadchandra Pawar College of Engineering?",
    answer:
      "Our Vision is to equip students with the latest engineering skills and knowledge to successfully meet the challenges posed by globalization.",
  },
  {
    question: "How does SPCOE achieve its Mission?",
    answer:
      "Through dedication to duty, innovation in teaching, faith in human values, sustained team effort, rigorous academic study, and an intellectually stimulating campus community.",
  },
  {
    question: "How do SPCOE's Vision & Mission benefit students?",
    answer:
      "They guide every curriculum initiative, laboratory practice, and placement activity so students graduate as ethical, resourceful professionals ready for global engineering challenges.",
  },
];

export default function VisionMissionPage() {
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
              <span>About Us</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">
                Vision &amp; Mission
              </span>
            </nav>

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Guiding Philosophy • {COLLEGE_INFO.shortName}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Vision &amp; Mission
              </h1>
              <p className="text-slate-200 text-sm sm:text-base max-w-2xl">
                Making SPCOE “The Leader of Leaders” through academic
                excellence, innovation in teaching, and faith in human values.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Vision & Mission Cards */}
            <div className="lg:col-span-8 space-y-6">
              {/* Our Vision */}
              <article className="bg-[#083D6F] text-white rounded-xl p-6 sm:p-8 shadow-md border-l-8 border-[#F7D117] space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#F7D117]">
                  Our Vision
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
                  “Our Vision is to equip students with the latest engineering
                  skills and knowledge to successfully meet the challenges posed
                  by globalization.”
                </h2>
              </article>

              {/* Our Mission */}
              <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Our Mission
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                    Commitment to Excellence, Ethics &amp; Societal Impact
                  </h2>
                </div>

                <div className="space-y-4">
                  {CORE_MISSIONS.map((statement, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-[#f6f7fa] border-l-4 border-[#083D6F] text-slate-700 text-base leading-relaxed"
                    >
                      {statement}
                    </div>
                  ))}
                </div>

                <div className="pt-2 space-y-3">
                  <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                    Core Mission Pillars
                  </h3>
                  <ul className="space-y-3">
                    {MISSION_PILLARS.map((pillar, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-4 rounded-lg bg-white border border-slate-200 hover:border-[#083D6F] transition-colors"
                      >
                        <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                          {pillar}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#083D6F] text-[#F7D117] flex items-center justify-center shrink-0">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                      Explore About Us
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                      Institutional Profile
                    </h3>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Link
                    href="/info/about-institute"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                  >
                    About Institute →
                  </Link>
                  <Link
                    href="/info/about-trust"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                  >
                    About Trust (SGMSPM) →
                  </Link>
                  <Link
                    href="/info/principal-message"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                  >
                    Principal&apos;s Message →
                  </Link>
                  <Link
                    href="/info/mandatory-disclosure"
                    className="block p-3.5 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                  >
                    Mandatory Disclosure →
                  </Link>
                </div>

                <Link
                  href="/#programs"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
                >
                  <span>Explore Programs</span>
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
                Vision &amp; Mission
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {VISION_FAQS.map((faq, idx) => (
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
