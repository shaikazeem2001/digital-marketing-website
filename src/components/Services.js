import React from 'react';
import Link from 'next/link';

export default function Services() {
  return (
    <section id="services" className="section-dark">
      <div className="container">
        
        <div style={{ marginBottom: '80px', maxWidth: '800px' }}>
          <div className="eyebrow text-white" style={{ marginBottom: '24px' }}>● WAYS WE SERVE YOU</div>
          <h2 className="h2-section text-white" style={{ lineHeight: '1.2' }}>
            Brand Development <span style={{ color: 'var(--color-gray)' }}>is the foundation of everything we do.</span>
          </h2>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '24px',
          alignItems: 'stretch'
        }}>
          
          <Link href="/contact" className="card-aesthetic" style={{ textDecoration: 'none', color: 'var(--color-black)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Strategic Service</div>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <h3 className="font-bold text-black" style={{ fontSize: '28px', maxWidth: '80%', lineHeight: 1.1 }}>Brand Development <br/>& Management</h3>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
            
            <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)', marginBottom: '40px', flex: 1 }}>We build your identity from the ground up, ensuring every touchpoint communicates your purpose clearly and beautifully.</p>
            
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
            
            <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)', marginBottom: '40px', flex: 1 }}>Engaging content creation across platforms. We bring your vision to life through thoughtful multimedia strategies.</p>
            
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
            
            <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)', marginBottom: '40px', flex: 1 }}>Capturing your story visually. High-quality production for brands that care about their aesthetic.</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--color-black)', color: 'var(--color-white)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px', fontWeight: 'bold' }}>P</div>
                <div style={{ fontSize: '12px', fontWeight: 600 }}>Poise Media</div>
              </div>
              <div className="icon-button-round" style={{ width: '60px', borderRadius: '30px' }}>View</div>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}
