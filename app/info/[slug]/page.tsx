import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";
import { COLLEGE_INFO, INFO_PAGES } from "@/lib/spcoe-data";
import { ArrowRightIcon, CheckBadgeIcon } from "@/components/Icons";

export function generateStaticParams() {
  return INFO_PAGES.filter(
    (page) =>
      page.slug !== "about-trust" &&
      page.slug !== "about-institute" &&
      page.slug !== "principal-message" &&
      page.slug !== "vision-mission" &&
      page.slug !== "founder" &&
      page.slug !== "president-desk" &&
      page.slug !== "secretary-desk" &&
      page.slug !== "governing-body" &&
      page.slug !== "post-graduate-programs" &&
      page.slug !== "careers" &&
      page.slug !== "fee-structure" &&
      page.slug !== "admissions" &&
      page.slug !== "institute-level-acap" &&
      page.slug !== "online-grievance-redressal" &&
      page.slug !== "aicte-feedback" &&
      page.slug !== "iqac" &&
      page.slug !== "examination-section" &&
      page.slug !== "library" &&
      page.slug !== "student-clubs"
  ).map((page) => ({
    slug: page.slug,
  }));
}

export default async function InfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = INFO_PAGES.find((p) => p.slug === slug);

  if (!page) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />
      <main className="flex-1">
        {/* Page Banner */}
        <section className="bg-[#083D6F] text-white py-12 border-b-4 border-[#F7D117]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-3">
            <nav className="text-xs text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-[#F7D117]">
                Home
              </Link>
              <span>/</span>
              <span>{page.category}</span>
              <span>/</span>
              <span className="text-[#F7D117] font-semibold">{page.title}</span>
            </nav>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold">
              {page.title}
            </h1>
            <p className="text-slate-200 text-sm sm:text-base">{page.subtitle}</p>
          </div>
        </section>

        {/* Page Content */}
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {page.summary}
              </p>

              <div className="bg-[#f6f7fa] rounded-lg p-5 border border-slate-200 space-y-3">
                <h2 className="font-serif text-lg font-bold text-[#083D6F]">
                  Key Highlights
                </h2>
                <ul className="space-y-2.5">
                  {page.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                    >
                      <CheckBadgeIcon className="w-5 h-5 text-[#083D6F] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {page.details.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs sm:text-sm text-slate-500">
                  For official documents or assistance, contact{" "}
                  <strong className="text-[#083D6F]">
                    {COLLEGE_INFO.phone}
                  </strong>{" "}
                  or{" "}
                  <strong className="text-[#083D6F]">
                    {COLLEGE_INFO.email}
                  </strong>
                </div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#F7D117] hover:bg-[#e5bf0d] text-[#083D6F] text-sm font-bold"
                >
                  <span>Back to Home</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
