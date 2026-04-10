import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tesla Powerwall 3 | Certified Installer | Lightning Energy",
  description:
    "Tesla Powerwall 3 — the most advanced home battery yet. Built-in solar inverter, 13.5 kWh usable capacity, 11.5 kW continuous power. Lightning Energy is a certified Tesla installer across Australia.",
  openGraph: {
    title: "Tesla Powerwall 3 | Certified Installer | Lightning Energy",
    description:
      "Tesla Powerwall 3 — the most advanced home battery yet. Built-in solar inverter, 13.5 kWh usable capacity, 11.5 kW continuous power.",
    url: "https://lightning-energy.com.au/tesla-powerwall-3",
    siteName: "Lightning Energy",
    type: "website",
    images: [
      {
        url: "/images/pw3-hero.png",
        width: 1200,
        height: 630,
        alt: "Tesla Powerwall 3",
      },
    ],
  },
};

const features = [
  {
    icon: "⚡",
    title: "Built-In Solar Inverter",
    body: "Powerwall 3 eliminates the need for a separate solar inverter. One sleek unit handles both solar conversion and battery storage — fewer components, less to go wrong.",
  },
  {
    icon: "🏠",
    title: "Gateway Included",
    body: "The Powerwall Gateway is integrated into every unit. Whole-home backup, load management, and grid metering are all handled out of the box.",
  },
  {
    icon: "🌩️",
    title: "Storm Watch",
    body: "Using weather data, Powerwall 3 automatically charges to full capacity before a severe weather event, so you're protected before the grid goes down.",
  },
  {
    icon: "📱",
    title: "Tesla App Control",
    body: "Monitor solar generation, battery charge level, home consumption, and grid exports in real time from anywhere. Set preferences, schedule charging, and track savings.",
  },
  {
    icon: "🔋",
    title: "Fully Scalable",
    body: "Need more storage? Stack up to four Powerwall 3 units together. As your energy needs grow, your system can grow with them.",
  },
  {
    icon: "🛡️",
    title: "Premium Build Quality",
    body: "IP67 rated. Suitable for indoor or outdoor installation. Designed to withstand Australian conditions — heat, humidity, coastal salt air included.",
  },
];

const specs = [
  { label: "Usable Capacity", value: "13.5 kWh" },
  { label: "Continuous Power (On-Grid)", value: "11.5 kW" },
  { label: "Continuous Power (Backup)", value: "11.5 kW" },
  { label: "Peak Backup Power", value: "22 kW (10 sec)" },
  { label: "Solar Inverter Output", value: "Up to 20 kW DC input" },
  { label: "Round-Trip Efficiency", value: ">90%" },
  { label: "Operating Temperature", value: "-20°C to 50°C" },
  { label: "Warranty", value: "10 Years" },
  { label: "Installation", value: "Indoor / Outdoor" },
  { label: "IP Rating", value: "IP67 (Water & Dust Proof)" },
];

