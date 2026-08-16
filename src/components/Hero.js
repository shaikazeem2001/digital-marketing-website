'use client';
import React from 'react';
import Link from 'next/link';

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
    <section className="section-light relative" style={{ paddingTop: '180px', paddingBottom: '160px', overflow: 'hidden', zIndex: 1 }}>
      
      {/* Background Image with Dim Overlay */}
      <div className="bg-container">
        <div className="bg-image" style={{ 
          backgroundImage: "url('/homehero.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: -2,
          opacity: 0.8
        }}></div>
        <div className="bg-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(243, 242, 240, 0.85)', /* Dim overlay to not collide with text */
          backdropFilter: 'blur(4px)',
          zIndex: -1
        }}></div>
      </div>

      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <h1 className="h1-hero text-black" style={{ maxWidth: '1000px', marginBottom: '32px', position: 'relative' }}>
          <HoverText text="Intentional Creative Services for Individuals and Businesses" />
        </h1>
        <p className="subhead" style={{ maxWidth: '600px', marginBottom: '80px', position: 'relative' }}>
          Ambition does not pair well with uncertainty. <br/>
          Your <span className="font-bold text-black">VISION</span>, 
          Your <span className="font-bold text-black">PURPOSE</span>, 
          Your <span className="font-bold text-black">BRAND</span>... let's work.
        </p>

      </div>
    </section>
  );
}
