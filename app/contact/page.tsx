import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Free Energy Assessment | Lightning Energy",
  description:
    "Get a free, no-obligation solar and battery quote from Lightning Energy. Offices in Melbourne, Brisbane, Adelaide and Sydney. Call 1300 009 272 or fill in our online form.",
  openGraph: {
    title: "Contact Us | Free Energy Assessment | Lightning Energy",
    description:
      "Get a free, no-obligation solar and battery quote from Lightning Energy. Offices across Australia.",
    url: "https://lightning-energy.com.au/contact",
    siteName: "Lightning Energy",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
