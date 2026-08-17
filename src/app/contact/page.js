import Header from '@/components/Header';
import ContactSection from '@/components/Contact';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';

export const metadata = {
  title: "Contact Us & Project Inquiry | Poise Media & Co.",
  description: "Let's build your blueprint. Contact our team to inquire about brand development, multimedia design, photography, or custom agency packages."
};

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
