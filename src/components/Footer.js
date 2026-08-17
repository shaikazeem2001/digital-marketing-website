import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--color-black)', color: 'var(--color-white)', paddingTop: '120px', paddingBottom: '40px' }}>
      <div className="container">
        
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '64px', marginBottom: '80px' }}>
          {/* Logo / Brand */}
          <div style={{ flex: '1 1 300px' }}>
            <Link href="/" style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: 'clamp(40px, 8vw, 120px)', 
              fontWeight: 800, 
              letterSpacing: '-0.04em',
              lineHeight: 0.9,
              marginBottom: '24px',
              display: 'block'
            }}>
              POISE MEDIA
            </Link>
            <p className="body-text" style={{ color: 'var(--color-gray)', maxWidth: '300px' }}>
              Intentional Creative Services for Individuals and Businesses.
            </p>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', gap: '80px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gray)', marginBottom: '8px' }}>Navigation</h4>
              <Link href="/about" style={{ fontSize: '16px', fontWeight: 500 }}>About</Link>
              <Link href="/services" style={{ fontSize: '16px', fontWeight: 500 }}>Services</Link>
              <Link href="/services#programs" style={{ fontSize: '16px', fontWeight: 500 }}>Programs</Link>
              <Link href="/community" style={{ fontSize: '16px', fontWeight: 500 }}>Community</Link>
              <Link href="/insights" style={{ fontSize: '16px', fontWeight: 500 }}>Insights</Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gray)', marginBottom: '8px' }}>Connect</h4>
              <a href="mailto:hello@poisemediaco.com" style={{ fontSize: '16px', fontWeight: 500 }}>Email</a>
              <a href="#" style={{ fontSize: '16px', fontWeight: 500 }}>Instagram</a>
              <a href="#" style={{ fontSize: '16px', fontWeight: 500 }}>LinkedIn</a>
              <a href="#" style={{ fontSize: '16px', fontWeight: 500 }}>Facebook</a>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gray)', marginBottom: '8px' }}>Action</h4>
              <Link href="/contact" style={{ fontSize: '16px', fontWeight: 500 }}>Contact Us</Link>
              <Link href="#" style={{ fontSize: '16px', fontWeight: 500 }}>Join the Team</Link>
              <Link href="#" style={{ fontSize: '16px', fontWeight: 500 }}>Leave us a Review</Link>
            </div>
          </div>
        </div>

        {/* Giant wordmark moment */}
        <div style={{
          fontSize: 'clamp(80px, 18vw, 240px)',
          fontWeight: 900,
          textAlign: 'center',
          letterSpacing: '-0.06em',
          color: 'rgba(255, 255, 255, 0.035)',
          lineHeight: 0.8,
          pointerEvents: 'none',
          marginTop: '64px',
          marginBottom: '24px',
          fontFamily: 'var(--font-heading)',
          textTransform: 'uppercase',
          userSelect: 'none'
        }}>
          POISE
        </div>

        {/* Bottom Bar */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap',
          gap: '16px',
          borderTop: '1px solid #333', 
          paddingTop: '32px',
          fontSize: '14px',
          color: 'var(--color-gray)'
        }}>
          <div>
            &copy; {new Date().getFullYear()} Poise Media & Co. All rights reserved. &nbsp;|&nbsp;&nbsp;
            <Link href="/privacy-policy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>
          </div>
          <a href="#" style={{ textDecoration: 'underline' }}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

