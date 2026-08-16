import Header from '@/components/Header';
import ServicesSection from '@/components/Services';
import PricingSection from '@/components/Pricing';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';

export default function Services() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px' }}>
        <AnimateIn>
          <ServicesSection />
        </AnimateIn>
        <AnimateIn delay={100}>
          <PricingSection />
        </AnimateIn>
      </main>
      <Footer />
    </>
  );
}
