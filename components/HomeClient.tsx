'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

// ─── Animation variants ────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

// ─── Icons (inline SVG) ───────────────────────────────────────────────────

const SolarIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="18" cy="18" r="7" stroke="#00EAD3" strokeWidth="2" />
    <path d="M18 2v4M18 30v4M2 18h4M30 18h4M6.34 6.34l2.83 2.83M26.83 26.83l2.83 2.83M26.83 9.17l-2.83 2.83M9.17 26.83l-2.83 2.83" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const BatteryIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="10" width="24" height="16" rx="2" stroke="#00EAD3" strokeWidth="2" />
    <path d="M28 14v8" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" />
    <rect x="30" y="14" width="3" height="8" rx="1" fill="#00EAD3" />
    <path d="M16 14v8M12 18h8" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const HeatPumpIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="8" width="28" height="20" rx="3" stroke="#00EAD3" strokeWidth="2" />
    <circle cx="14" cy="18" r="4" stroke="#00EAD3" strokeWidth="2" />
    <path d="M22 13h5M22 18h5M22 23h5" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const EVIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="6" y="12" width="24" height="14" rx="3" stroke="#00EAD3" strokeWidth="2" />
    <circle cx="11" cy="26" r="3" stroke="#00EAD3" strokeWidth="2" />
    <circle cx="25" cy="26" r="3" stroke="#00EAD3" strokeWidth="2" />
    <path d="M17 7l-3 5h6l-3 5" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AirConIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="9" width="28" height="12" rx="3" stroke="#00EAD3" strokeWidth="2" />
    <path d="M10 21v6M18 21v6M26 21v6" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 15h20" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const TeslaIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 4C10.268 4 4 10.268 4 18s6.268 14 14 14 14-6.268 14-14S25.732 4 18 4z" stroke="#00EAD3" strokeWidth="2" />
    <path d="M12 13h12M15 13l3 11 3-11" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="#00EAD3" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M9 1.5l2.163 4.38 4.837.703-3.5 3.41.826 4.814L9 12.585l-4.326 2.222.826-4.814L2 6.583l4.837-.703L9 1.5z" />
  </svg>
);

const ScrollChevron = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7 10l7 7 7-7" stroke="#00EAD3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────

const services = [
  {
    icon: <SolarIcon />,
    name: 'Solar & Batteries',
    desc: 'Cut your bills and store your own energy.',
    href: '/solar-batteries',
  },
  {
    icon: <HeatPumpIcon />,
    name: 'Heat Pumps',
    desc: 'Hot water for a fraction of the cost.',
    href: '/heat-pumps',
  },
  {
    icon: <EVIcon />,
    name: 'EV Chargers',
    desc: 'Charge at home on your own solar.',
    href: '/ev-chargers',
  },
  {
    icon: <AirConIcon />,
    name: 'Air Conditioning',
    desc: 'Efficient comfort, year-round.',
    href: '/air-conditioning',
  },
  {
    icon: <TeslaIcon />,
    name: 'Tesla Powerwall 3',
    desc: 'Australia\'s leading home battery system.',
    href: '/tesla-powerwall-3',
  },
];

const pillars = [
  {
    stat: '200+',
    label: '5-Star Reviews',
    desc: 'Verified on SolarQuotes and Google. Real customers, real results.',
  },
  {
    stat: 'CEC',
    label: 'Accredited Installers',
    desc: 'Every installation meets Australia\'s highest industry standard.',
  },
  {
    stat: '10yr',
    label: 'Workmanship Warranty',
    desc: 'We back our work. If something\'s wrong, we fix it. No excuses.',
  },
  {
    stat: '2017',
    label: 'Australian Owned',
    desc: 'Founded in Australia, for Australians. Not a franchise, not a call centre.',
  },
];

const testimonials = [
  {
    name: 'Mark T.',
    location: 'Melbourne, VIC',
    quote: 'Lightning Energy made the whole process dead simple. The crew were on time, clean, and the system has been flawless. My last bill was basically zero.',
  },
  {
    name: 'Sarah K.',
    location: 'Brisbane, QLD',
    quote: 'I got three quotes and these guys were the most straightforward — no pressure, no waffle. The install was done in a day. Couldn\'t be happier.',
  },
  {
    name: 'James & Fiona R.',
    location: 'Adelaide, SA',
    quote: 'After eight years of paying through the nose for power, we finally own our energy. Best investment we\'ve ever made in this house.',
  },
];

