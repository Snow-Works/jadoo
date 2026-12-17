'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import styles from './FlightCard.module.css';
import type { Flight } from '@/types/flight';

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m.toString().padStart(2, '0')}m`;
}

export default function FlightCard({
  flight,
  passengers,
}: {
  flight: Flight;
  passengers: number;
}) {
  const router = useRouter();

  const stopsLabel =
    flight.stops === 0
      ? 'Direct'
      : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`;
  const total = flight.price * passengers;

  return (
    <div className={styles.card}>
      {/* Airline */}
      <div className={styles.airline}>
        <div className={styles.airlineBadge}>{flight.airline.charAt(0)}</div>
        <div>
          <p className={styles.airlineName}>{flight.airline}</p>
          <p className={styles.flightNo}>{flight.flightNumber}</p>
        </div>
      </div>

      {/* Route */}
      <div className={styles.route}>
        <div className={styles.point}>
          <p className={styles.time}>{flight.departTime}</p>
          <p className={styles.code}>{flight.fromCode}</p>
        </div>

        <div className={styles.path}>
          <span className={styles.duration}>
            {formatDuration(flight.durationMinutes)}
          </span>
          <div className={styles.line}>
            <span className={styles.dot} />
            <span className={styles.dash} />
            <span className={styles.plane}>✈</span>
            <span className={styles.dash} />
            <span className={styles.dot} />
          </div>
          <span className={styles.stops}>{stopsLabel}</span>
        </div>

        <div className={styles.point}>
          <p className={styles.time}>{flight.arriveTime}</p>
          <p className={styles.code}>{flight.toCode}</p>
        </div>
      </div>

      {/* Price + CTA */}
      <div className={styles.priceWrap}>
        <p className={styles.price}>${total.toLocaleString()}</p>
        <p className={styles.perPerson}>
          {passengers > 1 ? `${passengers} × $${flight.price}` : 'per person'}
        </p>
        <p className={styles.seats}>{flight.seatsLeft} seats left</p>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className={styles.selectBtn}
          onClick={() =>
            router.push(
              `/booking?flightId=${flight.id}&passengers=${passengers}`
            )
          }
        >
          Select
        </motion.button>
      </div>
    </div>
  );
}
