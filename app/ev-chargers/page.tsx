import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Home EV Chargers | Lightning Energy',
  description:
    'Smart home EV charger installation by CEC-accredited electricians. Zappi, Wallbox, Ohme. Solar integration, load balancing, app control. Get a quote today.',
  openGraph: {
    title: 'Home EV Chargers | Lightning Energy',
    description:
      "Charge your EV overnight, slash your fuel bill, and do it with solar. Smart home charging installed properly.",
    siteName: 'Lightning Energy',
  },
};

const brands = [
  {
    name: 'Zappi',
    tagline: 'The solar-first EV charger',
    description:
      'Zappi is purpose-built for solar households. It automatically diverts surplus solar generation into your EV instead of selling it back to the grid for cents. Charge your car almost for free on sunny days.',
  },
  {
    name: 'Wallbox',
    tagline: 'Smart charging with style',
    description:
      'Wallbox combines sleek European design with powerful smart charging features. Manage schedules, set charge limits, and monitor energy use — all from the app. A premium product at a competitive price.',
  },
  {
    name: 'Ohme',
    tagline: 'Intelligent, tariff-aware charging',
    description:
      "Ohme connects to your energy tariff in real time and automatically schedules charging when electricity is cheapest. Set it and forget it. Wake up to a full battery at the lowest possible cost.",
  },
];

const features = [
  {
    icon: '☀️',
    heading: 'Solar Integration',
    body: 'Pair your EV charger with your existing solar system and charge your car with your own rooftop energy. Surplus solar that would otherwise go to the grid, goes into your battery instead.',
  },
  {
    icon: '🧠',
    heading: 'Smart Charging',
    body: 'Schedule charging for off-peak tariff windows. Set charge limits. Automate based on your daily routine. Smart chargers work around you, not the other way around.',
  },
  {
    icon: '📱',
    heading: 'App Control',
    body: "Start, stop, schedule and monitor your charge from anywhere. Real-time energy data and session history — so you always know exactly how much you've used and saved.",
  },
  {
    icon: '⚡',
    heading: 'Load Balancing',
    body: "Smart load balancing prevents your charger from overloading your home's electrical circuit. Charge at full speed without tripping breakers or stressing your switchboard.",
  },
];