const servicesOverview = [
  {
    title: 'Solar Panels',
    copy: 'Turn your roof into a power station. Stop paying the grid and start owning every kilowatt you generate. Quality panels, expert installs, zero compromise.',
    href: '/solar-batteries',
  },
  {
    title: 'Battery Storage',
    copy: 'The grid goes down. Your power doesn\'t. Pair a battery with your solar and run on your own energy around the clock. True independence.',
    href: '/solar-batteries',
  },
  {
    title: 'Heat Pumps',
    copy: 'Hot water accounts for a massive chunk of your bill. A heat pump slashes that cost by up to 80%. One investment. Years of savings.',
    href: '/heat-pumps',
  },
  {
    title: 'EV Chargers',
    copy: 'Drive on sunshine. With a home EV charger connected to your solar, you\'re fuelling your car for almost nothing. Own your options.',
    href: '/ev-chargers',
  },
  {
    title: 'Air Conditioning',
    copy: 'High-efficiency split systems that keep you comfortable without punishing your power bill. Installed right, first time.',
    href: '/air-conditioning',
  },
];

// ─── Gradient colours for service overview placeholders ───────────────────

const placeholderGradients = [
  'linear-gradient(135deg, #1a2a2a 0%, #003d35 100%)',
  'linear-gradient(135deg, #1a1a2a 0%, #002a40 100%)',
  'linear-gradient(135deg, #2a1a1a 0%, #402000 100%)',
  'linear-gradient(135deg, #1a2a1a 0%, #003a20 100%)',
  'linear-gradient(135deg, #2a1a2a 0%, #30003a 100%)',
];

// ─── Component ────────────────────────────────────────────────────────────

