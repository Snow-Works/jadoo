/** booking route (server component).
BookingClient uses useSearchParams, which requires a Suspense
boundary in Next.js App Router. We wrap it here.
 */

import { Suspense } from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BookingClient from '@/components/booking/BookingClient';

export const metadata: Metadata = {
  title: 'Book your flight | Jadoo Travel',
  description: 'Complete your booking in a few quick steps.',
};

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <div style={{ padding: '9rem 5%', minHeight: '60vh' }}>
            Loading booking…
          </div>
        }
      >
        <BookingClient />
      </Suspense>
      <Footer />
    </>
  );
}
