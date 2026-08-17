import React from 'react';

const SERVICE_PILLARS = [
  {
    id: 'brand',
    title: 'Brand Development & Management',
    category: 'Strategic Service',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
    description: 'Putting emphasis on "Development", we take the holistic approach by gaining an understanding of who you are, what you value most, and what kind of person you strive to be. We believe that in order to have success in your brand or business, you must first have an idea of who you are. We then will discuss your vision to help you build a foundation and make your dream a reality. Solid foundation, Solid System.',
    tags: ['Brand Strategy', 'Logo & Identity', 'Brand Guidelines']
  },
  {
    id: 'multimedia',
    title: 'Multimedia Design',
    category: 'Creative Service',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    description: 'Maybe you have your brand, but are searching for a new look. We offer a variety of media services such as website development and graphic design (flyers, business cards, etc.). Curious if we can help you achieve your vision? No sense in wondering, you have been thinking about this idea long enough... Contact us!',
    tags: ['Web Development', 'Graphic Design', 'Creative Blueprints']
  },
  {
    id: 'photography',
    title: 'Photography & Videography',
    category: 'Production Service',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    description: 'Specializing in Business Portraits, we help enhance the presence of individuals and business owners. Our goal is to give you a boost of confidence that can be carried over to your business ventures. We also offer group rates and corporate package deals for you and your colleagues! ONE SUCCESS, MANY HANDS.',
    tags: ['Business Portraits', 'Corporate Package Deals', 'Art Direction']
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-dark" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        {/* Title Block */}
        <div style={{ marginBottom: '80px', maxWidth: '800px' }}>
          <div className="eyebrow" style={{ marginBottom: '24px', color: 'var(--color-accent)' }}>● OUR CORE PILLARS</div>
          <h2 className="h2-section text-white" style={{ lineHeight: '1.2' }}>
            A complete studio: photo, marketing, and web build under one roof.
          </h2>
        </div>

        {/* Pillars Grid */}
        <div className="portfolio-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {SERVICE_PILLARS.map(pillar => (
            <div key={pillar.id} className="portfolio-card">
              <div 
                className="portfolio-image" 
                style={{ backgroundImage: `url(${pillar.image})` }}
              ></div>
              <div className="portfolio-details">
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-accent)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {pillar.category}
                </div>
                <h3 className="font-bold text-white" style={{ fontSize: '26px', marginBottom: '16px', lineHeight: 1.1 }}>
                  {pillar.title}
                </h3>
                <p className="body-text" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', marginBottom: '32px', flex: 1, lineHeight: 1.6 }}>
                  {pillar.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: 'auto' }}>
                  {pillar.tags.map((tag, i) => (
                    <span key={i} style={{ 
                      fontSize: '11px', 
                      fontWeight: 600, 
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.5)', 
                      border: '1px solid rgba(255,255,255,0.15)', 
                      padding: '4px 10px', 
                      borderRadius: '9999px' 
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

