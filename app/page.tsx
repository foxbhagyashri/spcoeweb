import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutAndPrincipal from "@/components/AboutAndPrincipal";
import ProgramsSection from "@/components/ProgramsSection";
import HomeHighlights from "@/components/HomeHighlights";
import PlacementsAndFacilities from "@/components/PlacementsAndFacilities";
import NoticesAndEvents from "@/components/NoticesAndEvents";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fa] text-slate-900">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutAndPrincipal />
        <ProgramsSection />
        <HomeHighlights />
        <PlacementsAndFacilities />
        <NoticesAndEvents />
        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
