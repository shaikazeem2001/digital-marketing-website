'use client';
import React, { useState } from 'react';
import Link from 'next/link';

const TIERS = [
  {
    id: 'foundation',
    name: 'The Foundation',
    tier: 'Tier 1',
    audience: 'For solopreneurs and first-time brand builders seeking a basic but robust entry system.',
    deliverables: [
      'Brand Strategy Session (90 mins)',
      'Primary Logo & Wordmark Set',
      'Curated Color Palette & Typography System',
      'Mini Brand Style Guidelines PDF',
      '1 Custom Social Media Template'
    ]
  },
  {
    id: 'blueprint',
    name: 'The Blueprint',
    tier: 'Tier 2 (Most Popular)',
    audience: 'For growing small businesses needing a fully articulated, comprehensive brand voice.',
    popular: true,
    deliverables: [
      'Everything in The Foundation blueprint',
      'Full Identity System (Secondary marks & Sub-logos)',
      'Custom Brand Pattern or Design Texture',
      'Comprehensive Brand Guidelines Book',
      '3 Social Media Templates',
      'Basic Landing Page Strategy'
    ]
  },
  {
    id: 'elevation',
    name: 'The Elevation',
    tier: 'Tier 3',
    audience: 'For established startups ready to deploy a complete, high-end ecosystem.',
    deliverables: [
      'Everything in The Blueprint system',
      'Custom Website Design & Development (up to 5 pages)',
      'Content Strategy & Visual Art Direction',
      'Brand Print Collateral (Business cards or Stationary)',
      'Product Launch Campaign Strategy'
    ]
  }
];

export default function Pricing() {
  const [activeTier, setActiveTier] = useState('blueprint');

  const toggleTier = (id) => {
    setActiveTier(activeTier === id ? '' : id);
  };

  return (
    <section id="programs" className="section-light" style={{ borderBottom: '1px solid var(--color-gray-light)' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="eyebrow text-gray" style={{ marginBottom: '24px', justifyContent: 'center' }}>● PROGRAM BLUEPRINTS</div>
          <h2 className="h2-section text-black mb-4">Choose Your Blueprint</h2>
          <p className="body-text" style={{ maxWidth: '800px', margin: '0 auto 16px', fontSize: '18px' }}>
            We have your best interest at heart. Select the package that aligns with your brand goals. Not sure where to start? Book a free 20-min Brand Discovery Call.
          </p>
          <p className="body-text" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '15px' }}>
            Prefer a customizable experience? Fill out the form on the "Contact Us" page and we will reach out to you!
          </p>
        </div>

        {/* Numbered Accordion Container */}
        <div className="accordion-container">
          {TIERS.map((tier, index) => {
            const isActive = activeTier === tier.id;
            return (
              <div key={tier.id} className={`accordion-item ${isActive ? 'active' : ''}`}>
                
                {/* Header Trigger */}
                <button 
                  className="accordion-trigger" 
                  onClick={() => toggleTier(tier.id)}
                  aria-expanded={isActive}
                  aria-controls={`panel-${tier.id}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                    <span className="accordion-number">0{index + 1}</span>
                    <span className="accordion-title">
                      {tier.name}
                      {tier.popular && (
                        <span style={{ 
                          fontSize: '11px', 
                          backgroundColor: 'var(--color-accent)', 
                          color: 'var(--color-black)', 
                          padding: '4px 10px', 
                          borderRadius: '9999px',
                          marginLeft: '12px',
                          display: 'inline-block',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          verticalAlign: 'middle'
                        }}>
                          Popular
                        </span>
                      )}
                    </span>
                  </div>
                  <span style={{ marginRight: '24px', fontSize: '13px', fontWeight: 600, opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                    {tier.tier.split(' ')[0]} {tier.tier.split(' ')[1]}
                  </span>
                  <span className="accordion-icon">+</span>
                </button>

                {/* Content Panel */}
                <div 
                  id={`panel-${tier.id}`} 
                  className="accordion-content"
                  style={{ display: isActive ? 'block' : 'none' }} // Fallback check to ensure toggle renders properly
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', paddingTop: '20px' }}>
                    <div>
                      <p style={{ fontSize: '18px', lineHeight: 1.4, fontWeight: 500, color: 'rgba(0,0,0,0.8)', marginBottom: '32px' }}>
                        {tier.audience}
                      </p>
                      <Link href="/contact" className="pill-button" style={{ fontSize: '14px', padding: '14px 28px' }}>
                        Select Blueprint ↗
                      </Link>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gray)', marginBottom: '16px', fontWeight: 700 }}>
                        Deliverables Included
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {tier.deliverables.map((item, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '14px', lineHeight: 1.4 }}>
                            <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>✓</span>
                            <span style={{ color: 'rgba(0,0,0,0.7)' }}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

