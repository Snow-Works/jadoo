import { Suspense } from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FlightsClient from '@/components/flights/FlightsClient';

export const metadata: Metadata = {
  title: 'Flights | Jadoo Travel',
  description: 'Search, compare and book flights worldwide with Jadoo.',
};

export default function FlightsPage() {
  return (
    <>
      <Navbar />
      {/* useSearchParams needs a Suspense boundary during build */}
      <Suspense
        fallback={<div style={{ padding: '8rem 5%' }}>Loading flights…</div>}
      >
        <FlightsClient />
      </Suspense>
      <Footer />
    </>
  );
}
