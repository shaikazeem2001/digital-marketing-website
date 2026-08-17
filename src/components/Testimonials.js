'use client';
import React from 'react';

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Working with Poise Media was a game-changer for Aura Apothecary. Alexys and the team didn't just design a logo; they helped us excavate our brand's soul. The brand development guidelines they provided gave us the confidence to launch our clean skincare line, resulting in an immediate market presence.",
    author: "Elena Rostova",
    title: "Founder & CEO",
    company: "Aura Apothecary",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 2,
    quote: "As a growing small business, we were uncertain about how to scale our message. Poise Media designed a comprehensive brand identity that resonated deeply with our target audience. The layout choices and digital blueprints they delivered built a solid foundation that raised our conversion rates by 40%.",
    author: "Marcus Chen",
    title: "Managing Partner",
    company: "Zenith Capital",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 3,
    quote: "Our wearable product launch required high-impact motion assets and multimedia campaigns. The creative direction Poise Media provided was outstanding. They are disciplined, humble, and execute with absolute excellence. The social proof speaks for itself.",
    author: "Sarah Jenkins",
    title: "Chief Product Officer",
    company: "Pulse Wearables",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-dark" style={{ backgroundColor: '#090909', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="eyebrow text-gray" style={{ marginBottom: '24px', justifyContent: 'center' }}>● TESTIMONIALS</div>
          <h2 className="h2-section text-white" style={{ lineHeight: '1.2' }}>
            Trusted by Builders and Visionaries
          </h2>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '32px'
        }}>
          {TESTIMONIALS.map(t => (
            <div key={t.id} style={{ 
              backgroundColor: '#121212', 
              borderRadius: 'var(--radius-card)', 
              padding: '40px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.3s ease, border-color 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = 'var(--color-accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
            }}
            >
              <div style={{ marginBottom: '32px' }}>
                {/* 5 Stars Rating */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', color: 'var(--color-accent)' }}>
                  {Array(5).fill(0).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
                  ))}
                </div>
                <p style={{ fontSize: '16px', lineHeight: '1.6', color: 'rgba(255,255,255,0.85)', fontStyle: 'italic' }}>
                  "{t.quote}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: 'auto' }}>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '50%', 
                  backgroundImage: `url(${t.avatar})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  border: '2px solid rgba(255, 255, 255, 0.1)'
                }}></div>
                <div>
                  <h4 className="font-bold text-white" style={{ fontSize: '16px', margin: 0 }}>{t.author}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--color-gray)', margin: 0 }}>{t.title}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
