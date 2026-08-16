'use client';
import React from 'react';
import Link from 'next/link';

const TIERS = [
  {
    id: 'foundation',
    name: 'The Foundation',
    tier: 'Tier 1',
    audience: 'For solopreneurs and first-time brand builders',
    deliverables: [
      'Brand Strategy Session',
      'Primary Logo & Wordmark',
      'Color Palette & Typography',
      'Brand Guidelines (Mini)',
      '1 Social Media Template'
    ]
  },
  {
    id: 'blueprint',
    name: 'The Blueprint',
    tier: 'Tier 2 (Most Popular)',
    audience: 'For growing small businesses',
    popular: true,
    deliverables: [
      'Everything in The Foundation',
      'Full Brand Identity System',
      'Custom Pattern or Texture',
      'Comprehensive Brand Guidelines',
      '3 Social Media Templates',
      'Basic Website Strategy'
    ]
  },
  {
    id: 'elevation',
    name: 'The Elevation',
    tier: 'Tier 3',
    audience: 'For startups ready for full brand ecosystem',
    deliverables: [
      'Everything in The Blueprint',
      'Custom Website Design & Dev',
      'Content Strategy & Direction',
      'Brand Collateral',
      'Launch Campaign Strategy'
    ]
  }
];

export default function Pricing() {
  return (
    <section id="programs" className="section-light">
      <div className="container" style={{ maxWidth: '1200px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 className="h2-section text-black mb-4">Choose Your Blueprint</h2>
          <p className="body-text" style={{ maxWidth: '800px', margin: '0 auto 16px' }}>
            We have your best interest at heart. Select the package that aligns with your brand goals. Not sure where to start? Book a free 20-min Brand Discovery Call — no commitment.
          </p>
          <p className="body-text" style={{ maxWidth: '800px', margin: '0 auto' }}>
            Prefer a customizable experience? Fill out the form on the "Contact Us" page and we will reach out to you!
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '24px',
          alignItems: 'stretch'
        }}>
          {TIERS.map(tier => (
            <Link href="/contact" key={tier.id} className="card-aesthetic" style={{ textDecoration: 'none', color: 'var(--color-black)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>{tier.tier}</div>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <h3 className="font-bold text-black" style={{ fontSize: '32px', maxWidth: '80%', lineHeight: 1.1 }}>{tier.name}</h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </div>
              
              <div style={{ flex: 1, marginBottom: '40px' }}>
                <p className="body-text" style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)', marginBottom: '24px', fontWeight: 600 }}>{tier.audience}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', color: 'rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {tier.deliverables.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <span style={{ color: 'var(--color-black)' }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--color-black)', color: 'var(--color-white)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px', fontWeight: 'bold' }}>P</div>
                  <div style={{ fontSize: '12px', fontWeight: 600 }}>Poise Media</div>
                </div>
                <div className="icon-button-round" style={{ width: '60px', borderRadius: '30px' }}>View</div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
