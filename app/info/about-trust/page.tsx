import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { ArrowRightIcon, CheckBadgeIcon, GraduationCapIcon } from "@/components/Icons";

const TRUST_METRICS = [
  { label: "Established", value: "Early 1990s", sub: "Founded by Late Shri Vilas Tambe" },
  { label: "Institutional Network", value: "27 Branches", sub: "Pre-Primary to Postgraduate" },
  { label: "Academic Disciplines", value: "5+ Streams", sub: "Engg, Pharmacy, Mgmt, Edu & Humanities" },
  { label: "Quality Standards", value: "NAAC 'A' & ISO", sub: "ISO 9001:2015 Certified" },
];

const TRUST_DISCIPLINES = [
  "Engineering & Technology",
  "Education",
  "Pharmacy",
  "Management",
  "Humanities",
  "Pre-Primary to Postgraduate",
];

const TRUST_FAQS = [
  {
    question: "When was Shri Gajanan Maharaj Shikshan Prasarak Mandal (SGMSPM) founded?",
    answer:
      "SGMSPM was founded in the early 1990s by the esteemed visionary educationist and social thinker Late Shri Vilas Tambe, evolving from a modest educational initiative into a prominent network of 27 branches.",
  },
  {
    question: "Who leads Shri Gajanan Maharaj Shikshan Prasarak Mandal today?",
    answer:
      "Today, SGMSPM advances its legacy under the dynamic and progressive leadership of Hon. Shri Vishal Tambe, alongside the active involvement, strategic planning, and administrative contribution of Hon. Shri Vaibhav Tambe, Secretary of the Society.",
  },
  {
    question: "How many branches and academic programs does SGMSPM operate?",
    answer:
      "SGMSPM has a strong institutional presence comprising 27 branches, offering comprehensive academic programmes from pre-primary to postgraduate levels across Engineering, Education, Pharmacy, Management, and Humanities.",
  },
  {
    question: "Does SGMSPM provide scholarships or financial assistance to students?",
    answer:
      "Yes. Guided by the belief that financial constraints should never hinder academic aspirations, SGMSPM extends scholarships and financial assistance to meritorious and economically disadvantaged students.",
  },
  {
    question: "What are the approvals and accreditations of SPCOE under SGMSPM?",
    answer:
      "Sharadchandra Pawar College of Engineering (SPCOE) is approved by AICTE, recognized by DTE Mumbai, affiliated to Savitribai Phule Pune University (SPPU), accredited with NAAC 'A' Grade, and is an ISO 9001:2015 Certified institution.",
  },
];

