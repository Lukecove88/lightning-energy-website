import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Hot Water Heat Pumps | Lightning Energy',
  description:
    'Heat pump hot water systems installed by CEC-accredited electricians. Up to 70% more efficient than electric. iStore, Stiebel Eltron, Reclaim, Apricus, Haier. Get a quote.',
  openGraph: {
    title: 'Hot Water Heat Pumps | Lightning Energy',
    description:
      'Stop wasting money heating water the old way. Heat pumps are up to 70% more efficient than electric systems and pair perfectly with solar.',
    siteName: 'Lightning Energy',
  },
};

const heatPumpBrands = [
  {
    name: 'iStore',
    description:
      'Australian-designed and built, iStore heat pumps are purpose-engineered for our climate — with a strong track record on efficiency and reliability.',
  },
  {
    name: 'Stiebel Eltron',
    description:
      'German-engineered precision. Stiebel Eltron produces some of the most efficient and durable heat pump systems available in Australia.',
  },
  {
    name: 'Apricus',
    description:
      'Apricus combines heat pump technology with a focus on Australian conditions — dependable performance across a wide range of climates.',
  },
  {
    name: 'Reclaim Energy',
    description:
      'Reclaim CO₂ heat pump systems operate efficiently even in cold climates, with some of the best COP ratings on the market.',
  },
  {
    name: 'Haier',
    description:
      'Proven global technology at a competitive price point. Haier heat pumps deliver solid efficiency for budget-conscious households.',
  },
];

const benefits = [
  {
    icon: '💡',
    heading: 'Energy Efficiency',
    body: 'Heat pumps move heat rather than generate it. For every unit of electricity used, you get up to 3–4 units of hot water energy in return.',
  },
  {
    icon: '💰',
    heading: 'Government Rebates Available',
    body: 'Eligible systems qualify for Victorian Energy Upgrades (VEU) and Small-scale Technology Certificates (STCs). Speak to us about what applies to your home.',
  },
  {
    icon: '📅',
    heading: 'Long Lifespan',
    body: 'Quality heat pump systems are built to last 15+ years with minimal maintenance — far longer than a standard electric storage system.',
  },
  {
    icon: '☀️',
    heading: 'Pairs with Solar',
    body: 'Schedule your heat pump to run during daylight hours and power your hot water almost entirely from your rooftop solar. Near-zero running cost.',
  },
];

const installSteps = [
  { number: '01', title: 'Assessment', body: 'We assess your current hot water setup, energy usage, and whether your roof solar can cover the load.' },
  { number: '02', title: 'Supply & Install', body: 'We handle delivery, installation, and all electrical connections. Compliant, clean, done in a day.' },
  { number: '03', title: 'Handover', body: "We set your system timer for solar integration, explain the controls, and you're done. Hot water, sorted." },
];

export default function HeatPumpsPage() {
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
              bottom: '-15%',
              left: '-5%',
              width: '600px',
              height: '600px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,234,211,0.07) 0%, transparent 70%)',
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
              Hot Water Heat Pumps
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
              HOT WATER.<br />
              <span style={{ color: '#00EAD3' }}>POWERED</span><br />
              BY AIR.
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
              Your old electric hot water system is one of the biggest energy drains in your home.
              A heat pump cuts that cost by up to 70% — without touching your comfort.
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

        {/* ── WHAT IS A HEAT PUMP ── */}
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
                  The Technology
                </p>
                <h2
                  className="font-headline"
                  style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}
                >
                  HOW A HEAT PUMP WORKS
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
                  A heat pump doesn't burn anything or generate heat from scratch. It works like a refrigerator in
                  reverse — extracting ambient heat from the outside air and transferring it into your water tank.
                  Even on a cool winter day, there's enough thermal energy in the air to do the job.
                </p>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: '1.0625rem',
                    lineHeight: 1.75,
                  }}
                >
                  The result: up to{' '}
                  <strong style={{ color: '#00EAD3' }}>70% more efficient than a conventional electric storage system</strong>.
                  Same hot water. Fraction of the energy.
                </p>
              </div>
              <div
                style={{
                  backgroundColor: '#141414',
                  borderRadius: '8px',
                  padding: '2.5rem',
                  border: '1px solid rgba(0,234,211,0.2)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                  }}
                >
                  {[
                    { stat: 'Up to 70%', label: 'more efficient than electric' },
                    { stat: '3–4x', label: 'energy output per unit of electricity' },
                    { stat: '15+ years', label: 'typical system lifespan' },
                    { stat: '$0', label: 'running cost when powered by solar' },
                  ].map((item) => (
                    <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span
                        style={{
                          fontFamily: 'Impact, sans-serif',
                          fontSize: '2rem',
                          color: '#00EAD3',
                          letterSpacing: '0.02em',
                        }}
                      >
                        {item.stat}
                      </span>
                      <span
                        style={{
                          color: 'rgba(255,255,255,0.55)',
                          fontFamily: "'Urbanist', sans-serif",
                          fontSize: '0.9375rem',
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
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
                BRANDS WE INSTALL
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {heatPumpBrands.map((brand) => (
                <div
                  key={brand.name}
                  style={{
                    backgroundColor: '#1E1E1E',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    padding: '2rem',
                    borderTop: '3px solid #00EAD3',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      color: '#FFFFFF',
                      marginBottom: '0.875rem',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {brand.name}
                  </h3>
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.6)',
                      fontFamily: "'Urbanist', sans-serif",
                      fontSize: '0.9375rem',
                      lineHeight: 1.7,
                    }}
                  >
                    {brand.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BENEFITS ── */}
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
                Benefits
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95 }}
              >
                WHY UPGRADE NOW
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {benefits.map((item) => (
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

        {/* ── REBATES ── */}
        <section
          style={{
            backgroundColor: '#141414',
            padding: '6rem 1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}
        >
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
              Rebates &amp; Incentives
            </p>
            <h2
              className="font-headline"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}
            >
              GOVERNMENT SUPPORT IS AVAILABLE
            </h2>
            <p
              style={{
                color: 'rgba(255,255,255,0.65)',
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1.0625rem',
                lineHeight: 1.75,
                marginBottom: '1.25rem',
              }}
            >
              Eligible heat pump hot water systems qualify for{' '}
              <strong style={{ color: '#FFFFFF' }}>Victorian Energy Upgrades (VEU)</strong> incentives, reducing the
              upfront cost significantly for Victorian households.
            </p>
            <p
              style={{
                color: 'rgba(255,255,255,0.65)',
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1.0625rem',
                lineHeight: 1.75,
                marginBottom: '2rem',
              }}
            >
              Across Australia, heat pump systems also qualify for{' '}
              <strong style={{ color: '#FFFFFF' }}>Small-scale Technology Certificates (STCs)</strong> under the
              federal government's renewable energy scheme — applied as a point-of-sale discount. Ask us what applies
              to your property.
            </p>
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
              Find Out What You Qualify For
            </Link>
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
                Installation
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95 }}
              >
                THREE STEPS. DONE.
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {installSteps.map((step) => (
                <div
                  key={step.number}
                  style={{
                    backgroundColor: '#141414',
                    borderRadius: '8px',
                    padding: '2rem',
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
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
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
              DITCH YOUR OLD HOT WATER SYSTEM.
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
              Get a free quote on a heat pump that fits your home, your solar, and your budget.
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
