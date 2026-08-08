import React from 'react';
import HeroSection from '../components/HeroSection';
import TrustStats from '../components/TrustStats';
import AboutPillars from '../components/AboutPillars';
import ServicesGrid from '../components/ServicesGrid';
import ProductsGrid from '../components/ProductsGrid';
import ClientMarquee from '../components/ClientMarquee';
import IndustriesSection from '../components/IndustriesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import CTASection from '../components/CTASection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <TrustStats />
      <ServicesGrid limit={6} />
      <AboutPillars />
      <ProductsGrid limit={3} />
      <ClientMarquee />
      <IndustriesSection />
      <WhyChooseUs />
      <CTASection />
    </main>
  );
}
