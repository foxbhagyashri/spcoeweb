import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const PRESIDENT_PILLARS = [
  "Knowledge-driven transformation of India",
  "Pre-Primary to Post-Graduate multi-faculty excellence",
  "22+ years of dedicated academic & institutional growth",
  "Supportive management for student training & initiatives",
];

const PRESIDENT_FAQS = [
  {
    question: "Who is the President of SGMSPM?",
    answer:
      "Hon. Shri. Vishal Vilasrao Tambe serves as the President of Shri Gajanan Maharaj Shikshan Prasarak Mandal (SGMSPM), and has also served as Ex. Chairman, Standing Committee, PMC and Corporator, Pune Municipal Corporation.",
  },
  {
    question: "What is the President's vision for students at SGMSPM?",
    answer:
      "He believes the transformation of India from a developing nation to a developed nation can only be knowledge-driven, and strives to create a supportive, high-calibre learning environment where students achieve their career ambitions.",
  },
  {
    question: "What levels of education does the SGMSPM Group offer?",
    answer:
      "SGMSPM is a group of multi-faculty institutes offering education from Pre-Primary to Post-Graduate levels, backed by experienced faculty, alumni, and supportive management.",
  },
];

export default function PresidentDeskPage() {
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
                President Desk
              </span>
            </nav>

            <div className="space-y-2 max-w-4xl">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Leadership · Vision · Commitment
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                President&apos;s Desk
              </h1>
              <p className="text-slate-200 text-sm sm:text-base">
                Hon. Shri. Vishal Vilasrao Tambe • President, Shri Gajanan
                Maharaj Shikshan Prasarak Mandal (SGMSPM)
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Profile Card */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#083D6F] text-white rounded-xl p-6 shadow-md border-t-4 border-[#F7D117] space-y-5">
                <div className="rounded-xl overflow-hidden border-2 border-[#F7D117] bg-gradient-to-b from-slate-100 to-white pt-3">
                  <img
                    src="/images/president.png"
                    alt="Hon. Shri. Vishal Vilasrao Tambe - President, SGMSPM"
                    className="w-full h-72 object-contain object-bottom"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    President, SGMSPM
                  </p>
                  <h2 className="font-serif text-xl font-bold leading-snug mt-0.5">
                    Hon. Shri. Vishal Vilasrao Tambe
                  </h2>
                </div>

                <div className="bg-white/10 rounded-lg p-4 space-y-1.5 text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Leadership &amp; Public Service
                  </p>
                  <p className="text-slate-100 font-medium">
                    President, SGMSPM
                  </p>
                  <p className="text-slate-100 font-medium">
                    Ex. Chairman, Standing Committee, PMC
                  </p>
                  <p className="text-slate-100 font-medium">
                    Corporator, Pune Municipal Corporation
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Core Commitments
                  </p>
                  <ul className="space-y-2">
                    {PRESIDENT_PILLARS.map((item) => (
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
                  Governance &amp; Leadership
                </p>
                <Link
                  href="/info/founder"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  Founder (Late Vilasrao Tambe) →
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

            {/* Right: President's Message */}
            <article className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 text-slate-700 text-base leading-relaxed">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  Message from the President
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  Leadership · Vision · Commitment
                </h2>
              </div>

              <p>
                It is indeed my privilege to welcome you to pursue your
                education with us. I believe that transformation of India from a
                developing nation to a developed nation can only be knowledge
                driven. I am confident that you will find a pathway to a bright
                future in a chosen career or profession.
              </p>

              <p>
                <strong className="text-[#083D6F]">
                  Shri Gajanan Maharaj Shikshan Prasarak Mandal
                </strong>{" "}
                is a group of various multi faculty institutes from Pre-Primary
                to Post-Graduate, setting academic and professional excellence.
                The society has made every effort to offer the highest calibre of
                academic standards and learning environments. We have worked hard
                to create a conducive atmosphere that will enable you to have the
                ideal mindset to comfortably pursue your education. Furthermore,
                you will find that management is completely supportive and
                cooperative for any positive action you choose to engage in as
                part of your training process.
              </p>

              <p>
                Till today, we have travelled many more miles ahead over the past{" "}
                <strong className="text-[#083D6F]">22 years</strong> with
                expertise put together by the family of our expert teachers and
                alumni with the support of students &amp; parents, with their
                direct or indirect support. We continue to venture into making
                high grade institutions of quality. I do hope you are admitted
                to the branch of study that you wish to opt for and go on to
                achieving your ambitions in life. Wishing you every success.
              </p>

              <blockquote className="p-4 rounded-lg bg-[#f6f7fa] border-l-4 border-[#F7D117] font-serif text-[#083D6F] font-bold">
                “Welcome all of you to SGMSPM Group of Institutions!”
              </blockquote>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-xl font-bold text-[#083D6F]">
                    Hon. Shri. Vishal Vilasrao Tambe
                  </p>
                  <p className="text-sm font-semibold text-[#178BAA]">
                    President, SGMSPM
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Ex. Chairman, Standing Committee, PMC • Corporator, Pune
                    Municipal Corporation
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
                SGMSPM Leadership
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {PRESIDENT_FAQS.map((faq, idx) => (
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
