import { NavigationBar } from "@/components/sections/NavigationBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { RewardsSection } from "@/components/sections/RewardsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { DownloadSection } from "@/components/sections/DownloadSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function App() {
  return (
    <div className="min-h-screen bg-fletix-surface text-white overflow-x-hidden">
      <NavigationBar />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <RewardsSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <DownloadSection />
      </main>
      <FooterSection />
    </div>
  );
}
