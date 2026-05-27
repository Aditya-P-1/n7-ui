import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import SolutionsSection from "@/components/sections/SolutionsSection";
import CloudBankingSection from "@/components/sections/CloudBankingSection";
import MarqueeSection from "@/components/sections/MarqueeSection";
import DigitalBankingSection from "@/components/sections/DigitalBankingSection";
import CTASection from "@/components/sections/CTASection";
import FintechSection from "@/components/sections/FintechSection";
import Footer from "@/components/layout/Footer";

import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
export default function Home() {
  return (
    <main className="bg-[#000D12]">
      <Navbar />

      <HeroSection />

      <SolutionsSection />

      <CloudBankingSection />

      <CTASection brand="CB7" />

      <MarqueeSection />

      <DigitalBankingSection />

      <FintechSection />

      <CaseStudiesSection />

      <CTASection brand="N7" />

      <Footer />
    </main>
  );
}
