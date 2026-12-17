'use client';

import { motion } from 'framer-motion';
import styles from './Subscribe.module.css';

export default function Subscribe() {
  return (
    <section className={styles.subscribeSection}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={styles.container}
      >
        <div className={styles.rings}></div>

        <h2 className={styles.title}>
          Subscribe to get information, latest news and other interesting offers
          about Jadoo
        </h2>

        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <div className={styles.inputGroup}>
            <span className={styles.mailIcon}>✉</span>
            <input type="email" placeholder="Your email" required />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className={styles.submitBtn}
          >
            Subscribe
          </motion.button>
        </form>

        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.8 }}
          className={styles.telegramIcon}
        >
          <img src="/images/Group 77.svg" alt="Send" />
        </motion.div>
      </motion.div>
    </section>
  );
}
