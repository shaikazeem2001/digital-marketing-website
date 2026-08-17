import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimateIn from '@/components/AnimateIn';
import Link from 'next/link';

export const metadata = {
  title: "Insights & Resources | Poise Media & Co.",
  description: "Read our latest perspectives on brand strategy, minimalist UX design, conversion optimization, and community leadership."
};

const POSTS = [
  {
    id: 1,
    category: 'Brand Strategy',
    readTime: '5 min read',
    title: 'The Architecture of Brand Identity',
    excerpt: 'Why a logo is only 10% of your business foundation, and how to construct the other 90% through brand alignment, values, and narrative.',
    date: 'Aug 12, 2026'
  },
  {
    id: 2,
    category: 'Design Systems',
    readTime: '4 min read',
    title: 'Designing for High-End Conversion',
    excerpt: 'How minimalist layouts, consistent typography scales, and subtle micro-interactions establish the trust signals needed to convert first-time visitors.',
    date: 'Jul 28, 2026'
  },
  {
    id: 3,
    category: 'Leadership & Community',
    readTime: '6 min read',
    title: 'Servitude as a Modern Business Engine',
    excerpt: 'Reframing success not by profit margins, but by morality and community impact. Why humility and giving back is a core strategy.',
    date: 'Jun 15, 2026'
  }
];

export default function Insights() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px' }}>
        <AnimateIn>
          <section className="section-light" style={{ borderBottom: '1px solid var(--color-gray-light)' }}>
            <div className="container">
              
              {/* Header Title */}
              <div style={{ marginBottom: '64px', maxWidth: '800px' }}>
                <div className="eyebrow text-gray" style={{ marginBottom: '24px' }}>● RESOURCES & PERSPECTIVES</div>
                <h1 className="h2-section text-black" style={{ fontSize: '48px', lineHeight: 1.1 }}>
                  Marketing Insights & Brand Strategies
                </h1>
                <p className="body-text" style={{ fontSize: '18px', marginTop: '16px' }}>
                  Actionable blueprints, expert opinions, and cultural reflections on design, business architecture, and community servitude.
                </p>
              </div>

              {/* Insights List Grid */}
              <div className="insights-grid">
                {POSTS.map(post => (
                  <article key={post.id} className="insight-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px' }}>
                      <span>{post.category}</span>
                      <span style={{ color: 'var(--color-gray)' }}>{post.readTime}</span>
                    </div>
                    
                    <h2 className="font-bold text-black" style={{ fontSize: '24px', marginBottom: '16px', lineHeight: 1.2 }}>
                      {post.title}
                    </h2>
                    
                    <p className="body-text" style={{ fontSize: '14px', color: 'rgba(0,0,0,0.6)', marginBottom: '32px', flex: 1, lineHeight: 1.6 }}>
                      {post.excerpt}
                    </p>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--color-gray-light)' }}>
                      <span style={{ fontSize: '13px', color: 'var(--color-gray)' }}>{post.date}</span>
                      <span className="font-bold text-black" style={{ fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        Read Article <span style={{ transition: 'transform 0.2s' }}>→</span>
                      </span>
                    </div>
                  </article>
                ))}
              </div>

            </div>
          </section>
        </AnimateIn>
      </main>
      <Footer />
    </>
  );
}
