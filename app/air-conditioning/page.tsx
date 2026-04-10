import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Air Conditioning Installation | Lightning Energy',
  description:
    'Split system, ducted and multi-head air conditioning installed by licensed electricians. Daikin, Mitsubishi Electric, Fujitsu. Powered by your solar. Get a quote.',
  openGraph: {
    title: 'Air Conditioning Installation | Lightning Energy',
    description:
      'Stay comfortable year-round without the power bill. Premium air conditioning installed right — and powered by your solar.',
    siteName: 'Lightning Energy',
  },
};

const acTypes = [
  {
    type: 'Split Systems',
    icon: '❄️',
    description:
      "The most popular choice for Australian homes. A split system pairs an indoor wall unit with an outdoor compressor to efficiently heat and cool a single room or open-plan space. Quick to install, whisper-quiet, and incredibly efficient.",
    bestFor: 'Bedrooms, living rooms, home offices',
  },
  {
    type: 'Ducted Air Con',
    icon: '🏠',
    description:
      "Control the climate of your entire home from a single system. Ducted air conditioning runs through concealed ductwork in your ceiling, delivering conditioned air to every room. Zoning lets you heat or cool only the spaces you're using.",
    bestFor: 'Whole-home climate control, new builds, renovations',
  },
  {
    type: 'Multi-Head Systems',
    icon: '🔁',
    description:
      "One outdoor unit powering multiple indoor heads across different rooms — each with its own independent control. The smart solution when you need multi-room coverage without the cost and complexity of full ducted.",
    bestFor: 'Multiple rooms, apartments, smaller homes',
  },
];

const brands = [
  {
    name: 'Daikin',
    origin: 'Japanese Engineering',
    description:
      "Daikin is the world's leading air conditioning brand for good reason. Exceptional energy efficiency, bulletproof reliability, and industry-leading inverter technology. Our most recommended brand for residential installs.",
  },
  {
    name: 'Mitsubishi Electric',
    origin: 'Japanese Precision',
    description:
      'Mitsubishi Electric air conditioners are synonymous with quiet operation and extreme efficiency. Their Hyper-Heating technology performs in temperatures as low as -25°C — and cools just as impressively in summer.',
  },
  {
    name: 'Fujitsu',
    origin: 'Proven Performance',
    description:
      'Fujitsu delivers premium comfort with a strong focus on air quality and efficiency. Their systems are consistently rated among the best in Australia for both performance and long-term reliability.',
  },
];

const benefits = [
  {
    icon: '📊',
    heading: 'Maximum Efficiency',
    body: 'Modern inverter air conditioners are dramatically more efficient than older fixed-speed units. The right system will heat and cool for a fraction of the running cost you might expect.',
  },
  {
    icon: '🛋️',
    heading: 'Year-Round Comfort',
    body: 'A single unit provides both heating and cooling. No separate heater. No extra running costs in winter. One clean, powerful solution for every season.',
  },
  {
    icon: '🏡',
    heading: 'Adds Property Value',
    body: 'Quality air conditioning is one of the most sought-after features in Australian real estate. A well-installed system increases appeal and resale value.',
  },
  {
    icon: '💨',
    heading: 'Improved Air Quality',
    body: 'Built-in filtration captures dust, allergens, and airborne particles. Breathe cleaner air while staying comfortable. Especially valuable for allergy sufferers.',
  },
];

