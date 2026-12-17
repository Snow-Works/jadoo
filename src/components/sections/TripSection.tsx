'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './TripSection.module.css';

const steps = [
  {
    id: 1,
    title: 'Choose Destination',
    desc: 'Choose your country of choice, and let Jadoo do the rest',
    icon: '/images/Group 7.svg',
  },
  {
    id: 2,
    title: 'Make Payment',
    desc: 'Jadoo handles all your payment regardless of the currency involved.',
    icon: '/images/Group 12.svg',
  },
  {
    id: 3,
    title: 'Reach Airport on selected day',
    desc: 'Urgent traveling or booked traveling, Jadoo is the right option',
    icon: '/images/Group 11.svg',
  },
];

export default function TripSection() {
  return (
    <section className={styles.tripSection}>
      <div className={styles.container}>
        {/* Left Side: Steps */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={styles.leftColumn}
        >
          <h6 className={styles.subtitle}>Easy and Fast</h6>
          <h2 className={styles.title}>Book Your Next Trip In 3 Easy Steps</h2>

          <div className={styles.stepsList}>
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                className={styles.stepItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
              >
                <div className={styles.stepIcon}>
                  <img src={step.icon} alt={step.title} />
                </div>
                <div>
                  <h4 className={styles.stepTitle}>{step.title}</h4>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Floating Cards */}
        <div className={styles.rightColumn}>
          <div className={styles.blueBackdrop}></div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={styles.mainCard}
          >
            <div className={styles.imageWrapper}>
              <Image
                src="/images/Rectangle 17.svg"
                alt="Trip with Snow Works"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>

            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Trip With Snow Works</h3>
              <p className={styles.cardDate}>14-19 june | By Snow Works</p>

              <div className={styles.cardIcons}>
                <img src="/images/LEAF.svg" alt="leaf icon" />
                <img src="/images/map icon.svg" alt="map icon" />
                <img src="/images/send.svg" alt="send icon" />
              </div>

              <div className={styles.goingRow}>
                <div className={styles.goingLeft}>
                  <img src="/images/building 1.svg" alt="building" />
                  <span>24 people going</span>
                </div>
                <motion.img
                  whileHover={{ scale: 1.2 }}
                  src="/images/heart (6) 1.svg"
                  alt="favorite"
                  className={styles.heartIcon}
                />
              </div>
            </div>

            {/* The floating mini card */}
            <motion.div
              whileHover={{ scale: 1.05, translateX: -10, translateY: -10 }}
              className={styles.miniCard}
            >
              <div className={styles.miniImage}>
                <Image
                  src="/images/Mask Group.svg"
                  alt="Ongoing trip"
                  width={50}
                  height={50}
                  style={{ borderRadius: '50%', objectFit: 'cover' }}
                />
              </div>
              <div className={styles.miniText}>
                <p className={styles.miniSub}>On going</p>
                <h5 className={styles.miniTitle}>trip to Nigeria</h5>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill}></div>
                </div>
                <p className={styles.miniSub}>
                  <span className={styles.purpleText}>40%</span> Completed
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
