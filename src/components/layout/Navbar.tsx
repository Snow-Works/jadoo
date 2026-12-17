'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const links = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Services', href: '/#services' },
  { label: 'Flights', href: '/flights' },
  { label: 'Bookings', href: '/dashboard' },
  { label: 'Login', href: '/login' },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  // Close the drawer whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (!mounted) return null;

  const isHome = pathname === '/';

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`${styles.nav} ${isHome ? styles.navTransparent : styles.navSolid}`}
    >
      <Link href="/" className={styles.logo}>
        <img src="/images/Logo.svg" alt="Jadoo" />
      </Link>

      <ul className={styles.navLinks}>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>

      <div className={styles.navActions}>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={styles.themeToggle}
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <Link href="/login" className={styles.signBtn}>
          Sign up
        </Link>

        {/* Hamburger — mobile only */}
        <button
          className={styles.hamburger}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={menuOpen ? styles.hamTopOpen : styles.hamTop} />
          <span className={menuOpen ? styles.hamMidOpen : styles.hamMid} />
          <span className={menuOpen ? styles.hamBotOpen : styles.hamBot} />
        </button>
      </div>

      {/* Mobile drawer — absolute below the nav */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
