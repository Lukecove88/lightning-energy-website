import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Customer Reviews | 200+ Five Star Ratings | Lightning Energy",
  description:
    "See why Australians trust Lightning Energy. 200+ verified 5-star Google and SolarQuotes reviews across Melbourne, Brisbane, Adelaide and Sydney.",
  openGraph: {
    title: "Customer Reviews | 200+ Five Star Ratings | Lightning Energy",
    description:
      "200+ verified 5-star reviews from happy solar and battery customers across Australia.",
    url: "https://lightning-energy.com.au/reviews",
    siteName: "Lightning Energy",
    type: "website",
  },
};

const reviews = [
  {
    name: "James Whitfield",
    location: "Melbourne, VIC",
    platform: "Google",
    quote:
      "Absolute pros from start to finish. The team assessed our home, recommended a 10 kW system with a Powerwall, and had it all done in a single day. Our electricity bill dropped from $480 to under $40 last quarter. Couldn't be happier.",
  },
  {
    name: "Priya Sharma",
    location: "Brisbane, QLD",
    platform: "SolarQuotes",
    quote:
      "I got three quotes and Lightning Energy stood out immediately — they actually took the time to explain the different options instead of just pushing the most expensive package. Install was clean, quick, and the app is brilliant.",
  },
  {
    name: "Tom and Kath O'Brien",
    location: "Adelaide, SA",
    platform: "Google",
    quote:
      "We've been through two blackout events since getting the Powerwall 3 installed and didn't even notice the grid went down. The system just kicked in seamlessly. Brilliant bit of kit and the Lightning Energy crew set it up perfectly.",
  },
  {
    name: "David Nguyen",
    location: "Sydney, NSW",
    platform: "Google",
    quote:
      "Responded to my enquiry within an hour, site assessment booked for the next day. Panels and battery were on the roof and commissioned within the week. Super professional, clean job, no mess left behind. 10/10.",
  },
  {
    name: "Sandra Kowalski",
    location: "Melbourne, VIC",
    platform: "SolarQuotes",
    quote:
      "The difference in our bills has been incredible. We export more than we consume most months now. The team was respectful of our home, wore boot covers inside, and tidied up perfectly. Recommend without hesitation.",
  },
  {
    name: "Michael Trần",
    location: "Brisbane, QLD",
    platform: "Google",
    quote:
      "Had quotes from five installers. Lightning Energy's proposal was the most detailed and clearly explained. Six months later we've saved over $1,200 on power. The SolarEdge monitoring portal is really impressive too.",
  },
  {
    name: "Leonie Barker",
    location: "Adelaide, SA",
    platform: "Google",
    quote:
      "As a single mum I was nervous about a big installation but the team made the whole process stress-free. They handled all the paperwork with SA Power Networks, and my two teenage kids are now obsessed with watching the solar production app.",
  },
  {
    name: "Chris and Mel Fordham",
    location: "Sydney, NSW",
    platform: "SolarQuotes",
    quote:
      "Third solar company I've used across two properties. By far the best experience. They arrived on time, finished early, and the system was producing power before they even left the driveway. Our Ausgrid export application was sorted in days.",
  },
  {
    name: "Ravi Iyer",
    location: "Melbourne, VIC",
    platform: "Google",
    quote:
      "The Tesla Powerwall 3 setup is exceptional. Having the solar inverter built in makes so much sense — one app, one warranty, one point of contact. Lightning Energy clearly know Tesla systems inside out. Great team, great result.",
  },
  {
    name: "Anita Johansson",
    location: "Brisbane, QLD",
    platform: "SolarQuotes",
    quote:
      "I was sceptical about battery payback periods but the Lightning Energy consultant ran through the numbers honestly and transparently. No overselling. Just facts. The install itself was done in one day and everything worked perfectly.",
  },
  {
    name: "Ben Castillo",
    location: "Sydney, NSW",
    platform: "Google",
    quote:
      "Upgraded from an old system to a full Jinko/SolarEdge/Powerwall 3 setup. The difference is night and day. The new system is silent, the monitoring is detailed, and we're basically off-grid during daylight hours now. Phenomenal work.",
  },
  {
    name: "Karen and Paul Hughes",
    location: "Adelaide, SA",
    platform: "Google",
    quote:
      "We were referred by our neighbours who had a great experience, and we're glad we listened. The installation team was polite, efficient, and incredibly tidy. System has been running flawlessly for four months. Bills practically gone.",
  },
];

const stats = [
  { value: "200+", label: "Google Reviews" },
  { value: "5.0", label: "Average Rating" },
  { value: "Verified", label: "SolarQuotes Partner" },
  { value: "10 Yrs", label: "Trusted Installer" },
];

