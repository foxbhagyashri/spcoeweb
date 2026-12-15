import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutAndPrincipal from "@/components/AboutAndPrincipal";
import ProgramsSection from "@/components/ProgramsSection";
import NoticesAndEvents from "@/components/NoticesAndEvents";
import PlacementsAndFacilities from "@/components/PlacementsAndFacilities";
import AdmissionEnquiryAndFooter from "@/components/AdmissionEnquiryAndFooter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutAndPrincipal />
        <ProgramsSection />
        <NoticesAndEvents />
        <PlacementsAndFacilities />
        <AdmissionEnquiryAndFooter />
      </main>
    </div>
  );
}
