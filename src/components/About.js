import React from 'react';

export default function About() {
  return (
    <section id="about" className="section-dark">
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '120px' }}>
        
        {/* Eyebrow Headings Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px' }}>
          <div>
            <div className="eyebrow text-gray" style={{ marginBottom: '16px' }}>● OUR MISSION</div>
            <h3 className="h2-section text-white" style={{ fontSize: '32px' }}>With poise, we strive to enhance the presence of individuals and businesses through creative excellence.</h3>
          </div>
          <div>
            <div className="eyebrow text-gray" style={{ marginBottom: '16px' }}>● OUR VISION</div>
            <p className="body-text" style={{ color: '#ccc', fontSize: '20px' }}>
              We achieve this by delivering refined and intentional creative services—such as brand development, multimedia design, and photography—that showcase balance, clarity, and purpose. Reflecting poise in our process, we encourage individuals and businesses to present themselves with confidence, authenticity, and communicate their value through creativity and strategy.
            </p>
          </div>
          <div>
            <div className="eyebrow text-gray" style={{ marginBottom: '16px' }}>● OUR VALUES</div>
            <h3 className="h2-section text-white" style={{ fontSize: '32px' }}>
              Poise, Confidence, Resilience, Authenticity, Purpose
            </h3>
          </div>
        </div>

        {/* Founder Card */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="card-white card-hover" style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', maxWidth: '1000px', alignItems: 'center' }}>
            <div className="founder-pic" style={{ 
              flex: '1 1 300px', 
              height: '400px', 
              backgroundColor: 'var(--color-accent)', 
              borderRadius: '16px',
              backgroundImage: 'url(/founder.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center top'
            }}></div>
            <div style={{ flex: '2 1 400px' }}>
              <div className="eyebrow text-gray" style={{ marginBottom: '16px' }}>● OUR FOUNDER</div>
              <h3 className="font-bold text-black" style={{ fontSize: '32px', marginBottom: '8px', lineHeight: 1.1 }}>Alexys Carthen</h3>
              <p className="eyebrow text-gray" style={{ marginBottom: '24px' }}>Founder & Brand Specialist</p>
              
              <p className="body-text" style={{ marginBottom: '16px' }}>
                A leader, lifetime student, business architect, and philanthropist—might I add an athlete. Graduating with a Bachelor's in Business Administration (Management and Marketing) and a Master's in Business Analytics. My studies have given me a unique perspective on leadership, and my athletic career has shown me the importance of discipline and perseverance.
              </p>
              <p className="body-text" style={{ marginBottom: '16px' }}>
                Being a leader has taught me how important it is to show humility and have the willingness to learn. I consider myself a business architect because no matter the industry, I can give you a blueprint on how to elevate your business in just a few business days. I believe that to see success, you must first make noise in the community. I take joy in knowing that every obstacle and challenge I have faced and will face in life is not futile, but can be used to improve the lives of others.
              </p>
              <p className="body-text">
                I measure success not by money, but by the morality and success of those who come after me. In other words, I have done nothing if those whose lives I have impacted are not elevated. Lastly, let everything I do be done in excellence with all glory going to God.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
