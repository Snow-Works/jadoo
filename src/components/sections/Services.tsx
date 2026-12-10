'use client';

import { motion } from 'framer-motion';
import styles from './Services.module.css';

// We store the data in an array.
// If you want to add a 5th service later, you just add one object here!
const services = [
  {
    id: 1,
    title: 'Calculated Weather',
    desc: 'Built in automated search for vacation locations. From resident country to another country.',
    icon: '/images/Group 48.svg',
  },
  {
    id: 2,
    title: 'Book Flights',
    desc: 'Pre-booking and flight reservations.',
    icon: '/images/Group 51.svg',
  },
  {
    id: 3,
    title: 'Attend Events',
    desc: 'Attend national and international events.',
    icon: '/images/Group 50.svg',
  },
  {
    id: 4,
    title: 'Customization',
    desc: 'We deliver personalized aviation for our customers.',
    icon: '/images/Group 49.svg',
  },
];

export default function Services() {
  return (
    <section className={styles.servicesSection}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className={styles.header}
      >
        <h6 className={styles.subtitle}>CATEGORY</h6>
        <h2 className={styles.title}>We Offer Best Services</h2>
      </motion.div>

      <div className={styles.grid}>
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.15 }} // Stagger effect
            className={styles.card}
          >
            <div className={styles.iconWrapper}>
              <img src={service.icon} alt={service.title} />
            </div>
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <p className={styles.cardDesc}>{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
