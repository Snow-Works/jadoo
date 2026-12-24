'use client';

/** BookingClient user interface
  
Step 1: flight summary (5A)
Step 2: passenger details (5B)
Step 3: seat selection (5C)
Step 4: payment (5D — this phase)
Step 5: minimal confirmation placeholder (5E replaces with real one)
 */

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './BookingClient.module.css';
import StepIndicator from './StepIndicator';
import StepSummary from './steps/StepSummary';
import StepPassengers from './steps/StepPassengers';
import StepSeats from './steps/StepSeats';
import StepPayment from './steps/StepPayment';
import { saveBooking } from '@/lib/storage/bookings';
import type { Flight } from '@/types/flight';
import type { Passenger, PaymentMethod, Booking } from '@/types/booking';

const TAX_RATE = 0.075;
const SERVICE_FEE = 25;

function emptyPassenger(): Passenger {
  return {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    passport: '',
    dateOfBirth: '',
  };
}

export default function BookingClient() {
  const searchParams = useSearchParams();

  const flightId = searchParams.get('flightId') ?? '';
  const passengerCount = Math.max(
    1,
    Math.min(9, Number(searchParams.get('passengers') || 1))
  );
  const date =
    searchParams.get('date') ||
    new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [passengers, setPassengers] = useState<Passenger[]>(() =>
    Array.from({ length: passengerCount }, emptyPassenger)
  );
  const [seats, setSeats] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  const [booking, setBooking] = useState<Booking | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!flightId) {
      setLoadError('No flight selected. Go back to the search page.');
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch(`/api/flights/${encodeURIComponent(flightId)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.flight) setFlight(data.flight);
        else setLoadError(data.message || 'Flight not found');
      })
      .catch(() => setLoadError('Could not load flight details'))
      .finally(() => setLoading(false));
  }, [flightId]);

  const subtotal = flight ? flight.price * passengerCount : 0;
  const tax = Math.round(subtotal * TAX_RATE);
  const totalPrice = subtotal + tax + SERVICE_FEE;

  /** Called by StepPayment when the user clicks Pay. */
  async function handlePayment(method: PaymentMethod) {
    if (!flight) return;
    setSubmitting(true);
    setSubmitError(null);
    setPaymentMethod(method);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          flightId: flight.id,
          date,
          passengers,
          seats,
          paymentMethod: method,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.message || 'Booking failed');
        return;
      }

      // Persist locally so /dashboard can read it in Phase 5E
      saveBooking(data.booking);
      setBooking(data.booking);
      setStep(5);
    } catch {
      setSubmitError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.placeholder}>Loading flight details…</div>
        </div>
      </div>
    );
  }

  if (loadError || !flight) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.placeholder}>
            <h2>Something went wrong</h2>
            <p>{loadError || 'Flight not found'}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <StepIndicator current={step} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className={styles.stepCard}
          >
            {step === 1 && (
              <StepSummary
                flight={flight}
                passengerCount={passengerCount}
                date={date}
                subtotal={subtotal}
                tax={tax}
                serviceFee={SERVICE_FEE}
                total={totalPrice}
                onContinue={() => setStep(2)}
              />
            )}

            {step === 2 && (
              <StepPassengers
                initialPassengers={passengers}
                onContinue={(p) => {
                  setPassengers(p);
                  setStep(3);
                }}
                onBack={() => setStep(1)}
              />
            )}

            {step === 3 && (
              <StepSeats
                flightId={flight.id}
                cabinClass={flight.cabinClass}
                seatsLeft={flight.seatsLeft}
                passengerCount={passengerCount}
                initialSeats={seats}
                onContinue={(s) => {
                  setSeats(s);
                  setStep(4);
                }}
                onBack={() => setStep(2)}
              />
            )}

            {step === 4 && (
              <StepPayment
                totalPrice={totalPrice}
                initialMethod={paymentMethod}
                onSubmit={handlePayment}
                onBack={() => setStep(3)}
                submitting={submitting}
                error={submitError}
              />
            )}

            {step === 5 && booking && (
              <div className={styles.placeholder}>
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    marginBottom: '0.5rem',
                  }}
                >
                  🎉 Booking confirmed
                </h2>
                <p style={{ marginBottom: '1rem' }}>
                  Your reference is{' '}
                  <strong
                    style={{
                      color: 'var(--primary-coral)',
                      fontSize: '1.3rem',
                    }}
                  >
                    {booking.reference}
                  </strong>
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                  Total paid:{' '}
                  <strong>${booking.totalPrice.toLocaleString()}</strong>
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Full confirmation page + dashboard coming in Phase 5E.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
