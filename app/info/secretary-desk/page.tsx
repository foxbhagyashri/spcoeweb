import Link from "next/link";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  GraduationCapIcon,
} from "@/components/Icons";

const SECRETARY_PILLARS = [
  "Accessible & affordable Higher & Technical Education for all",
  "Diversity & inclusion without caste, creed, or colour discrimination",
  "Student & faculty support to thrive in modern industries",
  "Empowering youth to cope with emerging life & career challenges",
];

const SECRETARY_FAQS = [
  {
    question: "Who is the Secretary of SGMSPM?",
    answer:
      "Hon. Shri. Vaibhav Vilasrao Tambe serves as the Secretary of Shri Gajanan Maharaj Shikshan Prasarak Mandal (SGMSPM), guiding administration, coordination, and institutional excellence.",
  },
  {
    question: "What is the Secretary's core message on accessibility?",
    answer:
      "He emphasizes making Higher & Technical Education accessible and affordable to all without caste, creed, or colour discrimination, while valuing diversity across students and faculty.",
  },
  {
    question: "How does SGMSPM support students' career growth?",
    answer:
      "SGMSPM adapts education to modern shifts in IT, industry, science, and technology, dedicating itself to carving students' careers so they can succeed in life and professions.",
  },
];

export default function SecretaryDeskPage() {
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
                Secretary Desk
              </span>
            </nav>

            <div className="space-y-2 max-w-4xl">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#F7D117]">
                Administration · Coordination · Excellence
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Secretary&apos;s Desk
              </h1>
              <p className="text-slate-200 text-sm sm:text-base">
                Hon. Shri. Vaibhav Vilasrao Tambe • Secretary, Shri Gajanan
                Maharaj Shikshan Prasarak Mandal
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
                <div className="rounded-xl overflow-hidden border-2 border-[#F7D117] bg-slate-900">
                  <img
                    src="/images/secretary.jpg"
                    alt="Hon. Shri. Vaibhav Vilasrao Tambe - Secretary, SGMSPM"
                    className="w-full h-72 object-cover object-top"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Secretary, SGMSPM
                  </p>
                  <h2 className="font-serif text-xl font-bold leading-snug mt-0.5">
                    Hon. Shri. Vaibhav Vilasrao Tambe
                  </h2>
                </div>

                <div className="bg-white/10 rounded-lg p-4 space-y-1.5 text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Role &amp; Stewardship
                  </p>
                  <p className="text-slate-100 font-medium">
                    Secretary, Shri Gajanan Maharaj Shikshan Prasarak Mandal
                  </p>
                  <p className="text-xs text-slate-300">
                    Administration · Coordination · Excellence
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F7D117]">
                    Core Principles
                  </p>
                  <ul className="space-y-2">
                    {SECRETARY_PILLARS.map((item) => (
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
                  href="/info/president-desk"
                  className="block p-3 rounded-lg bg-[#f6f7fa] border border-slate-200 hover:border-[#083D6F] text-sm font-bold text-[#083D6F]"
                >
                  President&apos;s Desk →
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

            {/* Right: Secretary's Message */}
            <article className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 text-slate-700 text-base leading-relaxed">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#178BAA]">
                  Message from the Secretary
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                  Administration · Coordination · Excellence
                </h2>
              </div>

              <p>
                I am delighted to welcome the new entrants at our various
                programs and promise them a bright future with a meaningful
                existence. Like other sectors such as IT, industry, science and
                technology, education is also undergoing significant changes.
                This is our sincere endeavor to make our young generation
                benefit from these changes in the realm of education.
              </p>

              <p>
                The future of the nation depends on the future of young
                generation. So in order to secure the future of our students it
                is important that they must get best education. Let us together
                transform our society through education. Join us in our noble
                journey, a journey towards perfection through education. In
                addition to academic quality, we value diversity because it is
                one of the most treasured tenets of the Institute.
              </p>

              <p>
                As an emerging educational institute, we continue to strive to
                attract students, and faculty, from different backgrounds and
                provide them the kind of support they need to thrive. The young
                and promising students are most welcome to our institutes; we
                have dedicated ourselves to carve their career in such manner so
                as to enable them to successfully cope with the emerging
                challenges of life &amp; professions. It&apos;s my advice to
                students to get ahead of the world, define the rules and
                concepts and follow the right choice and victory shall be
                achieved.
              </p>

              <p>
                We should make{" "}
                <strong className="text-[#083D6F]">
                  Higher &amp; Technical Education accessible and affordable to
                  all without caste, creed or colour discrimination
                </strong>
                . I welcome you to{" "}
                <strong className="text-[#083D6F]">
                  Shri Gajanan Maharaj Shikshan Prasarak Mandal
                </strong>{" "}
                and hope that your journey at GMSPM would be enjoyable,
                enriching and empowering.
              </p>

              <blockquote className="p-4 rounded-lg bg-[#f6f7fa] border-l-4 border-[#F7D117] font-serif text-[#083D6F] font-bold">
                “So... thanks for joining us... let&apos;s grow together for
                bright future.”
              </blockquote>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-xl font-bold text-[#083D6F]">
                    Hon. Shri. Vaibhav Vilasrao Tambe
                  </p>
                  <p className="text-sm font-semibold text-[#178BAA]">
                    Secretary,
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Shri Gajanan Maharaj Shikshan Prasarak Mandal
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
                SGMSPM Administration
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {SECRETARY_FAQS.map((faq, idx) => (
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
