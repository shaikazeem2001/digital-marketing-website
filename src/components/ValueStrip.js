import React from 'react';

export default function ValueStrip() {
  return (
    <div style={{
      backgroundColor: 'var(--color-dark)',
      color: 'var(--color-white)',
      padding: '24px 0',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      borderTop: '1px solid #333',
      borderBottom: '1px solid #333',
      marginTop: '60px' /* offset for hero card */
    }}>
      <div style={{
        display: 'inline-block',
        animation: 'marquee 20s linear infinite',
        fontSize: '14px',
        letterSpacing: '0.2em',
        fontWeight: 600,
      }}>
        {Array(10).fill('POISE | CONFIDENCE | RESILIENCE | AUTHENTICITY | PURPOSE | ').join('')}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
}
