/** Working on the the User interface for Review your flight.
 The UI just  Shows a summary of the flight the user picked, plus a price
breakdown. Nothing is editable here — this is the "confirm what
you're about to buy" step.
 */

'use client';

import type { Flight } from '@/types/flight';
import styles from './steps.module.css';

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m.toString().padStart(2, '0')}m`;
}

export default function StepSummary({
  flight,
  passengerCount,
  date,
  subtotal,
  tax,
  serviceFee,
  total,
  onContinue,
}: {
  flight: Flight;
  passengerCount: number;
  date: string;
  subtotal: number;
  tax: number;
  serviceFee: number;
  total: number;
  onContinue: () => void;
}) {
  const prettyDate = new Date(date).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className={styles.step}>
      <h2 className={styles.stepTitle}>Review your flight</h2>
      <p className={styles.stepSub}>
        Confirm the details below before you continue.
      </p>

      {/* Route card */}
      <div className={styles.flightSummary}>
        <div className={styles.summaryRoute}>
          <div className={styles.summaryPoint}>
            <div className={styles.summaryTime}>{flight.departTime}</div>
            <div className={styles.summaryCode}>{flight.fromCode}</div>
          </div>
          <div
            style={{ textAlign: 'center', flex: 1, color: 'var(--text-muted)' }}
          >
            <div style={{ fontSize: '0.8rem', marginBottom: '0.2rem' }}>
              {formatDuration(flight.durationMinutes)}
            </div>
            <div
              style={{
                borderTop: '1px dashed var(--border-color)',
                margin: '0.4rem 0',
              }}
            />
            <div style={{ fontSize: '0.8rem' }}>
              {flight.stops === 0 ? 'Direct' : `${flight.stops} stop`}
            </div>
          </div>
          <div className={styles.summaryPoint}>
            <div className={styles.summaryTime}>{flight.arriveTime}</div>
            <div className={styles.summaryCode}>{flight.toCode}</div>
          </div>
        </div>

        <div className={styles.summaryMeta}>
          <span>
            <strong>{flight.airline}</strong> · {flight.flightNumber}
          </span>
          <span>{prettyDate}</span>
          <span>
            {passengerCount} {passengerCount > 1 ? 'passengers' : 'passenger'}
          </span>
          <span style={{ textTransform: 'capitalize' }}>
            {flight.cabinClass}
          </span>
        </div>
      </div>

      {/* Price breakdown */}
      <div className={styles.priceBreakdown}>
        <div>
          <span>Base fare × {passengerCount}</span>
          <span>${subtotal.toLocaleString()}</span>
        </div>
        <div>
          <span>Taxes (7.5%)</span>
          <span>${tax.toLocaleString()}</span>
        </div>
        <div>
          <span>Service fee</span>
          <span>${serviceFee}</span>
        </div>
        <div className={styles.total}>
          <span>Total</span>
          <span>${total.toLocaleString()}</span>
        </div>
      </div>

      <div className={styles.stepActions}>
        <button className={styles.primaryBtn} onClick={onContinue}>
          Continue to passengers →
        </button>
      </div>
    </div>
  );
}
