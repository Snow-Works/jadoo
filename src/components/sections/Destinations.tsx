'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Destinations.module.css';

const destinations = [
  {
    id: 1,
    location: 'Rome, Italy',
    price: '$5,42k',
    duration: '10 Days Trip',
    image: '/images/Rectangle 14 (2).svg',
  },
  {
    id: 2,
    location: 'London, UK',
    price: '$5,42k',
    duration: '12 Days Trip',
    image: '/images/Rectangle11 14.png',
  },
  {
    id: 3,
    location: 'Full Europe',
    price: '$15k',
    duration: '28 Days Trip',
    image: '/images/Rectangle22 14 (1).png',
  },
];

export default function Destinations() {
  return (
    <section className={styles.destinationsSection}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={styles.header}
      >
        <h6 className={styles.subtitle}>Top Selling</h6>
        <h2 className={styles.title}>Top Destinations</h2>
      </motion.div>

      <div className={styles.grid}>
        {destinations.map((dest, index) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
              <Image
                src={dest.image}
                alt={dest.location}
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.infoRow}>
                <span>{dest.location}</span>
                <span className={styles.price}>{dest.price}</span>
              </div>
              <div className={styles.duration}>
                <img src="/images/navigation 1.svg" alt="nav" />
                <span>{dest.duration}</span>
              </div>
            </div>
          </motion.div>
        ))}
        {/* Spiral Vector overlay */}
        <div className={styles.spiralDecor}></div>
      </div>
    </section>
  );
}
