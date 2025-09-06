import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import ServicesOverview from "../components/ServicesOverview";
import SocialProof from "../components/SocialProof";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="dark-container page-transition">
      <Header />
      <HeroSection />
      <ServicesOverview />
      <SocialProof />
      <CTASection />
      <Footer />
    </div>
  );
};

export default HomePage;