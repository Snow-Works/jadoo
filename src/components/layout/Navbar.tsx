'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={styles.nav}
    >
      <div className={styles.logo}>
        {/* Using standard img for now, we will optimize to next/image later */}
        <img src="/images/Logo.svg" alt="Jadoo Logo" />
      </div>

      <ul className={styles.navLinks}>
        <li>
          <Link href="#destinations">Destinations</Link>
        </li>
        <li>
          <Link href="#hotels">Hotels</Link>
        </li>
        <li>
          <Link href="#flights">Flights</Link>
        </li>
        <li>
          <Link href="#bookings">Bookings</Link>
        </li>
      </ul>

      <div className={styles.navActions}>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={styles.themeToggle}
          aria-label="Toggle Dark Mode"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <Link href="/login" className={styles.loginBtn}>
          Sign up
        </Link>

        <Link href="/login" className={styles.loginBtn}>
          Sign in
        </Link>
      </div>
    </motion.nav>
  );
}
