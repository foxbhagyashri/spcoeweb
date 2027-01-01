import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO } from "@/lib/spcoe-data";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const PRINCIPAL_FOCUS_AREAS = [
  "Outcome-Based & Experiential Learning",
  "Dedicated Placement & Technical Training",
  "Ethical Values, Leadership & Entrepreneurship",
  "NAAC 'A' Grade & Engineering Institute of the Year 2024",
];

const PRINCIPAL_FAQS = [
  {
    question: "What is SPCOE's teaching and learning philosophy?",
    answer:
      "SPCOE emphasizes outcome-based education, experiential learning, industry interaction, skill development, and hands-on project-based learning beyond classrooms and textbooks.",
  },
  {
    question: "How does SPCOE support student placements and career readiness?",
    answer:
      "We provide dedicated placement assistance, technical training, aptitude development, communication skills, mock interviews, industry interactions, and career guidance.",
  },
  {
    question: "How can parents or students contact the Principal's Office?",
    answer: `You can reach the Principal's Office at ${COLLEGE_INFO.phone} or email ${COLLEGE_INFO.email}.`,
  },
];

export default function PrincipalMessagePage() {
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
                Principal&apos;s Message
              </span>
            </nav>

            <div className="flex flex-wrap gap-2">
              {[
                "NAAC A Grade Accredited Institution",
                "Engineering Institute of the Year Award 2024",
                "SPPU Affiliated • AICTE Approved",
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

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Leadership &amp; Academic Vision
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                From the Principal&apos;s Desk
              </h1>
              <p className="text-slate-200 text-sm sm:text-base">
                Dr. Govind U. Kharat • Principal, Sharadchandra Pawar College of
                Engineering (SPCOE), Otur
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Principal Profile Card */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#083D6F] text-white rounded-xl p-6 shadow-md border-t-4 border-[#F7D117] space-y-5">
                <div className="rounded-xl overflow-hidden border-2 border-[#F7D117] bg-slate-900">
                  <img
                    src="/images/principal.jpg"
                    alt="Dr. Govind U. Kharat - Principal, SPCOE"
                    className="w-full h-64 object-cover object-top"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Principal
                  </p>
                  <h2 className="font-serif text-xl font-bold leading-snug mt-0.5">
                    Dr. Govind U. Kharat
                  </h2>
                </div>

                <div className="bg-white/10 rounded-lg p-4 space-y-1.5 text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Academic Qualifications
                  </p>
                  <p className="text-slate-100 font-medium">
                    Ph.D. (Power Electronics)
                  </p>
                  <p className="text-slate-100 font-medium">
                    M.E. (Power Systems)
                  </p>
                  <p className="text-slate-100 font-medium">
                    B.E. (Electronics)
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Key Focus Areas
                  </p>
                  <ul className="space-y-2">
                    {PRINCIPAL_FOCUS_AREAS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-100"
                      >
                        <CheckBadgeIcon className="w-4 h-4 text-[#F7D117] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                  Related Pages
                </p>
                <Link
                  href="/info/about-institute"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  About Institute →
                </Link>
                <Link
                  href="/info/about-trust"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  About Trust (SGMSPM) →
                </Link>
                <Link
                  href="/#placements"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Training &amp; Placement Cell →
                </Link>
              </div>
            </aside>

            {/* Right: Full Principal Message */}
            <article className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 text-slate-700 text-base leading-relaxed">
              <p className="font-serif text-xl font-bold text-[#083D6F]">
                Dear Students and Parents,
              </p>

              <p>
                It gives me immense pleasure to welcome you to{" "}
                <strong className="text-[#083D6F]">
                  Sharadchandra Pawar College of Engineering (SPCOE), Otur
                </strong>{" "}
                – an institution committed to academic excellence, technological
                advancement, innovation, and holistic student development.
              </p>

              <p>
                Our recognition as a{" "}
                <strong className="text-[#083D6F]">
                  NAAC A Grade Accredited Institution
                </strong>{" "}
                and the recipient of the prestigious{" "}
                <strong className="text-[#083D6F]">
                  “Engineering Institute of the Year Award 2024”
                </strong>{" "}
                reflects our continuous pursuit of quality education,
                institutional excellence, and professional competence. These
                achievements inspire us to set higher benchmarks in teaching,
                learning, research, and innovation.
              </p>

              <p>
                At SPCOE, we firmly believe that education extends beyond
                classrooms and textbooks. Our academic approach emphasizes
                outcome-based education, experiential learning, industry
                interaction, skill development, and hands-on project-based
                learning. We encourage students to explore emerging
                technologies, develop critical thinking, strengthen
                problem-solving abilities, and transform innovative ideas into
                practical solutions.
              </p>

              <p>
                We are equally committed to enhancing students&apos; career
                prospects through dedicated placement assistance, technical
                training, aptitude development, communication skills, mock
                interviews, industry interactions, and career guidance. Our
                objective is to prepare graduates who are technically
                proficient, professionally competent, adaptable, and confident in
                meeting the demands of the global engineering landscape.
              </p>

              <p>
                Beyond academic achievements, we place significant emphasis on
                ethical values, leadership, teamwork, social responsibility, and
                entrepreneurship. We strive to create an inclusive and
                intellectually stimulating environment where every student
                receives opportunities to discover their potential, pursue
                their aspirations, and achieve excellence.
              </p>

              <p>
                I sincerely acknowledge the continuous support and valuable
                contribution of our management, faculty members, staff, parents,
                alumni, and industry partners in strengthening our institutional
                journey.
              </p>

              <p>
                I warmly invite students and parents to become a part of the
                SPCOE family and join us in this journey of knowledge,
                innovation, and excellence.
              </p>

              <blockquote className="p-4 rounded-lg bg-[#f6f7fa] border-l-4 border-[#F7D117] font-serif text-[#083D6F] font-bold">
                “Together, let us build knowledge, nurture talent, create
                opportunities, and shape the engineers and leaders of tomorrow.”
              </blockquote>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-xl font-bold text-[#083D6F]">
                    Dr. Govind U. Kharat
                  </p>
                  <p className="text-sm font-semibold text-[#178BAA]">
                    Principal, Sharadchandra Pawar College of Engineering (SPCOE)
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Ph.D. (Power Electronics) • M.E. (Power Systems) • B.E.
                    (Electronics)
                  </p>
                </div>

                <Link
                  href="/#programs"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
                >
                  <span>Explore Programs</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16 bg-[#eaeef8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                Academic &amp; Career Guidance
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {PRINCIPAL_FAQS.map((faq, idx) => (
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