function StarRow({ color = "#00EAD3" }: { color?: string }) {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function PlatformBadge({ platform }: { platform: string }) {
  const isGoogle = platform === "Google";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.375rem",
        backgroundColor: isGoogle
          ? "rgba(66,133,244,0.12)"
          : "rgba(0,234,211,0.1)",
        border: `1px solid ${isGoogle ? "rgba(66,133,244,0.3)" : "rgba(0,234,211,0.25)"}`,
        borderRadius: "100px",
        padding: "0.25rem 0.75rem",
        fontFamily: "'Urbanist', sans-serif",
        fontWeight: 600,
        fontSize: "0.75rem",
        letterSpacing: "0.05em",
        color: isGoogle ? "#6aaef5" : "#00EAD3",
      }}
    >
      {isGoogle ? "★ Google" : "✓ SolarQuotes"}
    </span>
  );
}

export default function ReviewsPage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "#0a0a0a",
          padding: "7rem 1.5rem 5.5rem",
          textAlign: "center",
        }}
      >
        {/* Aqua star decoration */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "6px",
            marginBottom: "1.5rem",
          }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="#00EAD3"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              style={{
                filter: "drop-shadow(0 0 6px rgba(0,234,211,0.6))",
              }}
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>

        <h1
          className="font-headline"
          style={{
            fontSize: "clamp(2.5rem, 9vw, 6.5rem)",
            lineHeight: 0.92,
            letterSpacing: "0.04em",
            color: "#FFFFFF",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
          }}
        >
          200+
          <br />
          <span style={{ color: "#00EAD3" }}>FIVE STAR</span>
          <br />
          REVIEWS
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            color: "rgba(255,255,255,0.7)",
            maxWidth: "540px",
            margin: "0 auto",
            lineHeight: 1.65,
          }}
        >
          Real customers. Real savings. Real results. Here&apos;s what
          Australians are saying about their Lightning Energy experience.
        </p>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "#00EAD3",
          padding: "0",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              style={{
                padding: "2rem 1.5rem",
                textAlign: "center",
                borderRight:
                  i < stats.length - 1
                    ? "1px solid rgba(30,30,30,0.15)"
                    : "none",
              }}
            >
              <p
                className="font-headline"
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                  color: "#1E1E1E",
                  lineHeight: 1,
                  marginBottom: "0.375rem",
                  letterSpacing: "0.02em",
                }}
              >
                {s.value}
              </p>
              <p
                style={{
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  color: "rgba(30,30,30,0.7)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: stack to 2 columns */}
        <style>{`
          @media (max-width: 640px) {
            .stats-grid {
              grid-template-columns: 1fr 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* ── REVIEW GRID ───────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "#1E1E1E",
          padding: "5.5rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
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
              Verified Reviews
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
              WHAT OUR CUSTOMERS SAY
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {reviews.map((review) => (
              <article
                key={`${review.name}-${review.location}`}
                style={{
                  backgroundColor: "#141414",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "10px",
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.125rem",
                }}
              >
                {/* Stars + platform */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <StarRow />
                  <PlatformBadge platform={review.platform} />
                </div>

                {/* Quote */}
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.9375rem",
                    color: "rgba(255,255,255,0.78)",
                    lineHeight: 1.75,
                    flex: 1,
                  }}
                >
                  &ldquo;{review.quote}&rdquo;
                </p>

                {/* Author */}
                <div
                  style={{
                    paddingTop: "1rem",
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.9375rem",
                      color: "#FFFFFF",
                      marginBottom: "0.125rem",
                    }}
                  >
                    {review.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.8125rem",
                      color: "#808285",
                    }}
                  >
                    {review.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "#141414",
          padding: "5.5rem 1.5rem",
          textAlign: "center",
          borderTop: "1px solid rgba(0,234,211,0.12)",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          {/* Aqua stars */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "5px",
              marginBottom: "1.75rem",
            }}
          >
            <StarRow />
          </div>

          <h2
            className="font-headline"
            style={{
              fontSize: "clamp(2rem, 5.5vw, 3.75rem)",
              lineHeight: 1,
              textTransform: "uppercase",
              color: "#FFFFFF",
              letterSpacing: "0.04em",
              marginBottom: "1.25rem",
            }}
          >
            JOIN THOUSANDS OF
            <br />
            <span style={{ color: "#00EAD3" }}>HAPPY CUSTOMERS</span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
            }}
          >
            Ready to own your power and slash your energy bills? Get a free,
            no-obligation assessment from our team today.
          </p>
          <Link
            href="/contact"
            style={{
              backgroundColor: "#00EAD3",
              color: "#1E1E1E",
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
