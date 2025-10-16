import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import IntroCards from "@/components/IntroCards";
import ImpactSection from "@/components/ImpactSection";
import JournalSection from "@/components/JournalSection";
import ProgramSection from "@/components/ProgramSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import OurStorySection from "@/components/OurStorySection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <IntroCards />
      <ImpactSection />
      <JournalSection />
      <ProgramSection />
      <TestimonialsSection />
      <OurStorySection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
