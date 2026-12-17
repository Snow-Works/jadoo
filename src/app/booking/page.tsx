import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <div
        style={{
          padding: '9rem 5% 6rem',
          textAlign: 'center',
          minHeight: '70vh',
        }}
      >
        <h1
          style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy-dark)' }}
        >
          Booking wizard coming in the next commit 🚧
        </h1>
        <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
          The multi-step flow (passenger details → seats → payment →
          confirmation) is next.
        </p>
        <p style={{ marginTop: '1.5rem' }}>
          <Link
            href="/flights"
            style={{ color: 'var(--primary-coral)', fontWeight: 600 }}
          >
            ← Back to flight search
          </Link>
        </p>
      </div>
    </>
  );
}
