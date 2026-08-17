'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export default function Contact() {
  const containerRef = useRef(null);
  
  const [leadStatus, setLeadStatus] = useState('idle'); // idle, sending, success, error
  const [generalStatus, setGeneralStatus] = useState('idle');

  useEffect(() => {
    // GSAP entrance animations
    const ctx = gsap.context(() => {
      gsap.fromTo('.anim-slide-up', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const inputStyle = {
    width: '100%',
    padding: '16px 24px',
    borderRadius: '12px',
    border: '1px solid var(--color-gray-light)',
    backgroundColor: '#FAFAFA',
    fontFamily: 'var(--font-body)',
    fontSize: '16px',
    marginBottom: '20px',
    transition: 'all 0.3s ease'
  };

  const handleSubmit = async (e, formType) => {
    e.preventDefault();
    const isLead = formType === 'lead';
    const setStatus = isLead ? setLeadStatus : setGeneralStatus;
    
    setStatus('sending');
    const formData = new FormData(e.target);
    const data = { formType };
    formData.forEach((value, key) => (data[key] = value));

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus('success');
        e.target.reset();
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const renderStatus = (status) => {
    if (status === 'sending') return <p style={{ color: 'var(--color-gray)', marginTop: '16px' }}>Sending message...</p>;
    if (status === 'success') return <p style={{ color: 'green', marginTop: '16px', fontWeight: 'bold' }}>Message sent successfully! We will be in touch soon.</p>;
    if (status === 'error') return <p style={{ color: 'red', marginTop: '16px' }}>Failed to send message. Please try again later.</p>;
    return null;
  };

  return (
    <section id="contact" className="section-light" ref={containerRef}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '64px' }}>
        
        {/* Lead Form */}
        <div className="card-white card-hover anim-slide-up" style={{ border: '1px solid var(--color-gray-light)', boxShadow: 'none' }}>
          <div className="eyebrow text-gray" style={{ marginBottom: '16px' }}>● PROJECT INQUIRY</div>
          <h3 className="font-bold text-black" style={{ fontSize: '32px', marginBottom: '8px' }}>Let's Build Your Blueprint</h3>
          <p className="body-text" style={{ marginBottom: '32px' }}>Fill out the form below to inquire about our services.</p>
          
          <form onSubmit={(e) => handleSubmit(e, 'lead')}>
            <input type="text" name="name" placeholder="Your Name" style={inputStyle} required />
            <input type="email" name="email" placeholder="Your Email" style={inputStyle} required />
            <select name="service" style={inputStyle} defaultValue="" required>
              <option value="" disabled>Select a Service</option>
              <option value="Brand Development & Management">Brand Development & Management</option>
              <option value="Multimedia">Multimedia</option>
              <option value="Photography & Videography">Photography & Videography</option>
              <option value="Other Inquiry">Other Inquiry</option>
            </select>
            <textarea name="message" placeholder="Tell us about your brand" style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }} required></textarea>
            
            <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '24px', fontSize: '14px', color: 'var(--color-gray)' }}>
              <input type="checkbox" style={{ marginTop: '4px' }} required />
              <span>I consent to having Poise Media & Co. collect my details via this form in accordance with the <Link href="/privacy-policy" target="_blank" style={{ textDecoration: 'underline', color: 'var(--color-black)' }}>Privacy Policy</Link>.</span>
            </label>
            
            <button type="submit" className="pill-button" style={{ width: '100%', justifyContent: 'center' }} disabled={leadStatus === 'sending'}>
              {leadStatus === 'sending' ? 'Sending...' : 'Submit Inquiry ↗'}
            </button>
            {renderStatus(leadStatus)}
          </form>
        </div>

        {/* General Contact Form */}
        <div className="anim-slide-up">
          <div className="eyebrow text-gray" style={{ marginBottom: '16px' }}>● GENERAL CONTACT</div>
          <h3 className="font-bold text-black" style={{ fontSize: '48px', marginBottom: '24px', lineHeight: 1.1 }}>Have a general question?</h3>
          <p className="body-text" style={{ marginBottom: '40px' }}>We'd love to hear from you. Send us a message and we'll get back to you shortly.</p>
          
          <form onSubmit={(e) => handleSubmit(e, 'general')}>
            <input type="text" name="name" placeholder="Your Name" style={inputStyle} required />
            <input type="email" name="email" placeholder="Your Email" style={inputStyle} required />
            <textarea name="message" placeholder="Your Message" style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }} required></textarea>
            
            <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '24px', fontSize: '14px', color: 'var(--color-gray)' }}>
              <input type="checkbox" style={{ marginTop: '4px' }} required />
              <span>I consent to having Poise Media & Co. collect my details in accordance with the <Link href="/privacy-policy" target="_blank" style={{ textDecoration: 'underline', color: 'var(--color-black)' }}>Privacy Policy</Link>.</span>
            </label>
            
            <button type="submit" className="pill-button" style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-black)' }} disabled={generalStatus === 'sending'}>
              {generalStatus === 'sending' ? 'Sending...' : 'Send Message ↗'}
            </button>
            {renderStatus(generalStatus)}
          </form>
        </div>

      </div>
    </section>
  );
}
