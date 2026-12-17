'use client';

import { motion } from 'framer-motion';
import Image from 'next/image'; // Make sure this is imported
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* The Beige Decore Shape (Using your actual asset) */}
      <div className={styles.backgroundShape}>
        <Image
          src="/images/Decore.svg"
          alt="Background Decoration"
          fill
          style={{ objectFit: 'cover', objectPosition: 'left center' }}
          priority
        />
      </div>

      <div className={styles.container}>
        <div className={styles.heroContent}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.tagline}
          >
            Best Destinations around the world
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={styles.title}
          >
            Travel, <span className={styles.accent}>enjoy</span> and live a new
            and full life
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={styles.desc}
          >
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening. Park gate sell they
            west hard for the.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={styles.ctaGroup}
          >
            <button className={styles.btnPrimary}>Find out more</button>
            <div className={styles.playDemo}>
              <div className={styles.playIcon}>▶</div>
              <span>Play Demo</span>
            </div>
          </motion.div>
        </div>

        <div className={styles.heroImageContainer}>
          {/* Plane 1 - Flying Animation */}
          <motion.img
            src="/images/plane.svg"
            alt="Plane"
            className={`${styles.plane} ${styles.plane1}`}
            animate={{
              x: [0, 20, 0, -20, 0],
              y: [0, -15, 0, 15, 0],
              rotate: [-20, -15, -20, -25, -20],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          />

          {/* Plane 2 - Flying Animation */}
          <motion.img
            src="/images/plane.svg"
            alt="Plane"
            className={`${styles.plane} ${styles.plane2}`}
            animate={{
              x: [0, -20, 0, 20, 0],
              y: [0, 15, 0, -15, 0],
              rotate: [-40, -35, -40, -45, -40],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={styles.mainImageWrapper}
          >
            <Image
              src="/images/Traveller 1 (5).png"
              alt="Traveler"
              width={600}
              height={700}
              className={styles.mainImg}
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
