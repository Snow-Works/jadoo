'use client';

/** Passenger details form.
One block per passenger (up to 9). Client-side validation runs
on "Continue". The next phase (5D) will re-validate on the server
inside POST /api/bookings — never trust the client.

Emits the full passengers array via onContinue when everything
passes. onBack returns to the summary step.
 */

import { useState } from 'react';
import type { Passenger } from '@/types/booking';
import styles from './steps.module.css';

/** Blank passenger template — used to seed unused rows if needed. */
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

export default function StepPassengers({
  initialPassengers,
  onContinue,
  onBack,
}: {
  initialPassengers: Passenger[];
  onContinue: (passengers: Passenger[]) => void;
  onBack: () => void;
}) {
  const [passengers, setPassengers] = useState<Passenger[]>(
    initialPassengers.length > 0 ? initialPassengers : [emptyPassenger()]
  );
  const [errors, setErrors] = useState<string[]>([]);

  /** Update one field of one passenger without touching others. */
  function update(index: number, field: keyof Passenger, value: string) {
    setPassengers((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [field]: value } : p))
    );
  }

  /** Client-side validation — returns list of error messages. */
  function validate(): string[] {
    const errs: string[] = [];
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const today = new Date().toISOString().slice(0, 10);

    passengers.forEach((p, i) => {
      const label = `Passenger ${i + 1}`;
      if (!p.firstName.trim()) errs.push(`${label}: first name is required`);
      if (!p.lastName.trim()) errs.push(`${label}: last name is required`);
      if (!emailRe.test(p.email.trim()))
        errs.push(`${label}: valid email is required`);
      if (!p.phone.trim()) errs.push(`${label}: phone number is required`);
      if (!p.passport.trim())
        errs.push(`${label}: passport number is required`);
      if (!p.dateOfBirth) {
        errs.push(`${label}: date of birth is required`);
      } else if (p.dateOfBirth > today) {
        errs.push(`${label}: date of birth cannot be in the future`);
      }
    });
    return errs;
  }

  function handleContinue() {
    const errs = validate();
    if (errs.length > 0) {
      setErrors(errs);
      return;
    }
    setErrors([]);
    onContinue(passengers);
  }

  return (
    <div className={styles.step}>
      <h2 className={styles.stepTitle}>Passenger details</h2>
      <p className={styles.stepSub}>
        Enter each passenger&apos;s details exactly as they appear on their
        passport.
      </p>

      {errors.length > 0 && (
        <div className={styles.errorBox}>
          <strong style={{ display: 'block', marginBottom: '0.4rem' }}>
            Please fix the following:
          </strong>
          <ul>
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      {passengers.map((p, i) => (
        <div key={i} className={styles.passengerBlock}>
          <div className={styles.passengerHeader}>
            <h3>Passenger {i + 1}</h3>
            <span className={styles.passengerBadge}>Seat TBD</span>
          </div>

          <div className={styles.passengerGrid}>
            <div className={styles.field}>
              <label>First name</label>
              <input
                type="text"
                value={p.firstName}
                onChange={(e) => update(i, 'firstName', e.target.value)}
                placeholder="Michael"
                autoComplete="given-name"
              />
            </div>

            <div className={styles.field}>
              <label>Last name</label>
              <input
                type="text"
                value={p.lastName}
                onChange={(e) => update(i, 'lastName', e.target.value)}
                placeholder="Samuel"
                autoComplete="family-name"
              />
            </div>

            <div className={styles.field}>
              <label>Email</label>
              <input
                type="email"
                value={p.email}
                onChange={(e) => update(i, 'email', e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label>Phone</label>
              <input
                type="tel"
                value={p.phone}
                onChange={(e) => update(i, 'phone', e.target.value)}
                placeholder="+234 800 000 0000"
                autoComplete="tel"
              />
            </div>

            <div className={styles.field}>
              <label>Passport number</label>
              <input
                type="text"
                value={p.passport}
                onChange={(e) => update(i, 'passport', e.target.value)}
                placeholder="A12345678"
              />
            </div>

            <div className={styles.field}>
              <label>Date of birth</label>
              <input
                type="date"
                value={p.dateOfBirth}
                onChange={(e) => update(i, 'dateOfBirth', e.target.value)}
                max={new Date().toISOString().slice(0, 10)}
              />
            </div>
          </div>
        </div>
      ))}

      <div className={styles.stepActions}>
        <button type="button" className={styles.secondaryBtn} onClick={onBack}>
          ← Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={handleContinue}
        >
          Continue to seats →
        </button>
      </div>
    </div>
  );
}
