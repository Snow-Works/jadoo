'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Parallax effect for the avatar
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section className={styles.testimonialSection} ref={ref}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={styles.leftColumn}
        >
          <h6 className={styles.subtitle}>TESTIMONIALS</h6>
          <h2 className={styles.title}>What People Say About Us.</h2>
          <div className={styles.dots}>
            <span className={styles.activeDot}></span>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
          </div>
        </motion.div>

        <div className={styles.rightColumn}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.card}
          >
            {/* The Avatar using parallax */}
            <motion.div style={{ y }} className={styles.avatar}>
              <Image
                src="/images/Image.svg"
                alt="User avatar"
                width={70}
                height={70}
                style={{ borderRadius: '50%', objectFit: 'cover' }}
              />
            </motion.div>

            <p className={styles.quote}>
              &ldquo;On the windows of international and national travels, I
              have tested and proven severally that Jadoo is the best when it
              comes to solving your travel problems.&rdquo;
            </p>
            <h4 className={styles.author}>Micheal Samuel</h4>
            <p className={styles.location}>Akwaibom, Nigeria.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
