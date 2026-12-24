'use client';

/**
full confirmation screen.

Shown after POST /api/bookings returns successfully. The booking
is already saved in localStorage. This screen presents it back
to the user with a prominent reference code and a way to view
all bookings in /dashboard.
 */

import Link from 'next/link';
import type { Booking } from '@/types/booking';
import styles from './steps.module.css';

export default function StepConfirmation({ booking }: { booking: Booking }) {
  // Use UTC to avoid off-by-one-day display bugs across timezones
  const prettyDate = new Date(booking.date).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <div className={styles.step}>
      {/* Success header */}
      <div className={styles.confirmationBox}>
        <div className={styles.successIcon}>✓</div>
        <h2 className={styles.stepTitle}>You&apos;re booked!</h2>
        <p className={styles.stepSub}>
          A confirmation email has been sent. Keep your reference safe.
        </p>
      </div>

      {/* Reference code */}
      <div className={styles.referenceBox}>
        <span>Booking reference</span>
        <strong>{booking.reference}</strong>
      </div>

      {/* Itinerary summary */}
      <div className={styles.itineraryGrid}>
        <div className={styles.itineraryItem}>
          <span>From</span>
          <strong>{booking.flight.fromCode}</strong>
        </div>
        <div className={styles.itineraryItem}>
          <span>To</span>
          <strong>{booking.flight.toCode}</strong>
        </div>
        <div className={styles.itineraryItem}>
          <span>Date</span>
          <strong>{prettyDate}</strong>
        </div>
        <div className={styles.itineraryItem}>
          <span>Flight</span>
          <strong>
            {booking.flight.airline} · {booking.flight.flightNumber}
          </strong>
        </div>
        <div className={styles.itineraryItem}>
          <span>Departs</span>
          <strong>{booking.flight.departTime}</strong>
        </div>
        <div className={styles.itineraryItem}>
          <span>Total paid</span>
          <strong style={{ color: 'var(--primary-coral)' }}>
            ${booking.totalPrice.toLocaleString()}
          </strong>
        </div>
      </div>

      {/* Passenger list with seat assignments */}
      <h3
        style={{
          margin: '0.5rem 0 0.8rem',
          color: 'var(--navy-dark)',
          fontSize: '1rem',
          fontWeight: 600,
        }}
      >
        Passengers
      </h3>

      {booking.passengers.map((p, i) => (
        <div
          key={i}
          className={styles.passengerBlock}
          style={{ padding: '1rem 1.2rem', marginBottom: '0.7rem' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div>
              <strong style={{ color: 'var(--navy-dark)' }}>
                {p.firstName} {p.lastName}
              </strong>
              <div
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.2rem',
                }}
              >
                {p.email} · {p.phone}
              </div>
            </div>
            <span className={styles.seatChip}>{booking.seats[i]}</span>
          </div>
        </div>
      ))}

      {/* CTAs */}
      <div className={styles.stepActions}>
        <Link href="/dashboard" className={styles.primaryBtn}>
          View my bookings →
        </Link>
        <Link href="/flights" className={styles.secondaryBtn}>
          Book another flight
        </Link>
      </div>
    </div>
  );
}