export default function AirConditioningPage() {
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
              top: '-10%',
              right: '0%',
              width: '650px',
              height: '650px',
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
              Air Conditioning
            </p>
            <h1
              className="font-headline"
              style={{
                fontSize: 'clamp(3rem, 9vw, 6.5rem)',
                lineHeight: 0.92,
                fontWeight: 900,
                marginBottom: '1.5rem',
                maxWidth: '800px',
              }}
            >
              CLIMATE.<br />
              <span style={{ color: '#00EAD3' }}>CONTROLLED.</span>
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
              Premium air conditioning installed by licensed electricians — and when paired with solar,
              powered by your own rooftop. Year-round comfort without the year-round power bills.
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

        {/* ── TYPES ── */}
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
                System Types
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95, marginBottom: '1rem' }}
              >
                FIND THE RIGHT FIT
              </h2>
              <p
                style={{
                  color: 'rgba(255,255,255,0.55)',
                  fontFamily: "'Urbanist', sans-serif",
                  fontSize: '1rem',
                  maxWidth: '560px',
                  margin: '0 auto',
                }}
              >
                Not every home needs the same solution. We specify what actually fits your space, your usage, and your budget.
              </p>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {acTypes.map((item) => (
                <div
                  key={item.type}
                  style={{
                    backgroundColor: '#141414',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    padding: '2.25rem',
                    borderTop: '3px solid #00EAD3',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                  }}
                >
                  <div style={{ fontSize: '2.25rem' }}>{item.icon}</div>
                  <h3
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      color: '#FFFFFF',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {item.type}
                  </h3>
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.6)',
                      fontFamily: "'Urbanist', sans-serif",
                      fontSize: '0.9375rem',
                      lineHeight: 1.75,
                      flex: 1,
                    }}
                  >
                    {item.description}
                  </p>
                  <div
                    style={{
                      borderTop: '1px solid rgba(255,255,255,0.08)',
                      paddingTop: '1rem',
                    }}
                  >
                    <span
                      style={{
                        color: 'rgba(255,255,255,0.4)',
                        fontFamily: "'Urbanist', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Best for:
                    </span>{' '}
                    <span
                      style={{
                        color: '#00EAD3',
                        fontFamily: "'Urbanist', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.875rem',
                      }}
                    >
                      {item.bestFor}
                    </span>
                  </div>
                </div>
              ))}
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
                Brands
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95 }}
              >
                ONLY THE BEST. NO COMPROMISES.
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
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
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 800,
                      fontSize: '1.5rem',
                      color: '#FFFFFF',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {brand.name}
                  </h3>
                  <p
                    style={{
                      color: '#00EAD3',
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      marginBottom: '1.25rem',
                    }}
                  >
                    {brand.origin}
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

        {/* ── WHY WITH SOLAR ── */}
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
                  The Solar Advantage
                </p>
                <h2
                  className="font-headline"
                  style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}
                >
                  RUN YOUR AIR CON ON SUNSHINE.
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
                  Hot summer days are when your air conditioner runs hardest — and they're also when your solar panels
                  generate the most power. That's not a coincidence. It's an opportunity.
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
                  When you combine solar with a modern inverter air conditioner, you run your cooling from your rooftop
                  — not from the grid. On a full-sun day, your air con could effectively cost you nothing.
                </p>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: '1.0625rem',
                    lineHeight: 1.75,
                  }}
                >
                  We install both solar and air conditioning, so we design them to work together. That's the Lightning
                  Energy difference.
                </p>
              </div>
              <div
                style={{
                  backgroundColor: '#141414',
                  borderRadius: '8px',
                  padding: '2.5rem',
                  border: '1px solid rgba(0,234,211,0.15)',
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Urbanist', sans-serif",
                    fontWeight: 800,
                    fontSize: '1.125rem',
                    color: '#FFFFFF',
                    marginBottom: '1.5rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  The Solar + Air Con Stack
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {[
                    {
                      step: '1',
                      title: 'Solar panels generate power during the day',
                      detail: 'Peak solar hours align with peak air conditioning demand in summer.',
                    },
                    {
                      step: '2',
                      title: 'Inverter AC draws from solar first',
                      detail: 'Your system uses self-generated solar before pulling from the grid.',
                    },
                    {
                      step: '3',
                      title: 'Battery covers the evenings (optional)',
                      detail: 'Add storage and run your air con well into the evening on stored solar.',
                    },
                    {
                      step: '4',
                      title: 'Grid only as a fallback',
                      detail: 'On overcast days, the grid tops you up. You stay comfortable regardless.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        alignItems: 'flex-start',
                      }}
                    >
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          backgroundColor: '#00EAD3',
                          color: '#1E1E1E',
                          fontFamily: "'Urbanist', sans-serif",
                          fontWeight: 800,
                          fontSize: '0.8125rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        {item.step}
                      </div>
                      <div>
                        <p
                          style={{
                            fontFamily: "'Urbanist', sans-serif",
                            fontWeight: 700,
                            fontSize: '0.9375rem',
                            color: '#FFFFFF',
                            marginBottom: '0.25rem',
                          }}
                        >
                          {item.title}
                        </p>
                        <p
                          style={{
                            color: 'rgba(255,255,255,0.5)',
                            fontFamily: "'Urbanist', sans-serif",
                            fontSize: '0.875rem',
                            lineHeight: 1.65,
                          }}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── BENEFITS ── */}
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
                Benefits
              </p>
              <h2
                className="font-headline"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 0.95 }}
              >
                MORE THAN JUST TEMPERATURE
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
                    backgroundColor: '#1E1E1E',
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
              BEAT THE HEAT. SLASH THE BILL.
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
              Talk to our team about the right system for your home. No guesswork — just the right answer, first time.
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
