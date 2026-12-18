/** The horizontal step progress bar at the top of the wizard.
Shows 5 numbered dots. Completed steps get a green checkmark,
the current step gets a coral highlight.
 */

'use client';

import styles from './StepIndicator.module.css';

const STEPS = [
  { n: 1, label: 'Review' },
  { n: 2, label: 'Passengers' },
  { n: 3, label: 'Seats' },
  { n: 4, label: 'Payment' },
  { n: 5, label: 'Done' },
];

export default function StepIndicator({ current }: { current: number }) {
  return (
    <div className={styles.wrapper}>
      {STEPS.map((s, i) => {
        const isDone = current > s.n;
        const isActive = current === s.n;
        return (
          <div key={s.n} className={styles.item}>
            <div
              className={`${styles.dot} ${isDone ? styles.dotDone : ''} ${
                isActive ? styles.dotActive : ''
              }`}
            >
              {isDone ? '✓' : s.n}
            </div>
            <span
              className={`${styles.label} ${isActive ? styles.labelActive : ''}`}
            >
              {s.label}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={`${styles.connector} ${isDone ? styles.connectorDone : ''}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