export default function TeslaPowerwall3Page() {
  return (
    <>
      {/* ── HERO ────────────────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          backgroundColor: "#0a0a0a",
        }}
      >
        <Image
          src="/images/pw3-hero.png"
          alt="Tesla Powerwall 3"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Dark gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.65) 0%, rgba(10,10,10,0.82) 60%, rgba(10,10,10,0.97) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            maxWidth: "900px",
            padding: "0 1.5rem",
          }}
        >
          <p
            style={{
              fontFamily: "'Urbanist', sans-serif",
              fontWeight: 600,
              fontSize: "0.875rem",
              letterSpacing: "0.2em",
              color: "#00EAD3",
              textTransform: "uppercase",
              marginBottom: "1.25rem",
            }}
          >
            Certified Tesla Installer
          </p>
          <h1
            className="font-headline"
            style={{
              fontSize: "clamp(3rem, 10vw, 7.5rem)",
              lineHeight: 0.92,
              letterSpacing: "0.04em",
              color: "#FFFFFF",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}
          >
            TESLA
            <br />
            <span style={{ color: "#00EAD3" }}>POWERWALL 3</span>
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              color: "rgba(255,255,255,0.8)",
              maxWidth: "620px",
              margin: "0 auto 2.5rem",
              lineHeight: 1.65,
            }}
          >
            The next generation of home energy storage. More power, smarter
            management, one unified system.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/contact"
              style={{
                backgroundColor: "#00EAD3",
                color: "#1E1E1E",
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 700,
                fontSize: "0.9375rem",
                letterSpacing: "0.1em",
                textDecoration: "none",
                padding: "1rem 2.25rem",
                borderRadius: "4px",
                display: "inline-block",
                textTransform: "uppercase",
              }}
            >
              GET A QUOTE
            </Link>
            <a
              href="#what-is-powerwall"
              style={{
                backgroundColor: "transparent",
                color: "#FFFFFF",
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 600,
                fontSize: "0.9375rem",
                letterSpacing: "0.08em",
                textDecoration: "none",
                padding: "1rem 2.25rem",
                borderRadius: "4px",
                border: "1px solid rgba(255,255,255,0.35)",
                display: "inline-block",
                textTransform: "uppercase",
              }}
            >
              LEARN MORE
            </a>
          </div>
        </div>
      </section>

      {/* ── WHAT IS POWERWALL 3 ─────────────────────────────────── */}
      <section
        id="what-is-powerwall"
        style={{
          backgroundColor: "#141414",
          padding: "6rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <p
            style={{
              fontFamily: "'Urbanist', sans-serif",
              fontWeight: 600,
              fontSize: "0.8125rem",
              letterSpacing: "0.2em",
              color: "#00EAD3",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            What Is It?
          </p>
          <h2
            className="font-headline"
            style={{
              fontSize: "clamp(2.25rem, 6vw, 4rem)",
              lineHeight: 1,
              textTransform: "uppercase",
              color: "#FFFFFF",
              marginBottom: "2rem",
              letterSpacing: "0.04em",
            }}
          >
            THE NEW GENERATION
            <br />
            <span style={{ color: "#00EAD3" }}>HOME BATTERY</span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.75,
              marginBottom: "1.5rem",
            }}
          >
            The Tesla Powerwall 3 is a complete rethinking of home energy storage.
            Unlike earlier generations that required a separate solar inverter, the
            Powerwall 3 integrates solar conversion and battery storage into a single
            unified system. That means fewer boxes on your wall, fewer points of
            failure, and a cleaner installation overall.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.75,
            }}
          >
            Designed for whole-home backup, it can keep your lights, fridge,
            appliances — even your air conditioner — running through a blackout. And
            because it charges from your solar panels first, you&apos;re drawing less
            from the grid and building real energy independence every single day.
          </p>
        </div>
      </section>

      {/* ── KEY SPECS ───────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "#1E1E1E",
          padding: "6rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 600,
                fontSize: "0.8125rem",
                letterSpacing: "0.2em",
                color: "#00EAD3",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Technical Specifications
            </p>
            <h2
              className="font-headline"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1,
                textTransform: "uppercase",
                color: "#FFFFFF",
                letterSpacing: "0.04em",
              }}
            >
              BY THE NUMBERS
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1px",
              backgroundColor: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            {specs.map((spec) => (
              <div
                key={spec.label}
                style={{
                  backgroundColor: "#141414",
                  padding: "1.75rem 2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.375rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                    color: "#808285",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  {spec.label}
                </span>
                <span
                  style={{
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: "1.625rem",
                    fontWeight: 700,
                    color: "#00EAD3",
                    lineHeight: 1.1,
                  }}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.8125rem",
              color: "#808285",
              textAlign: "center",
              marginTop: "1.25rem",
            }}
          >
            Specifications sourced from Tesla public product documentation. Subject
            to change. Contact us for configuration details specific to your home.
          </p>
        </div>
      </section>

      {/* ── PW3 MENU IMAGE ──────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "#0a0a0a",
          padding: "5rem 1.5rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'Urbanist', sans-serif",
              fontWeight: 600,
              fontSize: "0.8125rem",
              letterSpacing: "0.2em",
              color: "#00EAD3",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            System Overview
          </p>
          <h2
            className="font-headline"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              lineHeight: 1,
              textTransform: "uppercase",
              color: "#FFFFFF",
              letterSpacing: "0.04em",
              marginBottom: "2.5rem",
            }}
          >
            ONE SYSTEM. TOTAL CONTROL.
          </h2>
          <div
            style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 0 60px rgba(0,234,211,0.15)",
            }}
          >
            <Image
              src="/images/pw3-menu.png"
              alt="Tesla Powerwall 3 system overview"
              width={900}
              height={600}
              sizes="(max-width: 900px) 100vw, 900px"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>
      </section>

      {/* ── WHY POWERWALL 3 — FEATURE CARDS ────────────────────── */}
      <section
        style={{
          backgroundColor: "#141414",
          padding: "6rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 600,
                fontSize: "0.8125rem",
                letterSpacing: "0.2em",
                color: "#00EAD3",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Why Powerwall 3?
            </p>
            <h2
              className="font-headline"
              style={{
                fontSize: "clamp(2rem, 5.5vw, 3.75rem)",
                lineHeight: 1,
                textTransform: "uppercase",
                color: "#FFFFFF",
                letterSpacing: "0.04em",
              }}
            >
              BUILT FOR THE WAY
              <br />
              <span style={{ color: "#00EAD3" }}>YOU ACTUALLY LIVE</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {features.map((f) => (
              <div
                key={f.title}
                style={{
                  backgroundColor: "#1E1E1E",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "10px",
                  padding: "2rem",
                  transition: "border-color 0.2s ease",
                }}
              >
                <div
                  style={{
                    fontSize: "2rem",
                    marginBottom: "1rem",
                    lineHeight: 1,
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Urbanist', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    color: "#FFFFFF",
                    marginBottom: "0.75rem",
                    letterSpacing: "0.01em",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.9375rem",
                    color: "rgba(255,255,255,0.65)",
                    lineHeight: 1.7,
                  }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFIED INSTALLER ─────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "#1E1E1E",
          padding: "6rem 1.5rem",
          borderTop: "1px solid rgba(0,234,211,0.15)",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "1.5rem",
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.625rem",
              backgroundColor: "rgba(0,234,211,0.1)",
              border: "1px solid rgba(0,234,211,0.3)",
              borderRadius: "100px",
              padding: "0.5rem 1.25rem",
            }}
          >
            <span style={{ color: "#00EAD3", fontSize: "1rem" }}>✓</span>
            <span
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontWeight: 600,
                fontSize: "0.8125rem",
                letterSpacing: "0.15em",
                color: "#00EAD3",
                textTransform: "uppercase",
              }}
            >
              Tesla Certified Energy Installer
            </span>
          </div>

          <h2
            className="font-headline"
            style={{
              fontSize: "clamp(2rem, 5.5vw, 3.75rem)",
              lineHeight: 1,
              textTransform: "uppercase",
              color: "#FFFFFF",
              letterSpacing: "0.04em",
            }}
          >
            INSTALLED BY THE
            <br />
            <span style={{ color: "#00EAD3" }}>EXPERTS</span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.75,
              maxWidth: "680px",
            }}
          >
            Lightning Energy is a certified Tesla Powerwall installer. That means
            our electricians are trained and authorised by Tesla to install, commission
            and service Powerwall 3 systems. You get the full manufacturer warranty,
            correct system sizing, and a clean install done right the first time.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.75,
              maxWidth: "680px",
            }}
          >
            With offices in Melbourne, Brisbane, Adelaide, and Sydney, we install
            Powerwall 3 systems across Australia — from inner-city apartments to
            rural properties. We handle everything: site assessment, council approvals,
            grid connection, and aftercare.
          </p>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section
        style={{
          background: "linear-gradient(135deg, #00EAD3 0%, #00C4B0 100%)",
          padding: "5rem 1.5rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2
            className="font-headline"
            style={{
              fontSize: "clamp(2rem, 5.5vw, 3.75rem)",
              lineHeight: 1,
              textTransform: "uppercase",
              color: "#1E1E1E",
              letterSpacing: "0.04em",
              marginBottom: "1.25rem",
            }}
          >
            READY TO OWN
            <br />
            YOUR POWER?
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "rgba(30,30,30,0.8)",
              lineHeight: 1.65,
              marginBottom: "2.25rem",
            }}
          >
            Get a free, no-obligation assessment from our certified team. We&apos;ll
            design the right Powerwall 3 system for your home and give you a clear
            picture of your savings from day one.
          </p>
          <Link
            href="/contact"
            style={{
              backgroundColor: "#1E1E1E",
              color: "#FFFFFF",
              fontFamily: "'Urbanist', sans-serif",
              fontWeight: 700,
              fontSize: "1rem",
              letterSpacing: "0.1em",
              textDecoration: "none",
              padding: "1.125rem 2.75rem",
              borderRadius: "4px",
              display: "inline-block",
              textTransform: "uppercase",
            }}
          >
            GET MY FREE QUOTE
          </Link>
        </div>
      </section>
    </>
  );
}
