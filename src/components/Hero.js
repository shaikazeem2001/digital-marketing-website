'use client';
import React from 'react';

const HoverText = ({ text }) => {
  return (
    <span className="hover-text-container" style={{ display: 'inline-block' }}>
      {text.split(' ').map((word, wordIndex) => (
        <span key={wordIndex} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
          {word.split('').map((char, charIndex) => (
            <span key={charIndex} className="hover-char">
              {char}
            </span>
          ))}
          {wordIndex < text.split(' ').length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
};

export default function Hero() {
  return (
    <section className="section-light relative" style={{ paddingTop: '180px', paddingBottom: '160px', overflow: 'visible', zIndex: 1 }}>
      
      {/* Interactive Vector SVG Worms Background */}
      <div className="bg-container" style={{ 
        position: 'absolute', 
        top: '-20px', 
        left: '-20px', 
        right: '-20px', 
        bottom: '-20px', 
        zIndex: -2, 
        overflow: 'hidden',
        transform: 'scale(1.04)' /* zoom in slightly to hide cut-off lines */
      }}>
        <div className="bg-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(243, 242, 240, 0.82)',
          backdropFilter: 'blur(3px)',
          zIndex: -2
        }}></div>
        <svg 
          viewBox="0 0 1440 800" 
          preserveAspectRatio="xMidYMid slice" 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            pointerEvents: 'none',
            zIndex: -1
          }}
        >
          <path className="bg-worm-path" d="M 120,60 Q 80,180 180,240 T 160,420" />
          <path className="bg-worm-path" d="M 380,80 Q 450,220 320,360 T 420,550" />
          <path className="bg-worm-path" d="M 980,100 Q 900,260 1020,400 T 920,600" />
          <path className="bg-worm-path" d="M 1250,80 Q 1320,200 1220,320 T 1320,520" />
          <path className="bg-worm-path" d="M 50,450 Q 100,520 60,650 T 120,780" />
          <path className="bg-worm-path" d="M 520,700 Q 720,600 920,700" />
          <path className="bg-worm-path" d="M 680,60 Q 750,180 620,260" />
          <path className="bg-worm-path" d="M 1150,650 Q 1280,580 1200,750" />
          <path className="bg-worm-path" d="M 650,420 Q 780,350 720,490" />
          <path className="bg-worm-path" d="M 220,50 Q 250,150 200,300" />
          <path className="bg-worm-path" d="M 280,680 Q 220,750 350,780" />
          <path className="bg-worm-path" d="M 1080,40 Q 1150,120 1090,220" />
          {/* New Additional Worm Paths to Increase Density */}
          <path className="bg-worm-path" d="M 280,380 Q 200,450 300,520" />
          <path className="bg-worm-path" d="M 850,550 Q 800,680 900,750" />
          <path className="bg-worm-path" d="M 580,250 Q 640,320 590,410" />
          <path className="bg-worm-path" d="M 1350,300 L 1380,450" />
          <path className="bg-worm-path" d="M 80,250 Q 30,180 60,80" />
          <path className="bg-worm-path" d="M 880,50 Q 850,150 920,250" />
        </svg>
      </div>

      <div className="container" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        textAlign: 'center', 
        marginBottom: '40px',
        pointerEvents: 'none' /* allows pointer events to pass through to background SVG */
      }}>
        <h1 className="h1-hero text-black" style={{ 
          maxWidth: '1000px', 
          marginBottom: '32px', 
          position: 'relative',
          pointerEvents: 'auto' /* re-enable hover events for text characters */
        }}>
          <HoverText text="Intentional Creative Services for Individuals and Businesses" />
        </h1>
        <p className="subhead" style={{ maxWidth: '600px', marginBottom: '150px', position: 'relative' }}>
          Ambition does not pair well with uncertainty. <br/>
          Your <span className="font-bold text-black">VISION</span>, 
          Your <span className="font-bold text-black">PURPOSE</span>, 
          Your <span className="font-bold text-black">BRAND</span>... let's work.
        </p>
      </div>

      {/* Floating / Overlapping Trust Card */}
      <div className="container overlap-card-wrapper" style={{ maxWidth: '960px', pointerEvents: 'none' }}>
        <div className="overlap-card" style={{ padding: '32px 40px', pointerEvents: 'auto' /* re-enable pointer events for interactive card content */ }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', position: 'relative', zIndex: 1 }}>
            
            {/* Top row: Avatar stack + introduction */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div className="avatar-stack">
                  <div className="avatar-stack-item" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80')" }}></div>
                  <div className="avatar-stack-item" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80')" }}></div>
                  <div className="avatar-stack-item" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80')" }}></div>
                  <div className="avatar-stack-item" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80')" }}></div>
                </div>
                <div className="avatar-stack-label">Trusted by 50+ founders & visionaries</div>
              </div>
              <div className="eyebrow text-gray">● CREATIVE AUTHORITY</div>
            </div>

            {/* Middle row: Stats Grid */}
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">$1.5M+</span>
                <span className="stat-label">Client Revenue Generated</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3+</span>
                <span className="stat-label">Industry Design Awards</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">60+</span>
                <span className="stat-label">Blueprints Implemented</span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

