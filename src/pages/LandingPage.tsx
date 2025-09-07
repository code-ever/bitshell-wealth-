import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturesCarousel from "@/components/FeaturesCarousel";
import AboutSection from "@/components/AboutSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FAQSection from "@/components/FAQSection";
import MissionVisionSection from "@/components/MissionVisionSection";
import Footer from "@/components/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <FeaturesCarousel />
      <div id="about">
        <AboutSection />
      </div>
      <div id="how-it-works">
        <HowItWorksSection />
      </div>
      <div id="faq">
        <FAQSection />
      </div>
      <MissionVisionSection />
      <Footer />
    </div>
  );
};

export default LandingPage;