export default function HomeClient() {
  return (
    <>
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section
        style={{
          minHeight: '100vh',
          backgroundColor: '#1E1E1E',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '6rem 1.5rem 4rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background grid texture */}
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

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          style={{ maxWidth: '900px', position: 'relative', zIndex: 1 }}
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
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
            The power starts with you
          </motion.p>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: 'Impact, "Arial Black", sans-serif',
              fontSize: 'clamp(3.5rem, 10vw, 7rem)',
              fontWeight: 900,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              lineHeight: 1.0,
              marginBottom: '1.5rem',
            }}
          >
            OWN YOUR{' '}
            <span style={{ color: '#00EAD3' }}>POWER</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: "'Urbanist', sans-serif",
              fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.75)',
              marginBottom: '2.5rem',
              maxWidth: '600px',
              margin: '0 auto 2.5rem',
              lineHeight: 1.6,
            }}
          >
            Stop funding energy companies. Start owning your future.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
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
                backgroundColor: '#00EAD3',
                color: '#1E1E1E',
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '0.9375rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                padding: '0.9rem 2rem',
                borderRadius: '4px',
                display: 'inline-block',
                transition: 'background-color 0.2s ease, transform 0.15s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#00c4b0';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#00EAD3';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
            >
              Get a Free Quote
            </Link>
            <Link
              href="/solar-batteries"
              style={{
                backgroundColor: 'transparent',
                color: '#00EAD3',
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: '0.9375rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                padding: '0.875rem 2rem',
                borderRadius: '4px',
                border: '2px solid #00EAD3',
                display: 'inline-block',
                transition: 'background-color 0.2s ease, color 0.2s ease, transform 0.15s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgba(0,234,211,0.1)';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
            >
              Explore Solar
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.25rem',
          }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ScrollChevron />
          </motion.div>
        </motion.div>
      </section>

      {/* ── 2. SERVICES STRIP ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#1E1E1E', padding: '2.5rem 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 1.5rem',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              minWidth: 'max-content',
            }}
          >
            {services.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                style={{ textDecoration: 'none', flex: '0 0 auto', width: '220px' }}
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    backgroundColor: '#242424',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '8px',
                    padding: '1.5rem 1.25rem',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = '#00EAD3';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
                  }}
                >
                  <div style={{ marginBottom: '0.875rem' }}>{s.icon}</div>
                  <h3
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: '#FFFFFF',
                      marginBottom: '0.375rem',
                    }}
                  >
                    {s.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.8125rem',
                      color: 'rgba(255,255,255,0.55)',
                      marginBottom: '0.875rem',
                      lineHeight: 1.5,
                    }}
                  >
                    {s.desc}
                  </p>
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      color: '#00EAD3',
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.8125rem',
                    }}
                  >
                    Learn more <ArrowRight />
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. WHY LIGHTNING ENERGY ─────────────────────────────────────── */}
      <section style={{ backgroundColor: '#141414', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              style={{
                fontFamily: 'Impact, "Arial Black", sans-serif',
                fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                fontWeight: 900,
                textTransform: 'uppercase',
                color: '#FFFFFF',
                textAlign: 'center',
                letterSpacing: '0.02em',
                marginBottom: '0.75rem',
              }}
            >
              Why 10,000+ Homeowners Choose Us
            </motion.h2>
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.5)',
                textAlign: 'center',
                marginBottom: '3.5rem',
              }}
            >
              No fluff. No pressure. Just clean energy done right.
            </motion.p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {pillars.map((p) => (
                <motion.div
                  key={p.label}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  style={{
                    backgroundColor: '#1E1E1E',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '8px',
                    padding: '2rem 1.5rem',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'Impact, "Arial Black", sans-serif',
                      fontSize: '2.5rem',
                      color: '#00EAD3',
                      letterSpacing: '0.02em',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {p.stat}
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
                    {p.label}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.875rem',
                      color: 'rgba(255,255,255,0.55)',
                      lineHeight: 1.6,
                    }}
                  >
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 4. TESTIMONIALS ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#1E1E1E', padding: '5rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              style={{
                fontFamily: 'Impact, "Arial Black", sans-serif',
                fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                fontWeight: 900,
                textTransform: 'uppercase',
                color: '#FFFFFF',
                textAlign: 'center',
                letterSpacing: '0.02em',
                marginBottom: '3rem',
              }}
            >
              What Our Customers Say
            </motion.h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {testimonials.map((t) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  style={{
                    backgroundColor: '#2A2A2A',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '8px',
                    padding: '2rem',
                  }}
                >
                  {/* Stars */}
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1.125rem' }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <StarIcon key={n} />
                    ))}
                  </div>
                  <p
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontSize: '1rem',
                      color: 'rgba(255,255,255,0.8)',
                      lineHeight: 1.7,
                      fontStyle: 'italic',
                      marginBottom: '1.5rem',
                    }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Urbanist', sans-serif",
                        fontWeight: 700,
                        fontSize: '0.9375rem',
                        color: '#FFFFFF',
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.8125rem',
                        color: 'rgba(255,255,255,0.45)',
                        marginTop: '0.125rem',
                      }}
                    >
                      {t.location}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 5. SERVICES OVERVIEW ────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#181818', padding: '5rem 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: 'Impact, "Arial Black", sans-serif',
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: 900,
              textTransform: 'uppercase',
              color: '#FFFFFF',
              letterSpacing: '0.02em',
              marginBottom: '3.5rem',
              textAlign: 'center',
            }}
          >
            Our Services
          </motion.h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {servicesOverview.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '2rem',
                  alignItems: 'center',
                }}
              >
                {/* Image placeholder — alternate order */}
                <div
                  style={{
                    order: i % 2 === 1 ? 2 : 1,
                    height: '260px',
                    borderRadius: '8px',
                    background: placeholderGradients[i % placeholderGradients.length],
                    border: '1px solid rgba(0,234,211,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Impact, "Arial Black", sans-serif',
                      fontSize: '1.125rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'rgba(0,234,211,0.3)',
                    }}
                  >
                    {item.title}
                  </span>
                </div>

                {/* Text */}
                <div style={{ order: i % 2 === 1 ? 1 : 2, padding: '0.5rem 0' }}>
                  <h3
                    style={{
                      fontFamily: 'Impact, "Arial Black", sans-serif',
                      fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.02em',
                      color: '#FFFFFF',
                      marginBottom: '1rem',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 500,
                      fontSize: '1.0625rem',
                      color: 'rgba(255,255,255,0.7)',
                      lineHeight: 1.7,
                      marginBottom: '1.5rem',
                    }}
                  >
                    {item.copy}
                  </p>
                  <Link
                    href={item.href}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      color: '#00EAD3',
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 700,
                      fontSize: '0.9375rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      borderBottom: '1px solid transparent',
                      transition: 'border-color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = '#00EAD3';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'transparent';
                    }}
                  >
                    Learn More <ArrowRight />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FINAL CTA ────────────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#00EAD3',
          padding: '5rem 1.5rem',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          style={{ maxWidth: '720px', margin: '0 auto' }}
        >
          <h2
            style={{
              fontFamily: 'Impact, "Arial Black", sans-serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              color: '#1E1E1E',
              marginBottom: '1rem',
            }}
          >
            Ready to Own Your Power?
          </h2>
          <p
            style={{
              fontFamily: "'Urbanist', sans-serif",
              fontWeight: 500,
              fontSize: '1.125rem',
              color: '#1E1E1E',
              opacity: 0.75,
              marginBottom: '2.25rem',
            }}
          >
            Get your free energy assessment today. No pressure, no waffle — just answers.
          </p>
          <Link
            href="/contact"
            style={{
              display: 'inline-block',
              backgroundColor: '#1E1E1E',
              color: '#00EAD3',
              fontFamily: "'Urbanist', sans-serif",
              fontWeight: 700,
              fontSize: '0.9375rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              padding: '0.9375rem 2.5rem',
              borderRadius: '4px',
              transition: 'background-color 0.2s ease, transform 0.15s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#000000';
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#1E1E1E';
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
            }}
          >
            Get Started
          </Link>
        </motion.div>
      </section>
    </>
  );
}
