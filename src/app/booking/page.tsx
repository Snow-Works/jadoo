// The booking page UI
import { Suspense } from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import BookingWizard from '@/components/booking/BookingWizard';

export const metadata: Metadata = {
  title: 'Booking | Jadoo Travel',
  description: 'Complete your flight booking with Jadoo.',
};

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <div style={{ padding: '9rem 5%', textAlign: 'center' }}>
            Loading booking…
          </div>
        }
      >
        <BookingWizard />
      </Suspense>
    </>
  );
}
