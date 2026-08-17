'use client';
import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <div className="apple-navbar-wrapper">
      <header className="apple-navbar">
        <div className="apple-nav-left">
          <div className="apple-menu-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
            MENU
          </div>
          <nav className="apple-nav-links">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/community">Community</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>

        <div className="apple-nav-center">
          <Link href="/" className="logo">POISE MEDIA</Link>
        </div>

        <div className="apple-nav-right">
          <Link href="/contact" className="cta-btn">Get Started</Link>
        </div>
      </header>
    </div>
  );
}
