'use client';

/** seat selection.

The seat map is generated client-side (see lib/data/seats.ts) and
is deterministic per flight. Occupied seats are non-clickable;
selecting an available seat adds it to the `selected` array in
click order. Passenger 1 gets the first click, passenger 2 the
second, etc.

The user can deselect to free a seat and reselect. Cannot exceed
passengerCount selections.
 */

import { useMemo, useState } from 'react';
import { generateSeatMap, groupByRow, type Seat } from '@/lib/data/seats';
import type { CabinClass } from '@/types/flight';
import styles from './steps.module.css';

export default function StepSeats({
  flightId,
  cabinClass,
  seatsLeft,
  passengerCount,
  initialSeats,
  onContinue,
  onBack,
}: {
  flightId: string;
  cabinClass: CabinClass;
  seatsLeft: number;
  passengerCount: number;
  initialSeats: string[];
  onContinue: (seats: string[]) => void;
  onBack: () => void;
}) {
  // Memoised so the map doesn't regenerate on every render
  const seatMap = useMemo(
    () => generateSeatMap(flightId, cabinClass, seatsLeft),
    [flightId, cabinClass, seatsLeft]
  );
  const rows = useMemo(() => groupByRow(seatMap), [seatMap]);

  const [selected, setSelected] = useState<string[]>(initialSeats);

  function toggle(code: string) {
    if (selected.includes(code)) {
      setSelected(selected.filter((s) => s !== code));
    } else if (selected.length < passengerCount) {
      setSelected([...selected, code]);
    }
  }

  const canContinue = selected.length === passengerCount;

  // Split each row into left and right of the aisle.
  // floor(len/2) gives: 6→3 (3-3), 4→2 (2-2), 3→1 (1-2). Correct for all 3 cabins.
  const split = (row: Seat[]) => {
    const mid = Math.floor(row.length / 2);
    return { left: row.slice(0, mid), right: row.slice(mid) };
  };

  return (
    <div className={styles.step}>
      <h2 className={styles.stepTitle}>Choose your seats</h2>
      <p className={styles.stepSub}>
        Pick {passengerCount} seat{passengerCount > 1 ? 's' : ''} for your
        party.{' '}
        <strong>
          {selected.length}/{passengerCount} selected
        </strong>
      </p>

      {/* Legend */}
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={styles.legendBox} /> Available
        </div>
        <div className={styles.legendItem}>
          <span
            className={styles.legendBox}
            style={{
              background: 'var(--primary-coral)',
              borderColor: 'var(--primary-coral)',
            }}
          />{' '}
          Selected
        </div>
        <div className={styles.legendItem}>
          <span
            className={styles.legendBox}
            style={{ background: 'var(--border-color)' }}
          />{' '}
          Taken
        </div>
      </div>

      {/* Seat grid */}
      <div className={styles.seatMap}>
        {rows.map((row, idx) => {
          const { left, right } = split(row);
          return (
            <div key={idx} className={styles.seatRow}>
              <div className={styles.seatGroup}>
                {left.map((s) => (
                  <button
                    key={s.code}
                    type="button"
                    className={`${styles.seat} ${
                      selected.includes(s.code) ? styles.seatSelected : ''
                    }`}
                    disabled={s.occupied}
                    onClick={() => toggle(s.code)}
                    aria-label={`Seat ${s.code}${s.occupied ? ', occupied' : ''}`}
                  >
                    {s.letter}
                  </button>
                ))}
              </div>

              <span className={styles.seatRowNum}>{row[0].row}</span>

              <div className={styles.seatGroup}>
                {right.map((s) => (
                  <button
                    key={s.code}
                    type="button"
                    className={`${styles.seat} ${
                      selected.includes(s.code) ? styles.seatSelected : ''
                    }`}
                    disabled={s.occupied}
                    onClick={() => toggle(s.code)}
                    aria-label={`Seat ${s.code}${s.occupied ? ', occupied' : ''}`}
                  >
                    {s.letter}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Passenger → seat assignment preview */}
      {selected.length > 0 && (
        <div className={styles.seatSelection}>
          {selected.map((code, i) => (
            <div key={code} className={styles.assignmentRow}>
              <span className={styles.assignmentLabel}>Passenger {i + 1}</span>
              <span className={styles.seatChip}>{code}</span>
            </div>
          ))}
        </div>
      )}

      <div className={styles.stepActions}>
        <button type="button" className={styles.secondaryBtn} onClick={onBack}>
          Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => onContinue(selected)}
          disabled={!canContinue}
        >
          Continue to payment
        </button>
      </div>
    </div>
  );
}
