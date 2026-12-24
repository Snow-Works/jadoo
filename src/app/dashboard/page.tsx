'use client';

/** dashboard user interface  shows bookings belonging to the CURRENTLY LOGGED IN user.

Why filter by userEmail?
localStorage is shared per-browser. If Jane signs up, books, logs
out, and Michael logs in on the same browser — Michael must NOT
see Jane's bookings. The filter `booking.userEmail === currentUser.email`
is the user boundary.

Why fetch /api/auth/me first?
We need to know who is logged in before we can filter. The
middleware already ensures they're authenticated, but we still
need their email to know which bookings are theirs.
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getBookings, clearUserBookings } from '@/lib/storage/bookings';
import type { Booking } from '@/types/booking';
import styles from './dashboard.module.css';

interface CurrentUser {
  email: string;
  name: string;
}

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<CurrentUser | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Get the current user
    fetch('/api/auth/me', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.user) {
          // Shouldn't happen (middleware protects this route)
          // but handle it defensively
          router.push('/login?redirect=/dashboard');
          return;
        }
        setUser(data.user);

        // 2. Load bookings and FILTER by this user's email
        const all = getBookings();
        const mine = all.filter((b) => b.userEmail === data.user.email);
        setBookings(mine);
      })
      .finally(() => setLoading(false));
  }, [router]);

  function handleClear() {
    if (!user) return;
    if (!confirm(`Clear all bookings for ${user.email}?`)) return;
    clearUserBookings(user.email);
    setBookings([]);
  }

  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.header}>
            <div>
              <h1>My bookings</h1>
              <p>
                {loading
                  ? 'Loading…'
                  : user
                    ? `${user.name} · ${bookings.length} booking${
                        bookings.length !== 1 ? 's' : ''
                      }`
                    : '—'}
              </p>
            </div>
            {!loading && bookings.length > 0 && (
              <button className={styles.clearBtn} onClick={handleClear}>
                Clear all
              </button>
            )}
          </div>

          {loading && (
            <div className={styles.empty}>
              <p>Loading your bookings…</p>
            </div>
          )}

          {!loading && bookings.length === 0 && (
            <div className={styles.empty}>
              <h2>No bookings yet</h2>
              <p>Search for a flight and complete a booking to see it here.</p>
              <Link href="/flights" className={styles.primaryBtn}>
                Search flights →
              </Link>
            </div>
          )}

          {!loading && bookings.length > 0 && (
            <AnimatePresence mode="popLayout">
              {bookings.map((booking, index) => {
                const prettyDate = new Date(booking.date).toLocaleDateString(
                  'en-GB',
                  {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'UTC',
                  }
                );

                return (
                  <motion.div
                    key={booking.reference}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={styles.bookingCard}
                  >
                    <div className={styles.cardHeader}>
                      <div className={styles.route}>
                        <span className={styles.code}>
                          {booking.flight.fromCode}
                        </span>
                        <span className={styles.arrow}>✈</span>
                        <span className={styles.code}>
                          {booking.flight.toCode}
                        </span>
                      </div>
                      <span className={styles.status}>● Confirmed</span>
                    </div>

                    <div className={styles.details}>
                      <div>
                        <span>Reference</span>
                        <strong>{booking.reference}</strong>
                      </div>
                      <div>
                        <span>Flight</span>
                        <strong>
                          {booking.flight.airline} ·{' '}
                          {booking.flight.flightNumber}
                        </strong>
                      </div>
                      <div>
                        <span>Date</span>
                        <strong>{prettyDate}</strong>
                      </div>
                      <div>
                        <span>Departs</span>
                        <strong>{booking.flight.departTime}</strong>
                      </div>
                      <div>
                        <span>Passengers</span>
                        <strong>{booking.passengers.length}</strong>
                      </div>
                      <div>
                        <span>Total paid</span>
                        <strong style={{ color: 'var(--primary-coral)' }}>
                          ${booking.totalPrice.toLocaleString()}
                        </strong>
                      </div>
                    </div>

                    <div className={styles.passengers}>
                      {booking.passengers.map((p, i) => (
                        <div key={i} className={styles.passengerRow}>
                          <span className={styles.passengerName}>
                            {p.firstName} {p.lastName}
                          </span>
                          <span className={styles.seatChip}>
                            {booking.seats[i]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
