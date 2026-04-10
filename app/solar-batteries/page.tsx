import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Solar Panels & Battery Storage | Lightning Energy',
  description:
    'Premium solar panels and battery storage systems installed by CEC-accredited electricians. SunPower, Jinko, Tesla Powerwall 3, Sigenergy and more. Get a quote today.',
  openGraph: {
    title: 'Solar Panels & Battery Storage | Lightning Energy',
    description:
      'Cut your power bill and take control of your energy. Premium panels, smart inverters, and battery storage — installed right.',
    siteName: 'Lightning Energy',
  },
};

const panelBrands = ['SunPower', 'Jinko Solar', 'Trina Solar', 'AIKO', 'REA Fusion 2'];
const inverterBrands = ['SolarEdge', 'Enphase', 'Fronius', 'Sungrow'];
const batteryBrands = [
  'Tesla Powerwall 3',
  'Sigenergy SigStor',
  'Sonnen',
  'BYD HVS',
  'Enphase',
  'SolarEdge Home Battery',
];

const whySolar = [
  {
    icon: '⚡',
    heading: 'Reduce Your Bills',
    body: 'Generate your own power and watch your electricity bill shrink — or disappear entirely.',
  },
  {
    icon: '🔋',
    heading: 'Energy Independence',
    body: "Stop being hostage to the grid and rising rates. Your roof, your power, your rules.",
  },
  {
    icon: '🏠',
    heading: 'Increase Property Value',
    body: 'Solar is one of the highest-ROI home upgrades in Australia. Buyers pay more for low-running-cost homes.',
  },
  {
    icon: '🌿',
    heading: 'Environmental Impact',
    body: 'Every kilowatt-hour of clean solar offsets carbon. Real action, not just good intentions.',
  },
];

const steps = [
  { number: '01', title: 'Assessment', body: "We visit your property, analyse your bills, and size a system that actually fits your home and goals." },
  { number: '02', title: 'Design', body: 'Our engineers design a panel layout and system configuration built for maximum yield on your roof.' },
  { number: '03', title: 'Install', body: 'Our CEC-accredited electricians handle everything — roof work, wiring, inverter, metering. Done properly.' },
  { number: '04', title: 'Switch On', body: "We commission the system, walk you through the monitoring app, and you start generating power. Simple." },
];