export default function AboutTrustPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Hero / Page Banner */}
        <section className="bg-[#083D6F] text-white py-14 border-b-4 border-[#F7D117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
            <nav className="text-xs text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-[#F7D117]">
                Home
              </Link>
              <span>/</span>
              <span>About Us</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">About Trust</span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                "Approved by AICTE",
                "Recognized by DTE, Mumbai",
                "Affiliated to Savitribai Phule Pune University",
                "NAAC A Grade Accredited Institution",
                "ISO 9001:2015 Certified",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-slate-100"
                >
                  <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F7D117]" />
                  {badge}
                </span>
              ))}
            </div>

            <div className="max-w-4xl space-y-3">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Parent Educational Society
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Shri Gajanan Maharaj Shikshan Prasarak Mandal
              </h1>
              <p className="text-slate-200 text-base sm:text-lg italic border-l-4 border-[#F7D117] pl-4">
                “Empowering Minds, Inspiring Innovation and Transforming Society
                through Quality Education”
              </p>
            </div>
          </div>
        </section>

        {/* Key Trust Metrics Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {TRUST_METRICS.map((item) => (
              <article key={item.label} className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {item.sub}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Main Trust Story & Leadership */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-8 space-y-6">
              <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Our Legacy &amp; Visionary Founder
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                    A Legacy of Educational Excellence &amp; Social Transformation
                  </h2>
                </div>

                <p className="text-slate-700 leading-relaxed text-base">
                  <strong>Shri Gajanan Maharaj Shikshan Prasarak Mandal (SGMSPM)</strong>{" "}
                  represents a distinguished vision of educational excellence,
                  institutional commitment, and meaningful social transformation.
                  The esteemed founder of the society,{" "}
                  <strong className="text-[#083D6F]">Late Shri Vilas Tambe</strong>,
                  was a visionary educationist, a committed social thinker, and an
                  exceptional institution builder. Driven by his profound belief
                  in the transformative power of education, he laid the foundation
                  of this educational society in the early 1990s. What began as a
                  modest educational initiative has progressively evolved into a
                  prominent network of institutions, offering comprehensive
                  educational opportunities from pre-primary to postgraduate levels.
                </p>

                <p className="text-slate-700 leading-relaxed text-base">
                  Today, under the dynamic, visionary, and progressive leadership
                  of <strong className="text-[#083D6F]">Hon. Shri Vishal Tambe</strong>,
                  and with the active involvement, strategic planning, and
                  administrative contribution of{" "}
                  <strong className="text-[#083D6F]">Hon. Shri Vaibhav Tambe</strong>,
                  Secretary of the Society, SGMSPM continues to advance its legacy
                  of academic excellence, innovation, and social responsibility.
                  Their collective guidance provides strategic direction to the
                  society&apos;s institutional growth, academic expansion, and
                  commitment to quality education. Recognized as a prominent
                  educational society in Pune District, SGMSPM remains dedicated to
                  creating meaningful opportunities through education, skill
                  development, professional training, and research, thereby
                  contributing to a progressive, empowered, and self-reliant society.
                </p>
              </article>

              <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                    Empowerment &amp; Multidisciplinary Ecosystem
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#083D6F] mt-1">
                    Scholarships, 27 Branches &amp; Holistic Growth
                  </h2>
                </div>

                <p className="text-slate-700 leading-relaxed text-base">
                  At SGMSPM, education is regarded not merely as a means of
                  acquiring knowledge but as a powerful instrument for individual
                  empowerment, character development, and societal transformation.
                  Guided by this philosophy, the society extends scholarships and
                  financial assistance to meritorious and economically
                  disadvantaged students. This initiative reflects its commitment
                  to ensuring that financial constraints do not hinder academic
                  aspirations, personal growth, or professional ambitions.
                </p>

                <p className="text-slate-700 leading-relaxed text-base">
                  With a strong institutional presence comprising{" "}
                  <strong className="text-[#083D6F]">27 branches</strong>, SGMSPM
                  offers diverse academic programmes ranging from pre-primary
                  education to postgraduate studies. The society provides
                  educational opportunities across multiple disciplines, including
                  Engineering, Education, Pharmacy, Management, and Humanities.
                  Through this multidisciplinary academic ecosystem, the
                  institution emphasizes the development of knowledge,
                  professional competencies, research aptitude, creativity, and
                  critical thinking, preparing students to excel in an
                  increasingly dynamic and competitive world.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                  {TRUST_DISCIPLINES.map((disc) => (
                    <div
                      key={disc}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#f6f7fa] border border-slate-200 text-xs sm:text-sm font-semibold text-[#083D6F]"
                    >
                      <CheckBadgeIcon className="w-4 h-4 text-[#178BAA] shrink-0" />
                      <span>{disc}</span>
                    </div>
                  ))}
                </div>
              </article>

              <article className="bg-[#083D6F] text-white rounded-xl p-6 sm:p-8 shadow-md space-y-4">
                <h2 className="font-serif text-2xl font-bold text-[#F7D117]">
                  Moving Beyond Conventional Education
                </h2>
                <p className="text-slate-100 leading-relaxed text-base">
                  The remarkable journey of SGMSPM reflects the strength of
                  collective vision, effective leadership, institutional values,
                  and an unwavering commitment to educational excellence. Supported
                  by a team of highly qualified, experienced, and dedicated
                  faculty members and administrative professionals, the society
                  strives to provide a progressive, inclusive, and intellectually
                  stimulating learning environment. By embracing emerging
                  technologies, research, innovation, critical thinking, and
                  lifelong learning, SGMSPM continues to move beyond conventional
                  educational practices and respond to the evolving needs of
                  society.
                </p>
                <p className="font-serif text-lg font-bold text-white border-l-4 border-[#F7D117] pl-4 pt-1">
                  “Empowering Minds, Inspiring Innovation and Transforming
                  Society through Quality Education”
                </p>
              </article>
            </div>

            {/* Right Sidebar: Leadership & Governance Links */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#083D6F] text-[#F7D117] flex items-center justify-center shrink-0">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                      Society Leadership
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#083D6F]">
                      SGMSPM Governance
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/info/founder"
                    className="block p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="text-xs font-bold uppercase text-[#178BAA]">
                      Founder
                    </p>
                    <p className="font-serif font-bold text-[#083D6F] mt-0.5">
                      Late Shri Vilas Tambe
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Visionary educationist &amp; institution builder (Est. early 1990s)
                    </p>
                  </Link>

                  <Link
                    href="/info/president-desk"
                    className="block p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="text-xs font-bold uppercase text-[#178BAA]">
                      Dynamic Leadership
                    </p>
                    <p className="font-serif font-bold text-[#083D6F] mt-0.5">
                      Hon. Shri Vishal Tambe
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Strategic direction, academic expansion &amp; quality focus
                    </p>
                  </Link>

                  <Link
                    href="/info/secretary-desk"
                    className="block p-4 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] transition-colors"
                  >
                    <p className="text-xs font-bold uppercase text-[#178BAA]">
                      Secretary of the Society
                    </p>
                    <p className="font-serif font-bold text-[#083D6F] mt-0.5">
                      Hon. Shri Vaibhav Tambe
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Strategic planning &amp; administrative stewardship
                    </p>
                  </Link>
                </div>

                <Link
                  href="/info/mandatory-disclosure"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
                >
                  <span>Mandatory Disclosures</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* Frequently Asked Questions (Matching Home Page Bottom Style) */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                About SGMSPM &amp; SPCOE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {TRUST_FAQS.map((faq, idx) => (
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
