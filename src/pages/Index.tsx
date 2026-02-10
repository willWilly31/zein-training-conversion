import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSolution from "@/components/landing/ProblemSolution";
import WhyUs from "@/components/landing/WhyUs";
import ProgramSection from "@/components/landing/ProgramSection";
import FacilitiesSection from "@/components/landing/FacilitiesSection";
import VideoSection from "@/components/landing/VideoSection";
import RequirementsSection from "@/components/landing/RequirementsSection";
import PaymentSection from "@/components/landing/PaymentSection";
import LocationSection from "@/components/landing/LocationSection";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";
import WhatsAppFloat from "@/components/landing/WhatsAppFloat";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSolution />
        <WhyUs />
        <ProgramSection />
        <FacilitiesSection />
        <VideoSection />
        <RequirementsSection />
        <PaymentSection />
        <LocationSection />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
