import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ValueStrip from '@/components/ValueStrip';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';
import Link from 'next/link';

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

        {/* Ways We Serve You Section */}
        <AnimateIn>
          <section className="section-dark">
            <div className="container">
              <div className="eyebrow text-gray" style={{ marginBottom: '40px', justifyContent: 'center' }}>● WAYS WE SERVE YOU</div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '80px' }}>
                
                <Link href="/contact" className="card-aesthetic" style={{ textDecoration: 'none', color: 'var(--color-black)', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>Strategic Service</div>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <h3 className="font-bold text-black" style={{ fontSize: '28px', maxWidth: '80%', lineHeight: 1.1 }}>Brand Development <br/>& Management</h3>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </div>
                  
                  <div style={{ flex: 1, marginBottom: '40px' }}>
                    <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)', marginBottom: '16px' }}>Putting emphasis on "Development", we take the holistic approach by gaining an understanding of who you are, what you value most, and what kind of person you strive to be. We believe that in order to have success in your brand or business, you must first have an idea of who you are.</p>
                    <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)' }}>We then will discuss your vision to help you build a foundation and make your dream a reality. <strong>Solid foundation, Solid System.</strong></p>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--color-black)', color: 'var(--color-white)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px', fontWeight: 'bold' }}>P</div>
                      <div style={{ fontSize: '12px', fontWeight: 600 }}>Poise Media</div>
                    </div>
                    <div className="icon-button-round" style={{ width: '60px', borderRadius: '30px' }}>View</div>
                  </div>
                </Link>

                <Link href="/contact" className="card-aesthetic" style={{ textDecoration: 'none', color: 'var(--color-black)', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>Creative Service</div>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <h3 className="font-bold text-black" style={{ fontSize: '28px', maxWidth: '80%', lineHeight: 1.1 }}>Multimedia <br/>Design</h3>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </div>
                  
                  <div style={{ flex: 1, marginBottom: '40px' }}>
                    <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)', marginBottom: '16px' }}>Maybe you have your brand, but are searching for a new look. We offer a variety of media services such as website development and graphic design (flyers, business cards, etc.)</p>
                    <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)' }}>Curious, if we can help you achieve your vision? No sense in wondering, you have been thinking about this idea long enough...Contact us!</p>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--color-black)', color: 'var(--color-white)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px', fontWeight: 'bold' }}>P</div>
                      <div style={{ fontSize: '12px', fontWeight: 600 }}>Poise Media</div>
                    </div>
                    <div className="icon-button-round" style={{ width: '60px', borderRadius: '30px' }}>View</div>
                  </div>
                </Link>

                <Link href="/contact" className="card-aesthetic" style={{ textDecoration: 'none', color: 'var(--color-black)', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>Production Service</div>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <h3 className="font-bold text-black" style={{ fontSize: '28px', maxWidth: '80%', lineHeight: 1.1 }}>Photography & <br/>Videography</h3>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </div>
                  
                  <div style={{ flex: 1, marginBottom: '40px' }}>
                    <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)', marginBottom: '16px' }}>Specializing in Business Portraits, we help enhance the presence of individuals and business owners. Our goal is to give you a boost of confidence that can be carried over to your business ventures.</p>
                    <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)' }}>We also offer group rates and corporate package deals for you and your colleagues! <strong>ONE SUCCESS, MANY HANDS.</strong></p>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--color-black)', color: 'var(--color-white)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px', fontWeight: 'bold' }}>P</div>
                      <div style={{ fontSize: '12px', fontWeight: 600 }}>Poise Media</div>
                    </div>
                    <div className="icon-button-round" style={{ width: '60px', borderRadius: '30px' }}>View</div>
                  </div>
                </Link>

              </div>

              {/* Auto Sliding Pictures */}
              <div className="slider-container">
                <div className="slider-track">
                  {/* First set */}
                  <div className="slide-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80)' }}></div>
                  <div className="slide-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80)' }}></div>
                  <div className="slide-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80)' }}></div>
                  <div className="slide-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&q=80)' }}></div>
                  
                  {/* Duplicate set for infinite loop (Note: transform calc needs exactly half the items, so duplicating the exact same elements is correct) */}
                  <div className="slide-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80)' }}></div>
                  <div className="slide-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80)' }}></div>
                  <div className="slide-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80)' }}></div>
                  <div className="slide-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&q=80)' }}></div>
                </div>
              </div>
              
              <div style={{ textAlign: 'center', marginTop: '64px' }}>
                <Link href="/services" className="pill-button light">Explore All Services ↗</Link>
              </div>

            </div>
          </section>
        </AnimateIn>

        {/* About Teaser */}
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
