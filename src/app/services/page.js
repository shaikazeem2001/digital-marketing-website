import Header from '@/components/Header';
import ServicesSection from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import PricingSection from '@/components/Pricing';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';

export const metadata = {
  title: "Services & Pricing Tiers | Poise Media & Co.",
  description: "Explore our brand development packages, pricing blueprints (The Foundation, The Blueprint, The Elevation), and creative services."
};

export default function Services() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px' }}>
        <AnimateIn>
          <ServicesSection />
        </AnimateIn>
        <AnimateIn delay={50}>
          <Portfolio />
        </AnimateIn>
        <AnimateIn delay={100}>
          <PricingSection />
        </AnimateIn>
      </main>
      <Footer />
    </>
  );
}

