'use client';
import React from 'react';
import Script from 'next/script';

const UPCOMING_EVENTS = [
  {
    id: 1,
    date: 'Oct 15, 2026 • 6:30 PM CST',
    title: 'Brand Alignment Masterclass',
    description: 'Learn the exact framework we use to align personal values with corporate marketing strategies. Live audit for selected participants.',
    type: 'Interactive Webinar'
  },
  {
    id: 2,
    date: 'Nov 08, 2026 • 2:00 PM CST',
    title: 'The Future of Digital Aesthetics Panel',
    description: 'A panel discussion featuring top-tier UX designers and brand architects on design minimalism and trust conversions in Web3/AI era.',
    type: 'Community Panel'
  }
];

const PAST_RECAPS = [
  {
    id: 1,
    title: 'Founders Round Table Q3 2026',
    date: 'July 24, 2026',
    recap: 'Hosted 25+ local founders to align business strategies and share blueprint breakthroughs. $5K raised for community entrepreneur programs.'
  },
  {
    id: 2,
    title: 'Local Brand Incubator Launch',
    date: 'May 12, 2026',
    recap: 'Selected 5 rising minority-owned brands for full identity package sponsorship. A total of 15 blueprint sessions were delivered.'
  }
];

const COMMUNITY_PHOTOS = [
  'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80'
];

export default function Community() {
  return (
    <>
      {/* Hero & Statement Panel */}
      <section id="community-hero" className="section-dark" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="eyebrow text-gray" style={{ marginBottom: '24px', justifyContent: 'center' }}>● POISE COMMUNITY</div>
          
          <h2 className="h2-section text-white" style={{ marginBottom: '40px', lineHeight: 1.2 }}>
            A Heart To Serve
          </h2>
          
          <p className="body-text" style={{ marginBottom: '24px', fontSize: '20px', color: '#ccc' }}>
            We believe that true success in business is inseparable from the health and morality of the community. For the Poise Media team, community isn't a marketing metric—it's our primary anchor.
          </p>
          <p className="body-text" style={{ marginBottom: '40px', fontSize: '20px', color: '#ccc' }}>
            We are dedicated to lifting others through workshops, panel discussions, and creative mentorship programs. THIS IS ABOUT SERVITUDE!
          </p>
          
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button 
              data-cal-link="poise-media/15min-call"
              className="pill-button"
              style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-black)' }}
            >
              Partner With Us ↗
            </button>
          </div>
        </div>
      </section>

      {/* Events and recaps section */}
      <section className="section-light" style={{ borderBottom: '1px solid var(--color-gray-light)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '64px' }}>
          
          {/* Upcoming events */}
          <div>
            <div className="eyebrow text-gray" style={{ marginBottom: '32px' }}>● UPCOMING EVENTS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {UPCOMING_EVENTS.map(event => (
                <div key={event.id} className="card-white" style={{ padding: '32px', border: '1px solid var(--color-gray-light)', boxShadow: 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{event.type}</span>
                    <span style={{ fontSize: '13px', color: 'var(--color-gray)' }}>{event.date}</span>
                  </div>
                  <h3 className="font-bold text-black" style={{ fontSize: '22px', marginBottom: '12px', lineHeight: 1.2 }}>{event.title}</h3>
                  <p style={{ fontSize: '14px', color: 'rgba(0,0,0,0.6)', marginBottom: '24px', lineHeight: 1.5 }}>{event.description}</p>
                  <button 
                    data-cal-link="poise-media/15min-call" 
                    className="pill-button"
                    style={{ fontSize: '13px', padding: '12px 24px' }}
                  >
                    RSVP & Reserve Seat ↗
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Past Event Recaps */}
          <div>
            <div className="eyebrow text-gray" style={{ marginBottom: '32px' }}>● PAST EVENT RECAPS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {PAST_RECAPS.map(recap => (
                <div key={recap.id} style={{ padding: '8px 0 24px', borderBottom: '1px solid var(--color-gray-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h3 className="font-bold text-black" style={{ fontSize: '20px', lineHeight: 1.2 }}>{recap.title}</h3>
                    <span style={{ fontSize: '13px', color: 'var(--color-gray)' }}>{recap.date}</span>
                  </div>
                  <p style={{ fontSize: '15px', color: 'rgba(0,0,0,0.6)', lineHeight: 1.6 }}>{recap.recap}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Community Photo Gallery Grid */}
      <section className="section-dark" style={{ backgroundColor: '#090909', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div className="eyebrow text-gray" style={{ marginBottom: '24px', justifyContent: 'center' }}>● COMMUNITY REELS</div>
            <h2 className="h2-section text-white">Servitude in Action</h2>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '24px' 
          }}>
            {COMMUNITY_PHOTOS.map((src, i) => (
              <div 
                key={i} 
                style={{ 
                  height: '320px', 
                  borderRadius: 'var(--radius-card)', 
                  overflow: 'hidden', 
                  backgroundImage: `url(${src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  transition: 'transform 0.4s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* Cal.com setup script */}
      <Script id="cal-setup" strategy="lazyOnload">
        {`
          (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; typeof namespace === "string" ? (cal.ns[namespace] = api) && p(api, ar) : p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
          Cal("init", {origin:"https://cal.com"});
          Cal("ui", {"styles":{"branding":{"brandColor":"#C3A99D"}},"hideEventTypeDetails":false,"layout":"month_view"});
        `}
      </Script>
    </>
  );
}