export default function EvChargersPage() {
  return (
    <>
      <Nav />
      <main style={{ backgroundColor: '#1E1E1E', color: '#FFFFFF' }}>

        {/* ── HERO ── */}
        <section
          style={{
            position: 'relative',
            minHeight: '88vh',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#141414',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden
            style={{
              position: 'absolute',
              top: '10%',
              right: '5%',
              width: '500px',
              height: '500px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,234,211,0.1) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          <div
            aria-hidden
            style={{
              position: 'absolute',
              bottom: '5%',
              left: '10%',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,234,211,0.05) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '6rem 1.5rem', position: 'relative', zIndex: 1 }}>
            <p
              style={{
                color: '#00EAD3',
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '0.875rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
              }}
            >
              EV Chargers
            </p>
            <h1
              className="font-headline"
              style={{
                fontSize: 'clamp(3rem, 9vw, 6.5rem)',
                lineHeight: 0.92,
                fontWeight: 900,
                marginBottom: '1.5rem',
                maxWidth: '860px',
              }}
            >
              CHARGE<br />
              <span style={{ color: '#00EAD3' }}>SMARTER</span><br />
              AT HOME.
            </h1>
            <p
              style={{
                color: 'rgba(255,255,255,0.7)',
                fontFamily: "'Urbanist', sans-serif",
                fontSize: 'clamp(1.1rem, 2.5vw, 1.375rem)',
                lineHeight: 1.65,
                maxWidth: '560px',
                marginBottom: '2.5rem',
              }}
            >
              Petrol stations are expensive, inconvenient, and unnecessary. A home EV charger means you wake up every
              morning with a full battery — charged overnight, or better yet, on your own solar.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <Link
                href="/contact"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#00EAD3',
                  color: '#1E1E1E',
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 800,
                  fontSize: '0.9375rem',
                  letterSpacing: '0.1em',
                  textDecoration: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '4px',
                  textTransform: 'uppercase',
                }}
              >
                Get a Free Quote
              </Link>
              <a
                href="tel:1300009272"
                style={{
                  color: 'rgba(255,255,255,0.75)',
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 600,
                  fontSize: '1rem',
                  textDecoration: 'none',
                }}
              >
                or call 1300 009 272
              </a>
            </div>
          </div>
        </section>

        {/* ── WHY HOME CHARGING ── */}
        <section style={{ backgroundColor: '#1E1E1E', padding: '6rem 1.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '4rem',
                alignItems: 'center',
              }}
            >
              <div>
                <p
                  style={{
                    color: '#00EAD3',
                    fontFamily: "'Urbanist', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8125rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    marginBottom: '1rem',
                  }}
                >
                  Why Home Charging
                </p>
                <h2
                  className="font-headline"
                  style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}
                >
                  STOP PAYING FOR PETROL.
                </h2>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: '1.0625rem',
                    lineHeight: 1.75,
                    marginBottom: '1.5rem',
                  }}
                >
                  The average Australian drives around 38 km a day. A home charger plugged in overnight costs a
                  fraction of a petrol fill-up — and if you have solar, that electricity might cost you next to nothing.
                </p>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: '1.0625rem',
                    lineHeight: 1.75,
                    marginBottom: '1.5rem',
                  }}
                >
                  No more stopping at the servo. No more unpredictable fuel prices. Plug in when you get home,
                  wake up full. It's that simple.
                </p>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: '1.0625rem',
                    lineHeight: 1.75,
                  }}
                >
                  Pair with your solar and you're charging your car on sunshine. That's real savings — not a rounding
                  error.
                </p>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                }}
              >
                {[
                  { label: 'Convenience', detail: 'Charge at home while you sleep — no detours, no queues.' },
                  { label: 'Cost savings', detail: 'Electricity beats petrol on cost per kilometre, every time.' },
                  { label: 'Solar synergy', detail: 'Charge for near-zero cost using surplus solar generation.' },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      backgroundColor: '#141414',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderLeft: '4px solid #00EAD3',
                      borderRadius: '0 8px 8px 0',
                      padding: '1.5rem',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Urbanist', sans-serif",
                        fontWeight: 800,
                        fontSize: '1rem',
                        color: '#FFFFFF',
                        marginBottom: '0.375rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {item.label}
                    </p>
                    <p
                      style={{
                        color: 'rgba(255,255,255,0.6)',
                        fontFamily: "'Urbanist', sans-serif",
                        fontSize: '0.9375rem',
                        lineHeight: 1.65,
                      }}
                    >
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── BRANDS ── */}
        <section style={{ backgroundColor: '#141414', padding: '6rem 1.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <p
                style={{
                  color: '#00EAD3',
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.8125rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                Products
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95 }}
              >
                CHARGERS WE INSTALL
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {brands.map((brand) => (
                <div
                  key={brand.name}
                  style={{
                    backgroundColor: '#1E1E1E',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    padding: '2.25rem',
                    borderTop: '3px solid #00EAD3',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 800,
                      fontSize: '1.5rem',
                      color: '#FFFFFF',
                      marginBottom: '0.375rem',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {brand.name}
                  </h3>
                  <p
                    style={{
                      color: '#00EAD3',
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.8125rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginBottom: '1.25rem',
                    }}
                  >
                    {brand.tagline}
                  </p>
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.6)',
                      fontFamily: "'Urbanist', sans-serif",
                      fontSize: '0.9375rem',
                      lineHeight: 1.75,
                    }}
                  >
                    {brand.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section style={{ backgroundColor: '#1E1E1E', padding: '6rem 1.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <p
                style={{
                  color: '#00EAD3',
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.8125rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                Features
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95 }}
              >
                BUILT FOR THE WAY YOU LIVE
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {features.map((item) => (
                <div
                  key={item.heading}
                  style={{
                    backgroundColor: '#141414',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    padding: '2rem',
                  }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{item.icon}</div>
                  <h3
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 800,
                      fontSize: '1.125rem',
                      color: '#FFFFFF',
                      marginBottom: '0.75rem',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {item.heading}
                  </h3>
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.6)',
                      fontFamily: "'Urbanist', sans-serif",
                      fontSize: '0.9375rem',
                      lineHeight: 1.7,
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INSTALLATION ── */}
        <section style={{ backgroundColor: '#141414', padding: '6rem 1.5rem' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
            <p
              style={{
                color: '#00EAD3',
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '0.8125rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}
            >
              Installation
            </p>
            <h2
              className="font-headline"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}
            >
              DONE PROPERLY. DONE SAFELY.
            </h2>
            <p
              style={{
                color: 'rgba(255,255,255,0.65)',
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1.0625rem',
                lineHeight: 1.75,
                marginBottom: '1.5rem',
              }}
            >
              Every charger we install is fitted by a{' '}
              <strong style={{ color: '#FFFFFF' }}>CEC-accredited electrician</strong>. That means compliant wiring,
              correct circuit protection, and a charger that's safe to use every single day.
            </p>
            <p
              style={{
                color: 'rgba(255,255,255,0.65)',
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1.0625rem',
                lineHeight: 1.75,
                marginBottom: '1.5rem',
              }}
            >
              We assess your switchboard before installation. If an upgrade is needed to safely support the charger,
              we'll tell you upfront — no surprises on the day.
            </p>
            <p
              style={{
                color: 'rgba(255,255,255,0.65)',
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1.0625rem',
                lineHeight: 1.75,
                marginBottom: '2.5rem',
              }}
            >
              All work is compliant with Australian wiring standards and carries the manufacturer's warranty.
              We leave your home tidy and your charger ready to go.
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                justifyContent: 'center',
              }}
            >
              {['CEC Accredited Installers', 'AS/NZS Compliant Wiring', 'Switchboard Assessment Included', 'Full Manufacturer Warranty'].map((badge) => (
                <span
                  key={badge}
                  style={{
                    border: '1px solid rgba(0,234,211,0.35)',
                    borderRadius: '4px',
                    padding: '0.5rem 1rem',
                    fontFamily: "'Urbanist', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    color: 'rgba(255,255,255,0.8)',
                    backgroundColor: 'rgba(0,234,211,0.06)',
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section
          style={{
            backgroundColor: '#00EAD3',
            padding: '5rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <h2
              className="font-headline"
              style={{
                color: '#1E1E1E',
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                lineHeight: 0.95,
                marginBottom: '1.25rem',
              }}
            >
              READY TO CHARGE AT HOME?
            </h2>
            <p
              style={{
                color: 'rgba(30,30,30,0.75)',
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1.125rem',
                lineHeight: 1.65,
                marginBottom: '2.25rem',
              }}
            >
              Get a free, no-obligation quote on a smart EV charger installed by licensed electricians.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
              <Link
                href="/contact"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#1E1E1E',
                  color: '#FFFFFF',
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 800,
                  fontSize: '0.9375rem',
                  letterSpacing: '0.1em',
                  textDecoration: 'none',
                  padding: '1rem 2.25rem',
                  borderRadius: '4px',
                  textTransform: 'uppercase',
                }}
              >
                Get a Free Quote
              </Link>
              <a
                href="tel:1300009272"
                style={{
                  color: '#1E1E1E',
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 700,
                  fontSize: '1rem',
                  textDecoration: 'none',
                }}
              >
                1300 009 272
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
