import Header from '@/components/Header';
import ContactSection from '@/components/Contact';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';

export default function Contact() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px' }}>
        <AnimateIn>
          <ContactSection />
        </AnimateIn>
      </main>
      <Footer />
    </>
  );
}
