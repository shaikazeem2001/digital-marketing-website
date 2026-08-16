import React from 'react';
import Script from 'next/script';

export default function Community() {
  return (
    <>
      <section id="community" className="section-dark">
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="eyebrow text-gray" style={{ marginBottom: '24px', justifyContent: 'center' }}>● POISE COMMUNITY</div>
          
          {/* Statement Block */}
          <h2 className="h2-section text-white" style={{ marginBottom: '40px', lineHeight: 1.2 }}>
            A Heart To Serve
          </h2>
          
          <p className="body-text" style={{ marginBottom: '24px', fontSize: '20px' }}>
            As we stated before, we believe that success comes when you make noise in the community. Let's not get it twisted, our team TRULY has a heart to serve the community.
          </p>
          <p className="body-text" style={{ marginBottom: '24px', fontSize: '20px' }}>
            Our mission is to give back to the community. THIS IS ABOUT SERVITUDE!
          </p>
          <p className="body-text" style={{ marginBottom: '48px', fontSize: '20px' }}>
            If you are interested in getting involved, click the "Let's Chat" button so that we can schedule a call!<br/><br/>
            Details about events will be shared on this page.
          </p>
          
          {/* Cal.com Embed Placeholders */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button 
              data-cal-link="poise-media/15min-call"
              className="pill-button"
              style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-black)' }}
            >
              Let's Chat ↗
            </button>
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
