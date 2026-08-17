import Header from '@/components/Header';
import AboutSection from '@/components/About';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';

export const metadata = {
  title: "About Us | Poise Media & Co.",
  description: "Get to know Alexys Carthen and the values behind Poise Media & Co. — Poise, Confidence, Resilience, Authenticity, and Purpose."
};

export default function About() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px' }}>
        <AnimateIn>
          <AboutSection />
        </AnimateIn>
      </main>
      <Footer />
    </>
  );
}
