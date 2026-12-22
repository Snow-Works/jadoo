'use client';

/** BookingClient User Interface 

Step 1: flight summary (5A)
Step 2: passenger details (5B — this file)
Step 3: placeholder for seat selection (5C will replace it)
 */

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './BookingClient.module.css';
import StepIndicator from './StepIndicator';
import StepSummary from './steps/StepSummary';
import StepPassengers from './steps/StepPassengers';
import type { Flight } from '@/types/flight';
import type { Passenger } from '@/types/booking';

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

  // Wizard state
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [passengers, setPassengers] = useState<Passenger[]>(() =>
    Array.from({ length: passengerCount }, emptyPassenger)
  );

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
              <div className={styles.placeholder}>
                <h2>Seats step coming next</h2>
                <p>
                  Passenger data saved:{' '}
                  <strong>
                    {passengers.map((p) => p.firstName).join(', ') || '(none)'}
                  </strong>
                </p>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  style={{
                    marginTop: '1.2rem',
                    padding: '0.7rem 1.4rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: '10px',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  Back to passengers
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
