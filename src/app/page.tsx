import HeroSection from "./components/HeroSection";
import NetworkingSection from "./components/NetworkingSection";
import GetSeenSection from "./components/GetSeenSection";
import VendorSearchSection from "./components/VendorSearchSection";
import StatisticsSection from "./components/StatisticsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PricingSection from "./components/PricingSection";
import FAQSection from "./components/FAQSection";
import ConnectionsSection from "./components/ConnectionsSection";
import ReferralSection from "./components/ReferralSection";
import FooterSection from "./components/FooterSection";
import Navbar from "./components/Navbar";
import VendorMatchingSection from "./components/VendorMatchingSection";

export default function Home() {
  return (
    <div className="min-h-screen overflow-y-auto bg-white">
      <Navbar />
      <HeroSection />
      <NetworkingSection />
      <GetSeenSection />
      <VendorMatchingSection />
      <StatisticsSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <ConnectionsSection />
      <ReferralSection />
      <FooterSection />
    </div>
  );
}