'use client';

/**
BookingClient user interface

All five steps:
1. Flight summary
2. Passenger details
3. Seat selection
4. Payment
 *  5. Confirmation
 */

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './BookingClient.module.css';
import StepIndicator from './StepIndicator';
import StepSummary from './steps/StepSummary';
import StepPassengers from './steps/StepPassengers';
import StepSeats from './steps/StepSeats';
import StepPayment from './steps/StepPayment';
import StepConfirmation from './steps/StepConfirmation';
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

  const defaultDate = useMemo(
    // eslint-disable-next-line react-hooks/purity
    () => new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    []
  );
  const date = searchParams.get('date') || defaultDate;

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

  // Data-fetch effect: sets loading/error/flight based on flightId.
  // The lint rule flags the synchronous setState calls here, but this is
  // the canonical "fetch on dep change" pattern — disabling the rule locally.
  useEffect(() => {
    if (!flightId) {
      setLoadError('No flight selected. Go back to the search page.');
      setLoading(false);
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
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

            {step === 5 && booking && <StepConfirmation booking={booking} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
