import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'About Us | Lightning Energy — Australian Solar & Clean Energy',
  description:
    'Founded in 2017 by Luke Cove, Lightning Energy has grown from tradie roots into one of Australia\'s most trusted clean energy installers. 10,000+ installs. 200+ 5-star reviews. CEC Accredited.',
  openGraph: {
    title: 'About Lightning Energy | Founded 2017, Australian Owned',
    description:
      'We started with a ute and a belief that Australians deserve better than predatory energy bills. Eight years on, we\'ve installed solar and clean energy for more than 10,000 homes.',
    url: 'https://lightning-energy.com.au/about',
    siteName: 'Lightning Energy',
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Lightning Energy',
    description:
      'Australian-owned clean energy installer since 2017. Solar, batteries, heat pumps, EV chargers and air conditioning.',
  },
  alternates: {
    canonical: 'https://lightning-energy.com.au/about',
  },
};

// ─── Data ─────────────────────────────────────────────────────────────────

const values = [
  {
    title: 'Honesty',
    desc: 'We tell you what you need, not what earns us the most. No upselling. No fine print. No waffle.',
  },
  {
    title: 'Quality',
    desc: 'CEC Accredited installers, premium equipment, and a 10-year workmanship warranty that actually means something.',
  },
  {
    title: 'Independence',
    desc: 'Our entire purpose is to set you free from the grid. We don\'t win unless you do.',
  },
  {
    title: 'Community',
    desc: 'Australian owned, Australian operated. Every installation keeps money in local hands and carbon out of local skies.',
  },
];

const stats = [
  { stat: '10,000+', label: 'Homes Installed' },
  { stat: '200+', label: '5-Star Reviews' },
  { stat: '8 Years', label: 'In Business' },
  { stat: '4 States', label: 'VIC · QLD · SA · NSW' },
];

const offices = [
  {
    city: 'Melbourne',
    label: 'HQ',
    address: '10/1866 Dandenong Road',
    suburb: 'Clayton VIC 3168',
    licence: 'VIC REC 26806',
  },
  {
    city: 'Brisbane',
    label: '',
    address: '4/43 Station Ave',
    suburb: 'Darra QLD 4076',
    licence: 'QLD 87194',
  },
  {
    city: 'Adelaide',
    label: '',
    address: '2/27 Bennett St',
    suburb: 'Thebarton SA 5031',
    licence: 'SA PGE 308861',
  },
  {
    city: 'Sydney',
    label: '',
    address: 'Unit 32/62 Hume Hwy',
    suburb: 'Lansvale NSW 2166',
    licence: 'NSW 385509C',
  },
];

const licences = [
  { state: 'VIC', number: 'REC 26806' },
  { state: 'QLD', number: '87194' },
  { state: 'SA', number: 'PGE 308861' },
  { state: 'NSW', number: '385509C' },
];

// ─── Shared style helpers ──────────────────────────────────────────────────

const sectionHeading = {
  fontFamily: 'Impact, "Arial Black", sans-serif',
  fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
  fontWeight: 900,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.02em',
  color: '#FFFFFF',
  marginBottom: '0.75rem',
};

const bodyText = {
  fontFamily: "'Urbanist', sans-serif",
  fontWeight: 500,
  fontSize: '1.0625rem',
  color: 'rgba(255,255,255,0.7)',
  lineHeight: 1.75,
};

