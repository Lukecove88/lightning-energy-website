import Image from 'next/image';
import Link from 'next/link';

const services = [
  { label: 'Solar & Batteries', href: '/solar-batteries' },
  { label: 'Heat Pumps', href: '/heat-pumps' },
  { label: 'EV Chargers', href: '/ev-chargers' },
  { label: 'Air Con', href: '/air-conditioning' },
  { label: 'Tesla Powerwall 3', href: '/tesla-powerwall-3' },
];

const company = [
  { label: 'About Us', href: '/about' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
];

const socialLinks = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.791-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z" />
      </svg>
    ),
  },
];

const offices = ['Melbourne', 'Brisbane', 'Adelaide', 'Sydney'];

const licences = [
  'VIC REC 26806',
  'QLD 87194',
  'SA PGE 308861',
  'NSW 385509C',
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#141414',
        color: '#ffffff',
        fontFamily: "'Urbanist', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700&display=swap');

        .footer-heading {
          color: #00EAD3;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin: 0 0 1.25rem 0;
        }
        .footer-link {
          color: #808285;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 400;
          line-height: 1.5;
          transition: color 0.2s ease;
          display: block;
          margin-bottom: 0.625rem;
        }
        .footer-link:hover {
          color: #00EAD3;
        }
        .footer-social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.12);
          color: #808285;
          text-decoration: none;
          transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
        }
        .footer-social-link:hover {
          color: #00EAD3;
          border-color: #00EAD3;
          background-color: rgba(0, 234, 211, 0.08);
        }
        .footer-phone-link {
          color: #ffffff;
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: color 0.2s ease;
          margin-bottom: 0.625rem;
        }
        .footer-phone-link:hover {
          color: #00EAD3;
        }
        .footer-email-link {
          color: #808285;
          font-size: 0.875rem;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: color 0.2s ease;
          word-break: break-all;
        }
        .footer-email-link:hover {
          color: #00EAD3;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }
        @media (min-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1.6fr 1fr 1fr 1.4fr;
            gap: 3rem;
          }
        }
      `}</style>

      {/* Main content */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '4rem 1.5rem 3rem',
        }}
      >
        <div className="footer-grid">
          {/* Column 1: Brand + Social */}
          <div>
            <Link href="/" style={{ display: 'inline-block', marginBottom: '1rem' }}>
              <Image
                src="/images/stacked-aqua-white.png"
                alt="Lightning Energy"
                width={120}
                height={80}
                style={{ height: 'auto', width: '120px' }}
              />
            </Link>
            <p
              style={{
                color: '#808285',
                fontSize: '0.9rem',
                lineHeight: '1.6',
                marginBottom: '1.5rem',
                fontStyle: 'italic',
              }}
            >
              The power starts with you
            </p>
            <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer-social-link"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <p className="footer-heading">Services</p>
            <nav aria-label="Footer services navigation">
              {services.map((item) => (
                <Link key={item.href} href={item.href} className="footer-link">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Company */}
          <div>
            <p className="footer-heading">Company</p>
            <nav aria-label="Footer company navigation">
              {company.map((item) => (
                <Link key={item.href} href={item.href} className="footer-link">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 4: Contact */}
          <div>
            <p className="footer-heading">Contact</p>
            <a href="tel:1300009272" className="footer-phone-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              1300 009 272
            </a>
            <a href="mailto:info@lightning-energy.com.au" className="footer-email-link" style={{ marginBottom: '1.25rem' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              info@lightning-energy.com.au
            </a>
            <div style={{ marginTop: '1.25rem' }}>
              <p
                style={{
                  color: '#808285',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.625rem',
                  marginTop: 0,
                }}
              >
                Offices
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                {offices.map((city) => (
                  <span
                    key={city}
                    style={{
                      color: '#808285',
                      fontSize: '0.8125rem',
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '3px',
                      padding: '0.2rem 0.5rem',
                    }}
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Licence bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0.875rem 1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.375rem 0',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: '0.75rem', color: '#5E5E5E', fontWeight: 500, marginRight: '0.75rem' }}>
            Licences:
          </span>
          {licences.map((lic, i) => (
            <span
              key={lic}
              style={{
                fontSize: '0.75rem',
                color: '#5E5E5E',
                paddingLeft: i === 0 ? 0 : '1rem',
                borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.1)',
                marginLeft: i === 0 ? 0 : '0.75rem',
              }}
            >
              {lic}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '1rem 1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <p style={{ color: '#5E5E5E', fontSize: '0.8rem', margin: 0 }}>
            &copy; 2025 Lightning Energy Pty Ltd&nbsp;&nbsp;|&nbsp;&nbsp;ABN: 15 622 641 552&nbsp;&nbsp;|&nbsp;&nbsp;All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
