'use client';

import { motion } from 'framer-motion';
import styles from './Brands.module.css';

const logos = [
  '/images/image 27.svg',
  '/images/image 28.svg',
  '/images/image 29.svg',
  '/images/image 30.svg',
  '/images/image 31.svg',
];

export default function Brands() {
  return (
    <section className={styles.brandsSection}>
      <div className={styles.marqueeContainer}>
        <motion.div
          className={styles.marquee}
          animate={{ x: ['0%', '-50%'] }}
          transition={{ ease: 'linear', duration: 20, repeat: Infinity }}
        >
          {/* We double the array to make it seamless */}
          {[...logos, ...logos].map((logo, index) => (
            <div key={index} className={styles.logoWrapper}>
              <img src={logo} alt="Brand partner" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
