import type { Metadata } from "next";
import { Urbanist, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lightning Energy | Solar, Batteries & Clean Energy",
  description:
    "Australia's trusted clean energy installer. Solar panels, batteries, heat pumps, EV chargers & air conditioning. CEC accredited. 200+ 5-star reviews.",
  keywords: [
    "solar panels",
    "solar batteries",
    "Tesla Powerwall",
    "heat pumps",
    "EV chargers",
    "air conditioning",
    "clean energy",
    "Melbourne",
    "Brisbane",
    "Adelaide",
    "Sydney",
  ],
  openGraph: {
    title: "Lightning Energy | Solar, Batteries & Clean Energy",
    description:
      "Australia's trusted clean energy installer. Solar panels, batteries, heat pumps, EV chargers & air conditioning. CEC accredited. 200+ 5-star reviews.",
    url: "https://lightning-energy.com.au",
    siteName: "Lightning Energy",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/images/primary-aqua-white.png",
        width: 1200,
        height: 630,
        alt: "Lightning Energy – Clean Energy Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lightning Energy | Solar, Batteries & Clean Energy",
    description:
      "Australia's trusted clean energy installer. 200+ 5-star reviews.",
  },
  metadataBase: new URL("https://lightning-energy.com.au"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${inter.variable} h-full antialiased`}
    >
      <body
        style={{
          backgroundColor: "#1E1E1E",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <Nav />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