export default function SolarBatteriesPage() {
  return (
    <>
      <Nav />
      <main style={{ backgroundColor: '#1E1E1E', color: '#FFFFFF' }}>

        {/* ── HERO ── */}
        <section
          style={{
            position: 'relative',
            minHeight: '92vh',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#141414',
            overflow: 'hidden',
          }}
        >
          {/* Background accent */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              top: '-20%',
              right: '-10%',
              width: '700px',
              height: '700px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,234,211,0.08) 0%, transparent 70%)',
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
              Solar &amp; Battery Storage
            </p>
            <h1
              className="font-headline"
              style={{
                fontSize: 'clamp(3.5rem, 10vw, 7rem)',
                lineHeight: 0.92,
                fontWeight: 900,
                letterSpacing: '0.02em',
                marginBottom: '1.5rem',
                maxWidth: '900px',
              }}
            >
              SOLAR<br />
              <span style={{ color: '#00EAD3' }}>DONE</span><br />
              RIGHT.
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
              True energy independence starts with a system built for your home — not a cookie-cutter sales job.
              Premium panels. Smart inverters. Battery storage that actually works.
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
                  letterSpacing: '0.02em',
                }}
              >
                or call 1300 009 272
              </a>
            </div>
          </div>
        </section>

        {/* ── PANELS ── */}
        <section style={{ backgroundColor: '#1E1E1E', padding: '6rem 1.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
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
                  Panels
                </p>
                <h2
                  className="font-headline"
                  style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}
                >
                  PREMIUM SOLAR PANELS
                </h2>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: '1.0625rem',
                    lineHeight: 1.75,
                    marginBottom: '2rem',
                  }}
                >
                  We don't sell you whatever's cheapest to install. We specify panels with the best performance,
                  longest warranties, and highest output for Australian conditions — then we back our work.
                </p>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: '1.0625rem',
                    lineHeight: 1.75,
                  }}
                >
                  High-efficiency mono-PERC and TOPCon technology. Panels that produce more, degrade less, and look
                  good doing it.
                </p>
              </div>
              <div>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    marginBottom: '1.25rem',
                  }}
                >
                  Brands We Install
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {panelBrands.map((brand) => (
                    <span
                      key={brand}
                      style={{
                        border: '1px solid rgba(0,234,211,0.3)',
                        borderRadius: '4px',
                        padding: '0.5rem 1rem',
                        fontFamily: "'Urbanist', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.9375rem',
                        color: 'rgba(255,255,255,0.85)',
                        backgroundColor: 'rgba(0,234,211,0.05)',
                      }}
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── INVERTERS ── */}
        <section style={{ backgroundColor: '#141414', padding: '6rem 1.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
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
                  Inverters
                </p>
                <h2
                  className="font-headline"
                  style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}
                >
                  SMART INVERTERS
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
                  The inverter is the brain of your solar system. A cheap inverter costs you in efficiency, reliability,
                  and headaches. We specify inverters from brands that actually deliver.
                </p>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: '1.0625rem',
                    lineHeight: 1.75,
                  }}
                >
                  Panel-level monitoring, maximum power point tracking, and app-based visibility over every watt your
                  system generates. You'll never be in the dark about your energy again.
                </p>
              </div>
              <div>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    marginBottom: '1.25rem',
                  }}
                >
                  Brands We Install
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {inverterBrands.map((brand) => (
                    <span
                      key={brand}
                      style={{
                        border: '1px solid rgba(0,234,211,0.3)',
                        borderRadius: '4px',
                        padding: '0.5rem 1rem',
                        fontFamily: "'Urbanist', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.9375rem',
                        color: 'rgba(255,255,255,0.85)',
                        backgroundColor: 'rgba(0,234,211,0.05)',
                      }}
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── BATTERIES ── */}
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
                Battery Storage
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}
              >
                STORE YOUR OWN POWER
              </h2>
              <p
                style={{
                  color: 'rgba(255,255,255,0.65)',
                  fontFamily: "'Urbanist', sans-serif",
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  maxWidth: '640px',
                  margin: '0 auto',
                }}
              >
                Solar panels alone leave you dependent on the grid after dark. Add a battery and you're genuinely
                free — storing surplus power during the day and drawing on it all night. That's real energy independence.
              </p>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {batteryBrands.map((brand) => (
                <div
                  key={brand}
                  style={{
                    backgroundColor: '#141414',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    padding: '1.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.875rem',
                  }}
                >
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: '#00EAD3',
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: '#FFFFFF',
                    }}
                  >
                    {brand}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY SOLAR ── */}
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
                Why Go Solar
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95 }}
              >
                FOUR REASONS TO STOP WAITING
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {whySolar.map((item) => (
                <div
                  key={item.heading}
                  style={{
                    backgroundColor: '#1E1E1E',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    padding: '2rem',
                    borderTop: '3px solid #00EAD3',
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

        {/* ── PROCESS ── */}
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
                How It Works
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95 }}
              >
                FROM QUOTE TO POWER IN 4 STEPS
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {steps.map((step) => (
                <div
                  key={step.number}
                  style={{
                    backgroundColor: '#141414',
                    borderRadius: '8px',
                    padding: '2rem',
                    position: 'relative',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'Impact, sans-serif',
                      fontSize: '3.5rem',
                      color: 'rgba(0,234,211,0.15)',
                      lineHeight: 1,
                      marginBottom: '1rem',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {step.number}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 800,
                      fontSize: '1.125rem',
                      color: '#FFFFFF',
                      marginBottom: '0.75rem',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.6)',
                      fontFamily: "'Urbanist', sans-serif",
                      fontSize: '0.9375rem',
                      lineHeight: 1.7,
                    }}
                  >
                    {step.body}
                  </p>
                </div>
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
              READY TO GO SOLAR?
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
              Talk to our team. No pressure. No waffle. Just honest advice and a system designed for your home.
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
