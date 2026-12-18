'use client';

/**
 * BookingClient — Phase 5A (Step 1: flight summary only).
 *
 * Phase 5B will add Step 2 (passengers), 5C adds seats, 5D adds
 * payment + POST /api/bookings, 5E adds confirmation.
 *
 * Keeping this file scoped to Phase 5A means we only import
 * what we've actually built. No missing-module errors.
 */

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './BookingClient.module.css';
import StepIndicator from './StepIndicator';
import StepSummary from './steps/StepSummary';
import type { Flight } from '@/types/flight';

/** Must match the constants in /api/bookings (Phase 5D) */
const TAX_RATE = 0.075;
const SERVICE_FEE = 25;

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

  // Phase 5A: only step 1 exists. 5B will switch this to useState<WizardStep>.
  const [step] = useState<1 | 2 | 3 | 4 | 5>(1);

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

  // Price is recalculated on the server (Phase 5D) — this is display only
  const subtotal = flight ? flight.price * passengerCount : 0;
  const tax = Math.round(subtotal * TAX_RATE);
  const totalPrice = subtotal + tax + SERVICE_FEE;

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
            {/*
              Phase 5A: only Step 1 renders here.
              Phase 5B will add:
                {step === 2 && <StepPassengers ... />}
              Phase 5C: {step === 3 && <StepSeats ... />}
              Phase 5D: {step === 4 && <StepPayment ... />}
              Phase 5E: {step === 5 && <StepConfirmation ... />}
            */}
            <StepSummary
              flight={flight}
              passengerCount={passengerCount}
              date={date}
              subtotal={subtotal}
              tax={tax}
              serviceFee={SERVICE_FEE}
              total={totalPrice}
              onContinue={() => {
                // Placeholder — Phase 5B wires this to setStep(2)
                console.log(
                  'Continue clicked — passenger step coming in Phase 5B'
                );
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
