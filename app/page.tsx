import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import HomeClient from '@/components/HomeClient';

export const metadata: Metadata = {
  title: 'Lightning Energy | Own Your Power — Solar, Batteries & Clean Energy',
  description:
    'Australia\'s trusted clean energy installer. Solar panels, battery storage, heat pumps, EV chargers and air conditioning. CEC Accredited. 200+ 5-star reviews. Call 1300 009 272.',
  openGraph: {
    title: 'Lightning Energy | Own Your Power',
    description:
      'Stop funding energy companies. Start owning your future. Solar, batteries, heat pumps and EV chargers across Melbourne, Brisbane, Adelaide and Sydney.',
    url: 'https://lightning-energy.com.au',
    siteName: 'Lightning Energy',
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lightning Energy | Own Your Power',
    description:
      'Australia\'s trusted clean energy installer. Solar, batteries, heat pumps and EV chargers.',
  },
  alternates: {
    canonical: 'https://lightning-energy.com.au',
  },
};

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <HomeClient />
      </main>
      <Footer />
    </>
  );
}
