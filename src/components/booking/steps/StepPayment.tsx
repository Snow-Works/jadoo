'use client';

/** payment step.

Two methods: card or PayPal. Card fields are validated client-side
before submitting. On submit, the parent calls POST /api/bookings. Any server error is shown inline.

Card number is auto-formatted with spaces every 4 digits.
Expiry is auto-formatted as MM/YY.
 */

import { useState } from 'react';
import type { PaymentMethod } from '@/types/booking';
import styles from './steps.module.css';

export default function StepPayment({
  totalPrice,
  initialMethod,
  onSubmit,
  onBack,
  submitting,
  error,
}: {
  totalPrice: number;
  initialMethod: PaymentMethod;
  onSubmit: (method: PaymentMethod) => void;
  onBack: () => void;
  submitting: boolean;
  error: string | null;
}) {
  const [method, setMethod] = useState<PaymentMethod>(initialMethod);
  const [card, setCard] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
  });
  const [localErrors, setLocalErrors] = useState<string[]>([]);

  function updateCard(field: keyof typeof card, value: string) {
    setCard((c) => ({ ...c, [field]: value }));
  }

  /** Client-side card validation. Returns list of error messages. */
  function validateCard(): string[] {
    const errs: string[] = [];
    const clean = card.number.replace(/\s/g, '');

    if (clean.length !== 16 || !/^\d+$/.test(clean))
      errs.push('Card number must be 16 digits');
    if (!/^\d{2}\/\d{2}$/.test(card.expiry))
      errs.push('Expiry must be in MM/YY format');
    if (!/^\d{3,4}$/.test(card.cvv)) errs.push('CVV must be 3 or 4 digits');
    if (!card.name.trim()) errs.push('Name on card is required');

    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (method === 'card') {
      const errs = validateCard();
      if (errs.length) {
        setLocalErrors(errs);
        return;
      }
    }
    setLocalErrors([]);
    onSubmit(method);
  }

  return (
    <div className={styles.step}>
      <h2 className={styles.stepTitle}>Payment</h2>
      <p className={styles.stepSub}>
        You will be charged <strong>${totalPrice.toLocaleString()}</strong>.
        This is a demo — no real payment is processed.
      </p>

      {/* Payment method tabs */}
      <div className={styles.paymentMethods}>
        <button
          type="button"
          className={`${styles.paymentMethod} ${
            method === 'card' ? styles.paymentMethodActive : ''
          }`}
          onClick={() => setMethod('card')}
        >
          💳 Card
        </button>
        <button
          type="button"
          className={`${styles.paymentMethod} ${
            method === 'paypal' ? styles.paymentMethodActive : ''
          }`}
          onClick={() => setMethod('paypal')}
        >
          🅿 PayPal
        </button>
      </div>

      {(localErrors.length > 0 || error) && (
        <div className={styles.errorBox}>
          <strong style={{ display: 'block', marginBottom: '0.4rem' }}>
            Please fix the following:
          </strong>
          <ul>
            {localErrors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
            {error && <li>{error}</li>}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {method === 'card' && (
          <div className={styles.cardGrid}>
            <div className={`${styles.field} ${styles.cardNumberField}`}>
              <label>Card number</label>
              <input
                type="text"
                inputMode="numeric"
                value={card.number}
                onChange={(e) =>
                  updateCard(
                    'number',
                    e.target.value
                      .replace(/\D/g, '')
                      .slice(0, 16)
                      .replace(/(\d{4})(?=\d)/g, '$1 ')
                  )
                }
                placeholder="4242 4242 4242 4242"
                autoComplete="cc-number"
              />
            </div>

            <div className={styles.field}>
              <label>Expiry</label>
              <input
                type="text"
                inputMode="numeric"
                value={card.expiry}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, '').slice(0, 4);
                  const formatted =
                    v.length >= 3 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
                  updateCard('expiry', formatted);
                }}
                placeholder="MM/YY"
                autoComplete="cc-exp"
              />
            </div>

            <div className={styles.field}>
              <label>CVV</label>
              <input
                type="text"
                inputMode="numeric"
                value={card.cvv}
                onChange={(e) =>
                  updateCard(
                    'cvv',
                    e.target.value.replace(/\D/g, '').slice(0, 4)
                  )
                }
                placeholder="123"
                autoComplete="cc-csc"
              />
            </div>

            <div className={`${styles.field} ${styles.cardNumberField}`}>
              <label>Name on card</label>
              <input
                type="text"
                value={card.name}
                onChange={(e) =>
                  updateCard('name', e.target.value.toUpperCase())
                }
                placeholder="MICHAEL SAMUEL"
                autoComplete="cc-name"
              />
            </div>
          </div>
        )}

        {method === 'paypal' && (
          <div
            style={{
              padding: '2rem',
              textAlign: 'center',
              background: 'var(--bg-beige)',
              borderRadius: '16px',
              color: 'var(--text-muted)',
            }}
          >
            You will be redirected to PayPal to complete your purchase.
          </div>
        )}

        <div className={styles.stepActions}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={onBack}
            disabled={submitting}
          >
            ← Back
          </button>
          <button
            type="submit"
            className={styles.primaryBtn}
            disabled={submitting}
          >
            {submitting ? 'Processing…' : `Pay $${totalPrice.toLocaleString()}`}
          </button>
        </div>
      </form>
    </div>
  );
}
