'use client';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const bgGlow1 = useRef(null);
  const bgGlow2 = useRef(null);

  useEffect(() => {
    // Lock scrolling
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.inOut',
            onComplete: () => {
              setIsLoading(false);
              document.body.style.overflow = 'auto'; // Unlock scrolling
            }
          });
        }
      });

      // Animate the white wave fill from bottom to top
      tl.fromTo(textRef.current, 
        { backgroundPosition: '0px 200%' },
        { backgroundPosition: '100vw -50%', duration: 2, ease: 'power2.inOut' }
      );

      // Subtle background glow movement
      gsap.to(bgGlow1.current, { x: 100, y: -50, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: 1 });
      gsap.to(bgGlow2.current, { x: -100, y: 50, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: 1 });
      
    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!isLoading) return null;

  // SVG wave for the liquid fill
  const waveSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="2000" viewBox="0 0 1000 2000"><path fill="%23ffffff" d="M0,100 Q250,20 500,100 T1000,100 L1000,2000 L0,2000 Z"/></svg>`;

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#0a0a0a',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Enhanced Background Graphics */}
      <div 
        ref={bgGlow1}
        style={{
          position: 'absolute',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, rgba(160,50,50,0.15) 0%, transparent 70%)',
          top: '-10%',
          left: '-10%',
          filter: 'blur(60px)',
        }}
      />
      <div 
        ref={bgGlow2}
        style={{
          position: 'absolute',
          width: '60vw',
          height: '60vw',
          background: 'radial-gradient(circle, rgba(200,200,200,0.08) 0%, transparent 70%)',
          bottom: '-20%',
          right: '-10%',
          filter: 'blur(80px)',
        }}
      />

      {/* Wave Fill Text */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <h1 
          ref={textRef}
          style={{
            fontSize: 'clamp(40px, 8vw, 120px)', 
            fontWeight: '900', 
            letterSpacing: '-0.02em', 
            lineHeight: 1,
            margin: 0,
            color: 'transparent',
            backgroundColor: 'var(--color-accent, red)', // Fallback base color
            backgroundImage: `url('${waveSvg}')`,
            backgroundRepeat: 'repeat-x',
            backgroundSize: '200% 400%', // Make wave large enough
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          POISE MEDIA
        </h1>
      </div>
    </div>
  );
}
