import FeaturesSection from "@/components/custom/FeaturesSection/FeaturesSection";
import HeroSection from "@/components/custom/HeroSection/HeroSection";
import HowItWorksSection from "@/components/custom/HowItWorksSection/HowItWorksSection";
import StatsSection from "@/components/custom/StatsSection/StatsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
    </>
  );
}
