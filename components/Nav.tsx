'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Solar & Batteries', href: '/solar-batteries' },
  { label: 'Heat Pumps', href: '/heat-pumps' },
  { label: 'EV Chargers', href: '/ev-chargers' },
  { label: 'Air Con', href: '/air-conditioning' },
  { label: 'Tesla Powerwall 3', href: '/tesla-powerwall-3' },
  { label: 'About', href: '/about' },
  { label: 'Reviews', href: '/reviews' },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change / resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700&display=swap');

        .nav-link {
          font-family: 'Urbanist', sans-serif;
          font-weight: 500;
          font-size: 0.875rem;
          color: rgba(255,255,255,0.85);
          text-decoration: none;
          letter-spacing: 0.01em;
          transition: color 0.2s ease;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: #00EAD3;
        }
        .mobile-menu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1),
                      opacity 0.3s ease;
          opacity: 0;
        }
        .mobile-menu.open {
          max-height: 600px;
          opacity: 1;
        }
        .hamburger-line {
          display: block;
          width: 22px;
          height: 2px;
          background: #ffffff;
          border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease;
          transform-origin: center;
        }
        .hamburger.open .hamburger-line:nth-child(1) {
          transform: translateY(8px) rotate(45deg);
        }
        .hamburger.open .hamburger-line:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }
        .hamburger.open .hamburger-line:nth-child(3) {
          transform: translateY(-8px) rotate(-45deg);
        }
      `}</style>

      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: '#1E1E1E',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          transition: 'box-shadow 0.3s ease, backdrop-filter 0.3s ease',
          boxShadow: scrolled
            ? '0 4px 24px rgba(0,0,0,0.5)'
            : 'none',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
        }}
      >
        <nav
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '68px',
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <Image
              src="/images/primary-aqua-white.png"
              alt="Lightning Energy"
              width={180}
              height={40}
              style={{ height: 'auto', width: '160px' }}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              flex: 1,
              justifyContent: 'center',
              flexWrap: 'nowrap',
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
            <Link
              href="/contact"
              style={{
                backgroundColor: '#00EAD3',
                color: '#1E1E1E',
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '0.8125rem',
                letterSpacing: '0.08em',
                textDecoration: 'none',
                padding: '0.5rem 1.125rem',
                borderRadius: '4px',
                whiteSpace: 'nowrap',
                transition: 'background-color 0.2s ease, transform 0.15s ease',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#00d4bf';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#00EAD3';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
              className="cta-desktop"
            >
              GET A QUOTE
            </Link>

            {/* Hamburger button */}
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={`hamburger${menuOpen ? ' open' : ''}`}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu${menuOpen ? ' open' : ''}`}
          style={{
            backgroundColor: '#1A1A1A',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div
            style={{
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '1rem 1.5rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.125rem',
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: '0.75rem 0.5rem',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  fontSize: '1rem',
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              style={{
                marginTop: '1rem',
                backgroundColor: '#00EAD3',
                color: '#1E1E1E',
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '0.875rem',
                letterSpacing: '0.08em',
                textDecoration: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '4px',
                textAlign: 'center',
                display: 'block',
              }}
            >
              GET A QUOTE
            </Link>
          </div>
        </div>

        {/* Hide desktop nav items on mobile via media query */}
        <style>{`
          @media (max-width: 1023px) {
            .desktop-nav { display: none !important; }
            .cta-desktop { display: none !important; }
          }
          @media (min-width: 1024px) {
            .hamburger { display: none !important; }
            .mobile-menu { display: none !important; }
          }
        `}</style>
      </header>
    </>
  );
}
