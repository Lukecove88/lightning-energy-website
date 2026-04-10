'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    hbspt?: any;
  }
}

const offices = [
  {
    city: 'Melbourne (HQ)',
    address: '10/1866 Dandenong Rd, Clayton VIC 3168',
  },
  {
    city: 'Brisbane',
    address: '4/43 Station Ave, Darra QLD 4076',
  },
  {
    city: 'Adelaide',
    address: '2/27 Bennett St, Thebarton SA 5031',
  },
  {
    city: 'Sydney',
    address: 'Unit 32/62 Hume Hwy, Lansvale NSW 2166',
  },
];

export default function ContactClient() {
  const formRef = useRef<HTMLDivElement>(null);
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    const SCRIPT_ID = 'hs-forms-script';

    const initForm = () => {
      if (window.hbspt && formRef.current) {
        window.hbspt.forms.create({
          region: 'na1',
          portalId: '14538648',
          formId: 'contact-form',
          target: '#hubspot-form-container',
        });
        setFormReady(true);
      }
    };

    if (document.getElementById(SCRIPT_ID)) {
      // Script already present — attempt to init immediately
      initForm();
      return;
    }

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = 'https://js.hsforms.net/forms/embed/v2.js';
    script.async = true;
    script.charset = 'utf-8';
    script.onload = () => initForm();
    document.body.appendChild(script);

    return () => {
      // Do not remove script on unmount — HubSpot recommends leaving it
    };
  }, []);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#0a0a0a',
          padding: '7rem 1.5rem 5rem',
          textAlign: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <p
          style={{
            fontFamily: "'Urbanist', sans-serif",
            fontWeight: 600,
            fontSize: '0.8125rem',
            letterSpacing: '0.2em',
            color: '#00EAD3',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}
        >
          Free Assessment
        </p>
        <h1
          className="font-headline"
          style={{
            fontSize: 'clamp(2.75rem, 9vw, 6.5rem)',
            lineHeight: 0.93,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}
        >
          LET&apos;S GET
          <br />
          <span style={{ color: '#00EAD3' }}>STARTED</span>
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            color: 'rgba(255,255,255,0.7)',
            maxWidth: '560px',
            margin: '0 auto',
            lineHeight: 1.65,
          }}
        >
          Tell us about your home and energy goals. We&apos;ll put together a
          tailored solution with a clear picture of your savings — no fluff, no
          pressure.
        </p>
      </section>

      {/* ── TWO-COLUMN LAYOUT ─────────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#1E1E1E',
          padding: '5rem 1.5rem',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
            gap: '3.5rem',
            alignItems: 'start',
          }}
        >
          {/* ── LEFT: HubSpot Form ─────────────────────────────── */}
          <div>
            <h2
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '1.5rem',
                color: '#FFFFFF',
                marginBottom: '0.5rem',
                letterSpacing: '0.01em',
              }}
            >
              Request a Free Quote
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9375rem',
                color: 'rgba(255,255,255,0.55)',
                marginBottom: '2rem',
                lineHeight: 1.6,
              }}
            >
              Fill in the form below and one of our energy consultants will be in
              touch within one business day.
            </p>

            {/* HubSpot form target */}
            <div
              id="hubspot-form-container"
              ref={formRef}
              style={{ minHeight: '360px' }}
            >
              {!formReady && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '360px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    backgroundColor: '#141414',
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.9375rem',
                      color: '#808285',
                    }}
                  >
                    Loading form&hellip;
                  </p>
                </div>
              )}
            </div>

            {/* Inline HubSpot form overrides */}
            <style>{`
              #hubspot-form-container .hs-form {
                font-family: 'Inter', sans-serif !important;
              }
              #hubspot-form-container .hs-form input[type="text"],
              #hubspot-form-container .hs-form input[type="email"],
              #hubspot-form-container .hs-form input[type="tel"],
              #hubspot-form-container .hs-form select,
              #hubspot-form-container .hs-form textarea {
                background: #141414 !important;
                border: 1px solid rgba(255,255,255,0.15) !important;
                color: #ffffff !important;
                border-radius: 4px !important;
                padding: 0.75rem 1rem !important;
                font-size: 0.9375rem !important;
                width: 100% !important;
              }
              #hubspot-form-container .hs-form label {
                color: rgba(255,255,255,0.8) !important;
                font-size: 0.875rem !important;
                font-weight: 500 !important;
                margin-bottom: 0.375rem !important;
                display: block !important;
              }
              #hubspot-form-container .hs-form .hs-button {
                background-color: #00EAD3 !important;
                color: #1E1E1E !important;
                font-family: 'Urbanist', sans-serif !important;
                font-weight: 700 !important;
                font-size: 0.9375rem !important;
                letter-spacing: 0.08em !important;
                text-transform: uppercase !important;
                border: none !important;
                border-radius: 4px !important;
                padding: 0.875rem 2rem !important;
                cursor: pointer !important;
                width: 100% !important;
                margin-top: 0.75rem !important;
              }
              #hubspot-form-container .hs-form .hs-button:hover {
                background-color: #00C4B0 !important;
              }
              #hubspot-form-container .hs-error-msgs {
                color: #ff6b6b !important;
                font-size: 0.8125rem !important;
                margin-top: 0.25rem !important;
              }
              #hubspot-form-container .hs-form fieldset {
                max-width: 100% !important;
              }
              #hubspot-form-container .hs-form .field {
                margin-bottom: 1.25rem !important;
              }
            `}</style>
          </div>

          {/* ── RIGHT: Contact Details Card ────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Contact card */}
            <div
              style={{
                backgroundColor: '#141414',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '10px',
                padding: '2rem',
              }}
            >
              <h3
                style={{
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  color: '#FFFFFF',
                  marginBottom: '1.5rem',
                  letterSpacing: '0.01em',
                }}
              >
                Get In Touch
              </h3>

              {/* Phone */}
              <div
                style={{
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  marginBottom: '1.25rem',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(0,234,211,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '1.125rem',
                  }}
                >
                  📞
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      color: '#00EAD3',
                      textTransform: 'uppercase',
                      marginBottom: '0.25rem',
                    }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:1300009272"
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 600,
                      fontSize: '1.125rem',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                    }}
                  >
                    1300 009 272
                  </a>
                </div>
              </div>

              {/* Email */}
              <div
                style={{
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  marginBottom: '1.75rem',
                  paddingBottom: '1.75rem',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(0,234,211,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '1.125rem',
                  }}
                >
                  ✉️
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      color: '#00EAD3',
                      textTransform: 'uppercase',
                      marginBottom: '0.25rem',
                    }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:info@lightning-energy.com.au"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '1rem',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                    }}
                  >
                    info@lightning-energy.com.au
                  </a>
                </div>
              </div>

              {/* Offices */}
              <h4
                style={{
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  color: '#00EAD3',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                Our Offices
              </h4>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.875rem',
                  marginBottom: '1.75rem',
                  paddingBottom: '1.75rem',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {offices.map((office) => (
                  <div key={office.city}>
                    <p
                      style={{
                        fontFamily: "'Urbanist', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.9375rem',
                        color: '#FFFFFF',
                        marginBottom: '0.125rem',
                      }}
                    >
                      {office.city}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.875rem',
                        color: 'rgba(255,255,255,0.55)',
                        lineHeight: 1.5,
                      }}
                    >
                      {office.address}
                    </p>
                  </div>
                ))}
              </div>

              {/* Business Hours */}
              <h4
                style={{
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  color: '#00EAD3',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                Business Hours
              </h4>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                }}
              >
                {[
                  { days: 'Monday – Friday', hours: '8:00 am – 6:00 pm' },
                  { days: 'Saturday', hours: '9:00 am – 2:00 pm' },
                  { days: 'Sunday', hours: 'Closed' },
                ].map((row) => (
                  <div
                    key={row.days}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        color: 'rgba(255,255,255,0.65)',
                      }}
                    >
                      {row.days}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Urbanist', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        color: row.hours === 'Closed' ? '#808285' : '#FFFFFF',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick stats */}
            <div
              style={{
                backgroundColor: 'rgba(0,234,211,0.06)',
                border: '1px solid rgba(0,234,211,0.2)',
                borderRadius: '10px',
                padding: '1.5rem',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.25rem',
              }}
            >
              {[
                { stat: '200+', label: '5-Star Reviews' },
                { stat: '10+', label: 'Years Installing' },
                { stat: '4', label: 'State Offices' },
                { stat: 'CEC', label: 'Accredited Installer' },
              ].map((item) => (
                <div key={item.label} style={{ textAlign: 'center' }}>
                  <p
                    className="font-headline"
                    style={{
                      fontSize: '2rem',
                      color: '#00EAD3',
                      lineHeight: 1,
                      marginBottom: '0.25rem',
                    }}
                  >
                    {item.stat}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.8125rem',
                      color: 'rgba(255,255,255,0.6)',
                    }}
                  >
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP PLACEHOLDER ───────────────────────────────────── */}
      <section style={{ backgroundColor: '#141414', padding: '0 1.5rem 5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div
            style={{
              backgroundColor: '#242424',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              minHeight: '320px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              padding: '3rem 2rem',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0,234,211,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.75rem',
              }}
            >
              📍
            </div>
            <p
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '1.25rem',
                color: '#FFFFFF',
                letterSpacing: '0.01em',
              }}
            >
              Visit our offices across Australia
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9375rem',
                color: '#808285',
                maxWidth: '440px',
                lineHeight: 1.6,
              }}
            >
              Melbourne · Brisbane · Adelaide · Sydney
            </p>
            <Link
              href="https://maps.google.com/?q=10/1866+Dandenong+Rd,+Clayton+VIC+3168"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: '0.5rem',
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 600,
                fontSize: '0.875rem',
                letterSpacing: '0.08em',
                color: '#00EAD3',
                textDecoration: 'none',
                border: '1px solid rgba(0,234,211,0.35)',
                borderRadius: '4px',
                padding: '0.625rem 1.5rem',
                textTransform: 'uppercase',
              }}
            >
              VIEW ON GOOGLE MAPS
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