// ─── Page ─────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <Nav />

      <main>
        {/* ── 1. HERO ──────────────────────────────────────────────────── */}
        <section
          style={{
            backgroundColor: '#1E1E1E',
            padding: '7rem 1.5rem 5rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle grid */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(0,234,211,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,234,211,0.03) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
              pointerEvents: 'none',
            }}
          />
          <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <p
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '0.8125rem',
                letterSpacing: '0.2em',
                color: '#00EAD3',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
              }}
            >
              Our Story
            </p>
            <h1
              style={{
                fontFamily: 'Impact, "Arial Black", sans-serif',
                fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                color: '#FFFFFF',
                lineHeight: 1.05,
                marginBottom: '1.5rem',
              }}
            >
              Quality Solar.{' '}
              <span style={{ color: '#00EAD3' }}>Made Simple.</span>
            </h1>
            <p
              style={{
                ...bodyText,
                maxWidth: '560px',
                margin: '0 auto',
              }}
            >
              We started with a ute, a belief in honest work, and a conviction that Australians deserved better than
              predatory energy bills. Eight years on, that hasn&apos;t changed.
            </p>
          </div>
        </section>

        {/* ── 2. STORY ─────────────────────────────────────────────────── */}
        <section style={{ backgroundColor: '#141414', padding: '5rem 1.5rem' }}>
          <div
            style={{
              maxWidth: '1280px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '3rem',
              alignItems: 'center',
            }}
          >
            {/* Text */}
            <div>
              <h2 style={{ ...sectionHeading, marginBottom: '1.5rem' }}>
                Built by a Tradie.<br />
                <span style={{ color: '#00EAD3' }}>Trusted by Thousands.</span>
              </h2>
              <p style={{ ...bodyText, marginBottom: '1.25rem' }}>
                Lightning Energy was founded in 2017 by Luke Cove — a tradesman who watched energy companies rake in
                record profits while ordinary Australians struggled with power bills that never stopped climbing.
              </p>
              <p style={{ ...bodyText, marginBottom: '1.25rem' }}>
                He believed there was a better way. Not just cheaper power — ownership. The ability for every Australian
                household to generate, store and control its own energy. To be bulletproof against the grid.
              </p>
              <p style={{ ...bodyText, marginBottom: '1.25rem' }}>
                From a single crew in Melbourne, Lightning Energy now operates across four states, with dedicated teams
                in Victoria, Queensland, South Australia and New South Wales. We&apos;ve helped more than 10,000 homeowners
                ditch the energy companies and own their power.
              </p>
              <p
                style={{
                  fontFamily: 'Impact, "Arial Black", sans-serif',
                  fontSize: '1.25rem',
                  letterSpacing: '0.04em',
                  color: '#00EAD3',
                  textTransform: 'uppercase',
                }}
              >
                "Free yourself from predatory profiteering."
              </p>
            </div>

            {/* Image placeholder */}
            <div
              style={{
                height: '380px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #1a2a2a 0%, #003d35 100%)',
                border: '1px solid rgba(0,234,211,0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(0,234,211,0.12)',
                  border: '2px solid rgba(0,234,211,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="14" cy="10" r="5" stroke="#00EAD3" strokeWidth="1.5" />
                  <path d="M4 24c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="#00EAD3" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: 'Impact, "Arial Black", sans-serif',
                  fontSize: '0.875rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(0,234,211,0.4)',
                }}
              >
                Luke Cove, Founder
              </span>
            </div>
          </div>
        </section>

        {/* ── 3. VALUES ────────────────────────────────────────────────── */}
        <section style={{ backgroundColor: '#1E1E1E', padding: '5rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2
              style={{
                ...sectionHeading,
                textAlign: 'center',
                marginBottom: '0.625rem',
              }}
            >
              What We Stand For
            </h2>
            <p
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.45)',
                textAlign: 'center',
                marginBottom: '3.5rem',
              }}
            >
              Four values. No compromises.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {values.map((v) => (
                <div
                  key={v.title}
                  style={{
                    backgroundColor: '#242424',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '8px',
                    padding: '2rem 1.5rem',
                    borderTop: '3px solid #00EAD3',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: 'Impact, "Arial Black", sans-serif',
                      fontSize: '1.375rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      color: '#FFFFFF',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {v.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.9375rem',
                      color: 'rgba(255,255,255,0.6)',
                      lineHeight: 1.65,
                    }}
                  >
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. STATS ─────────────────────────────────────────────────── */}
        <section style={{ backgroundColor: '#00EAD3', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '2rem',
                textAlign: 'center',
              }}
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontFamily: 'Impact, "Arial Black", sans-serif',
                      fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                      color: '#1E1E1E',
                      letterSpacing: '0.02em',
                      lineHeight: 1.1,
                    }}
                  >
                    {s.stat}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.9375rem',
                      color: 'rgba(30,30,30,0.7)',
                      marginTop: '0.375rem',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. TEAM ──────────────────────────────────────────────────── */}
        <section style={{ backgroundColor: '#141414', padding: '5rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2
              style={{
                ...sectionHeading,
                textAlign: 'center',
                marginBottom: '0.625rem',
              }}
            >
              Who&apos;s Behind It
            </h2>
            <p
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.45)',
                textAlign: 'center',
                marginBottom: '3rem',
              }}
            >
              Led by people who actually give a damn.
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  backgroundColor: '#1E1E1E',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: '8px',
                  padding: '2.5rem',
                  maxWidth: '420px',
                  textAlign: 'center',
                }}
              >
                {/* Photo placeholder */}
                <div
                  style={{
                    width: '96px',
                    height: '96px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #1a2a2a 0%, #003d35 100%)',
                    border: '2px solid rgba(0,234,211,0.3)',
                    margin: '0 auto 1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <circle cx="18" cy="13" r="7" stroke="#00EAD3" strokeWidth="1.5" />
                    <path d="M5 33c0-7.18 5.82-13 13-13s13 5.82 13 13" stroke="#00EAD3" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <h3
                  style={{
                    fontFamily: 'Impact, "Arial Black", sans-serif',
                    fontSize: '1.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: '#FFFFFF',
                    marginBottom: '0.25rem',
                  }}
                >
                  Luke Cove
                </h3>
                <p
                  style={{
                    fontFamily: "'Urbanist', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.8125rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#00EAD3',
                    marginBottom: '1rem',
                  }}
                >
                  Managing Director &amp; Founder
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9375rem',
                    color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.65,
                  }}
                >
                  Luke built Lightning Energy from the ground up with a simple conviction: every Australian
                  should have the power to own their energy. His tradie background keeps the business
                  grounded in quality workmanship and straight-up honesty.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 6. OFFICES ───────────────────────────────────────────────── */}
        <section style={{ backgroundColor: '#1E1E1E', padding: '5rem 1.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2
              style={{
                ...sectionHeading,
                textAlign: 'center',
                marginBottom: '0.625rem',
              }}
            >
              Where We Work
            </h2>
            <p
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.45)',
                textAlign: 'center',
                marginBottom: '3rem',
              }}
            >
              Four states. One standard. Uncompromising.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {offices.map((o) => (
                <div
                  key={o.city}
                  style={{
                    backgroundColor: '#242424',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '8px',
                    padding: '1.625rem 1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <h3
                      style={{
                        fontFamily: 'Impact, "Arial Black", sans-serif',
                        fontSize: '1.25rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        color: '#FFFFFF',
                        margin: 0,
                      }}
                    >
                      {o.city}
                    </h3>
                    {o.label && (
                      <span
                        style={{
                          backgroundColor: '#00EAD3',
                          color: '#1E1E1E',
                          fontFamily: "'Urbanist', sans-serif",
                          fontWeight: 700,
                          fontSize: '0.625rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          padding: '0.15rem 0.4rem',
                          borderRadius: '2px',
                        }}
                      >
                        {o.label}
                      </span>
                    )}
                  </div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.9rem',
                      color: 'rgba(255,255,255,0.55)',
                      lineHeight: 1.6,
                      marginBottom: '0.625rem',
                    }}
                  >
                    {o.address}
                    <br />
                    {o.suburb}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#00EAD3',
                      margin: 0,
                    }}
                  >
                    {o.licence}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7 & 8. LICENCES + CEC ────────────────────────────────────── */}
        <section style={{ backgroundColor: '#141414', padding: '4rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '3rem',
                alignItems: 'start',
              }}
            >
              {/* Licences */}
              <div>
                <h2
                  style={{
                    fontFamily: 'Impact, "Arial Black", sans-serif',
                    fontSize: 'clamp(1.375rem, 3vw, 1.875rem)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em',
                    color: '#FFFFFF',
                    marginBottom: '1.5rem',
                  }}
                >
                  Licences &amp; Registrations
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '0.875rem',
                  }}
                >
                  {licences.map((l) => (
                    <div
                      key={l.state}
                      style={{
                        backgroundColor: '#1E1E1E',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '6px',
                        padding: '1rem 1.125rem',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Urbanist', sans-serif",
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: '#00EAD3',
                          marginBottom: '0.25rem',
                        }}
                      >
                        {l.state}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 500,
                          fontSize: '0.9rem',
                          color: 'rgba(255,255,255,0.7)',
                        }}
                      >
                        {l.number}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CEC Accreditation */}
              <div>
                <h2
                  style={{
                    fontFamily: 'Impact, "Arial Black", sans-serif',
                    fontSize: 'clamp(1.375rem, 3vw, 1.875rem)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em',
                    color: '#FFFFFF',
                    marginBottom: '1.5rem',
                  }}
                >
                  CEC Accreditation
                </h2>
                <div
                  style={{
                    backgroundColor: '#1E1E1E',
                    border: '1px solid rgba(0,234,211,0.2)',
                    borderRadius: '8px',
                    padding: '1.75rem',
                  }}
                >
                  {/* CEC badge placeholder */}
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      backgroundColor: 'rgba(0,234,211,0.1)',
                      border: '2px solid rgba(0,234,211,0.3)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M14 2l2.938 8.144H24l-6.469 4.712 2.469 7.144L14 17.288l-6 4.712 2.469-7.144L4 10.144h7.062L14 2z" stroke="#00EAD3" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 700,
                      fontSize: '1.0625rem',
                      color: '#FFFFFF',
                      marginBottom: '0.625rem',
                    }}
                  >
                    Clean Energy Council Accredited
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.9rem',
                      color: 'rgba(255,255,255,0.55)',
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    Every installer on our team holds CEC accreditation — Australia&apos;s peak industry
                    standard for solar and battery installation. It means your system is designed and
                    installed to the highest technical and safety standards, backed by manufacturers&apos;
                    warranties, and eligible for all available rebates and incentives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. BOTTOM CTA ────────────────────────────────────────────── */}
        <section
          style={{
            backgroundColor: '#00EAD3',
            padding: '5rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <h2
              style={{
                fontFamily: 'Impact, "Arial Black", sans-serif',
                fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                color: '#1E1E1E',
                marginBottom: '1rem',
              }}
            >
              Own Your Options.<br />
              Bulletproof Your Future.
            </h2>
            <p
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 500,
                fontSize: '1.125rem',
                color: 'rgba(30,30,30,0.7)',
                marginBottom: '2.25rem',
              }}
            >
              Talk to the team. No pressure. No waffle. Just honest advice about what&apos;s right for your home.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link
                href="/contact"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#1E1E1E',
                  color: '#00EAD3',
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.9375rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  padding: '0.9375rem 2.25rem',
                  borderRadius: '4px',
                  transition: 'background-color 0.2s ease',
                }}
              >
                Get a Free Quote
              </Link>
              <a
                href="tel:1300009272"
                style={{
                  display: 'inline-block',
                  backgroundColor: 'transparent',
                  color: '#1E1E1E',
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.9375rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  padding: '0.875rem 2.25rem',
                  borderRadius: '4px',
                  border: '2px solid #1E1E1E',
                }}
              >
                Call 1300 009 272
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
