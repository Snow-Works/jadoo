'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const links = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Services', href: '/#services' },
  { label: 'Flights', href: '/flights' },
  { label: 'Bookings', href: '/dashboard' },
];

interface User {
  email: string;
  name: string;
}

export default function Navbar() {
  // Client-only "mounted" flag — no effect needed
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  // Close drawer on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  // Check auth state on every page navigation
  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setUser(data?.user ?? null))
      .catch(() => setUser(null));
  }, [pathname]);

  async function handleLogout() {
    await fetch('/api/auth/session', {
      method: 'DELETE',
      credentials: 'include',
    });
    setUser(null);
    setMenuOpen(false);
    router.push('/');
  }

  if (!mounted) return null;

  const isHome = pathname === '/';

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`${styles.nav} ${
        isHome ? styles.navTransparent : styles.navSolid
      }`}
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

        {user ? (
          <>
            <span className={styles.userName}>
              Hi, {user.name.split(' ')[0]}
            </span>
            <button onClick={handleLogout} className={styles.signBtn}>
              Log out
            </button>
          </>
        ) : (
          <Link href="/login" className={styles.signBtn}>
            Sign up
          </Link>
        )}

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
            {user ? (
              <button
                onClick={handleLogout}
                className={styles.mobileLink}
                style={{
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                }}
              >
                Log out ({user.name})
              </button>
            ) : (
              <Link
                href="/login"
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                Sign up / Log in
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
