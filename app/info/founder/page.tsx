import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const FOUNDER_MILESTONES = [
  {
    year: "Early Journey",
    text: "Began his professional journey as a dedicated primary school teacher.",
  },
  {
    year: "1990",
    text: "Assumed responsibility of President of SGMSPM and shaped its vision and growth.",
  },
  {
    year: "Philanthropy",
    text: "Generously donated a substantial portion of his personal property for education.",
  },
  {
    year: "13 Feb 2011",
    text: "Remained devoted to the society's development until his demise.",
  },
];

const FOUNDER_FAQS = [
  {
    question: "Who founded Shri Gajanan Maharaj Shikshan Prasarak Mandal?",
    answer:
      "Late Shri Vilasrao Tambe (Late Shri Vilas Tambe) was the visionary founder behind the establishment of Shri Gajanan Maharaj Shikshan Prasarak Mandal (SGMSPM).",
  },
  {
    question: "What was the founder's dream for education?",
    answer:
      "His dream was to make quality and modern education accessible to students, particularly in the rural regions of Maharashtra.",
  },
  {
    question: "How is his legacy carried forward today?",
    answer:
      "Today, SGMSPM operates 27 branches from pre-primary to postgraduate levels, including NAAC 'A' Grade accredited Sharadchandra Pawar College of Engineering (SPCOE), Otur.",
  },
];

export default function FounderPage() {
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
              <span className="text-[#F7D117] font-semibold">Founder</span>
            </nav>

            <div className="space-y-2 max-w-4xl">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Founder • Shri Gajanan Maharaj Shikshan Prasarak Mandal
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Late Vilasrao Tambe
              </h1>
              <p className="text-slate-200 text-base sm:text-lg italic border-l-4 border-[#F7D117] pl-4">
                “A Visionary Leader… A Noble Mission… An Inspiring Legacy!”
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Tribute Card & Milestones */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#083D6F] text-white rounded-xl p-6 shadow-md border-t-4 border-[#F7D117] space-y-5">
                <div className="rounded-xl overflow-hidden border-2 border-[#F7D117] bg-slate-900">
                  <img
                    src="/images/founder.jpg"
                    alt="Late Shri Vilasrao Tambe - Founder, SGMSPM"
                    className="w-full h-72 object-cover object-top"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Founder &amp; President (1990)
                  </p>
                  <h2 className="font-serif text-xl font-bold leading-snug mt-0.5">
                    Late Shri Vilasrao Tambe
                  </h2>
                </div>

                <div className="space-y-3 pt-2 border-t border-white/15">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Life &amp; Legacy Milestones
                  </p>
                  {FOUNDER_MILESTONES.map((m) => (
                    <div
                      key={m.year}
                      className="p-3 rounded-lg bg-white/10 space-y-1"
                    >
                      <p className="text-xs font-extrabold text-[#F7D117]">
                        {m.year}
                      </p>
                      <p className="text-xs text-slate-100 leading-relaxed">
                        {m.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#178BAA]">
                  Governance &amp; Leadership
                </p>
                <Link
                  href="/info/president-desk"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  President&apos;s Desk →
                </Link>
                <Link
                  href="/info/secretary-desk"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Secretary&apos;s Desk →
                </Link>
                <Link
                  href="/info/governing-body"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Governing Body →
                </Link>
                <Link
                  href="/info/about-trust"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  About Trust (SGMSPM) →
                </Link>
              </div>
            </aside>

            {/* Right: Biography & Tribute */}
            <article className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 text-slate-700 text-base leading-relaxed">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  In Revered Memory
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  A Visionary Leader… A Noble Mission… An Inspiring Legacy!
                </h2>
              </div>

              <p>
                <strong className="text-[#083D6F]">
                  Late Shri Vilas Tambe
                </strong>{" "}
                was the visionary force behind the establishment of{" "}
                <strong className="text-[#083D6F]">
                  Shri Gajanan Maharaj Shikshan Prasarak Mandal
                </strong>
                . His dream was to make quality and modern education accessible
                to students, particularly in the rural regions of Maharashtra.
              </p>

              <p>
                Beginning his professional journey as a primary school teacher,
                he developed a deep understanding of the importance of
                education in transforming lives and society. With exceptional
                leadership, organizational skills, and a strong commitment to
                social development, he laid the foundation of the institution and
                dedicated his life to its growth.
              </p>

              <p>
                In <strong className="text-[#083D6F]">1990</strong>, he assumed
                the responsibility of President and played a significant role in
                shaping the vision, planning, and development of the educational
                society. Driven by his passion for education, he generously
                donated a substantial portion of his personal property for the
                noble cause of education. His dedication, determination, and
                unwavering commitment to his principles inspired many people to
                join this mission.
              </p>

              <p>
                Even during periods of illness and physical weakness, he
                continued to guide the institution with his valuable suggestions
                and vision. He remained devoted to the development of the
                society until his demise on{" "}
                <strong className="text-[#083D6F]">13th February 2011</strong>.
              </p>

              <p>
                His contribution to education and society remains an enduring
                source of inspiration. The educational institutions established
                under his vision stand as a testament to his dedication, values,
                and lifelong commitment to empowering generations through
                education.
              </p>

              <div className="bg-[#083D6F] text-white rounded-xl p-6 sm:p-7 space-y-3 border-l-8 border-[#F7D117]">
                <p className="font-serif text-lg sm:text-xl font-bold leading-snug">
                  “His vision continues to inspire, his values continue to
                  guide, and his legacy continues to shape the future.”
                </p>
                <p className="inline-flex items-center gap-2 text-sm font-bold text-[#F7D117]">
                  <CheckBadgeIcon className="w-5 h-5" />
                  Humble Tribute to a Great Visionary!
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/info/about-trust"
                  className="text-sm font-bold text-[#083D6F] hover:text-[#178BAA]"
                >
                  ← Explore SGMSPM Trust Legacy
                </Link>
                <Link
                  href="/info/about-institute"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] font-bold text-sm transition-colors"
                >
                  <span>About SPCOE</span>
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
                Founder &amp; Legacy
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FOUNDER_FAQS.map((faq, idx) => (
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
