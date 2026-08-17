import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ValueStrip from '@/components/ValueStrip';
import Portfolio from '@/components/Portfolio';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';
import Link from 'next/link';

export const metadata = {
  title: "Poise Media & Co. | Intentional Brand Strategy & Creative Services",
  description: "Empowering visionaries by turning ambition into actionable strategy. Premium brand development, multimedia design, and production services for growing businesses."
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <AnimateIn>
          <Hero />
        </AnimateIn>
        
        <AnimateIn delay={100}>
          <ValueStrip />
        </AnimateIn>

        {/* Selected Work Portfolio Section (Dark Panel) */}
        <AnimateIn>
          <Portfolio />
        </AnimateIn>

        {/* Video Showcase Track (Light Panel) */}
        <AnimateIn>
          <section className="section-light" style={{ borderBottom: '1px solid var(--color-gray-light)', paddingBottom: '100px' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              
              {/* Loop Video */}
              <div style={{ width: '100%', maxWidth: '1000px', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', marginBottom: '64px' }}>
                <video 
                  src="/poise-video.mp4" 
                  autoPlay 
                  muted 
                  loop 
                  playsInline 
                  style={{ 
                    width: '100%', 
                    height: 'auto', 
                    display: 'block'
                  }}
                />
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <Link href="/services" className="pill-button">Explore All Services & Pricing ↗</Link>
              </div>

            </div>
          </section>
        </AnimateIn>

        {/* Pricing Teaser Section (Dark Panel) */}
        <AnimateIn>
          <section className="section-dark" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="eyebrow text-gray" style={{ marginBottom: '24px', justifyContent: 'center' }}>● PROGRAMS & BLUEPRINTS</div>
              <h2 className="h2-section text-white" style={{ marginBottom: '24px', lineHeight: 1.2 }}>
                Ready to choose your blueprint?
              </h2>
              <p className="body-text" style={{ marginBottom: '40px', fontSize: '20px', color: '#ccc' }}>
                Explore our transparent, tier-based programs (The Foundation, The Blueprint, and The Elevation) designed for individual and business growth.
              </p>
              <Link href="/services#programs" className="pill-button light">Choose Your Blueprint ↗</Link>
            </div>
          </section>
        </AnimateIn>

        {/* Testimonials Section (Dark Panel) */}
        <AnimateIn>
          <Testimonials />
        </AnimateIn>

        {/* About Teaser (Light Panel) */}
        <AnimateIn>
          <section className="section-light">
            <div className="container" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="eyebrow text-gray" style={{ marginBottom: '24px', justifyContent: 'center' }}>● WHO WE ARE</div>
              <h2 className="h2-section text-black" style={{ marginBottom: '32px', lineHeight: 1.2 }}>
                Ambition does not pair well with uncertainty.
              </h2>
              <p className="body-text" style={{ marginBottom: '48px', fontSize: '20px' }}>
                We empower visionaries by turning ambition into actionable strategy. Discover the story and values behind Poise Media & Co.
              </p>
              <Link href="/about" className="pill-button">Get to Know Us ↗</Link>
            </div>
          </section>
        </AnimateIn>

      </main>
      <Footer />
    </>
  );
}

