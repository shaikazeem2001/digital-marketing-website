import React from 'react';
import Link from 'next/link';

export default function Services() {
  return (
    <section id="services" className="section-dark" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '64px', alignItems: 'center' }}>
          
          {/* Left Column: Differentiator Title */}
          <div>
            <div className="eyebrow" style={{ marginBottom: '24px', color: 'var(--color-accent)' }}>● THE POISE DIFFERENCE</div>
            <h2 className="h2-section text-white" style={{ lineHeight: '1.1', fontSize: 'clamp(36px, 5vw, 56px)' }}>
              Everything your brand needs, <span style={{ color: 'var(--color-gray)' }}>under one roof.</span>
            </h2>
          </div>

          {/* Right Column: Explanatory Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p className="body-text" style={{ fontSize: '18px', color: '#ccc', lineHeight: 1.6 }}>
              Most creative agencies can build a website but can't shoot your brand assets. Most photography studios capture beautiful images but don't understand conversion copy or digital strategy. 
            </p>
            <p className="body-text" style={{ fontSize: '18px', color: '#ccc', lineHeight: 1.6 }}>
              We combine <strong style={{ color: 'var(--color-white)' }}>Brand Strategy</strong>, <strong style={{ color: 'var(--color-white)' }}>Multimedia Design</strong>, and <strong style={{ color: 'var(--color-white)' }}>Studio Production</strong> into a single, cohesive blueprint. No fragmented vendors, no communication gaps. 
            </p>
            <p className="body-text" style={{ fontSize: '18px', color: 'var(--color-accent)', fontWeight: 600 }}>
              One unified team. One singular vision. Let's work.
            </p>
            <div style={{ marginTop: '16px' }}>
              <Link href="/contact" className="pill-button light">Start Your Blueprint ↗</Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
