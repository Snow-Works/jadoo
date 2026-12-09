'use client';

import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className={styles.tagline}
        >
          Best Destinations around the world
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className={styles.title}
        >
          Travel, <span className={styles.accent}>enjoy</span> and live a new
          and full life
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className={styles.desc}
        >
          Built Wicket longer admire do barton vanity itself do in it. Preferred
          to sportsmen it engrossed listening. Park gate sell they west hard for
          the.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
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
        {/* We will add the floating plane animations next */}
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          src="/images/Traveller 1 (5).png"
          alt="Traveler"
          className={styles.mainImg}
        />
      </div>
    </section>
  );
}
