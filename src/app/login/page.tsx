'use client';

import { Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import styles from './login.module.css';
import { findUserByEmail, saveUser, emailExists } from '@/lib/auth/users';
import { hashPassword } from '@/lib/auth/hash';

/**
 * LoginPage — wraps LoginForm in Suspense because LoginForm calls
 * useSearchParams (required by Next.js App Router).
 */
export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem' }}>Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get('redirect') || '/';

  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  /** Only allow relative paths — prevents open-redirect attacks. */
  function safeRedirect(): string {
    if (redirectParam.startsWith('/') && !redirectParam.startsWith('//')) {
      return redirectParam;
    }
    return '/';
  }

  function switchTab(toLogin: boolean) {
    setIsLogin(toLogin);
    setError('');
    setPassword('');
    setConfirmPassword('');
  }

  /** Login flow: server demo first, then localStorage users. */
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // 1. Try the server (demo accounts)
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        router.push(safeRedirect());
        return;
      }

      // 2. Fallback: localStorage users (signup accounts)
      const stored = findUserByEmail(email);
      if (stored) {
        const hash = await hashPassword(password);
        if (hash === stored.passwordHash) {
          // Password matches — mint session cookie
          const sessionRes = await fetch('/api/auth/session', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: stored.email, name: stored.name }),
          });
          if (sessionRes.ok) {
            router.push(safeRedirect());
            return;
          }
        }
      }

      setError('Invalid email or password');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  /** Signup flow: validate → save to localStorage → mint cookie. */
  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (emailExists(email)) {
      setError('An account with this email already exists. Please log in.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Persist to localStorage
      const passwordHash = await hashPassword(password);
      saveUser({
        email: email.trim().toLowerCase(),
        name: fullName.trim(),
        passwordHash,
        createdAt: new Date().toISOString(),
      });

      // 2. Mint session cookie so middleware lets them into protected routes
      const sessionRes = await fetch('/api/auth/session', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          name: fullName.trim(),
        }),
      });

      if (sessionRes.ok) {
        router.push(safeRedirect());
        return;
      }

      setError('Account saved but session failed. Please try logging in.');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.authWrapper}>
      {/* LEFT PANEL — visuals */}
      <div className={styles.leftPanel}>
        <Link href="/" className={styles.brandLink}>
          <img src="/images/Logo.svg" alt="Jadoo" className={styles.logo} />
        </Link>

        <div className={styles.visualContent}>
          <motion.img
            src="/images/plane.svg"
            alt="Plane"
            className={styles.floatingPlane}
            initial={{ x: -200, y: 100, rotate: -20, opacity: 0 }}
            animate={{ x: 0, y: 0, rotate: -10, opacity: 1 }}
            transition={{
              duration: 2,
              ease: 'easeOut',
              repeat: Infinity,
              repeatType: 'reverse',
              repeatDelay: 2,
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={styles.visualText}
          >
            <h2>
              Welcome <span>back.</span>
            </h2>
            <p>
              Your next adventure is just one login away. The world is waiting
              for you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className={styles.travelerImageContainer}
          >
            <Image
              src="/images/Traveller 1 (5).png"
              alt="Traveler"
              fill
              style={{ objectFit: 'contain', objectPosition: 'bottom' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className={`${styles.statCard} ${styles.sc1}`}
          >
            <span className={styles.statNum}>120+</span>
            <span className={styles.statLabel}>Countries</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className={`${styles.statCard} ${styles.sc2}`}
          >
            <span className={styles.statNum}>50k+</span>
            <span className={styles.statLabel}>Happy Travelers</span>
          </motion.div>
        </div>
      </div>

      {/* RIGHT PANEL — form */}
      <div className={styles.rightPanel}>
        <div className={styles.formContainer}>
          <div className={styles.tabsContainer}>
            <button
              type="button"
              className={isLogin ? styles.activeTab : styles.tab}
              onClick={() => switchTab(true)}
            >
              Log In
            </button>
            <button
              type="button"
              className={!isLogin ? styles.activeTab : styles.tab}
              onClick={() => switchTab(false)}
            >
              Create Account
            </button>
            <motion.div
              className={styles.tabIndicator}
              animate={{ x: isLogin ? 0 : '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login' : 'signup'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className={styles.header}>
                <h1>{isLogin ? 'Welcome back' : 'Create Account'}</h1>
                <p>
                  {isLogin
                    ? 'Log in to continue your journey'
                    : 'Join thousands of Jadoo travelers'}
                </p>
              </div>

              {error && <div className={styles.errorBox}>{error}</div>}

              {isLogin ? (
                <form onSubmit={handleLogin} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label>Email Address</label>
                    <div className={styles.inputWrapper}>
                      <span className={styles.icon}>✉️</span>
                      <input
                        type="email"
                        placeholder="username@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.inputGroup}>
                    <div className={styles.labelRow}>
                      <label>Password</label>
                      <a href="#" className={styles.forgotLink}>
                        Forgot password?
                      </a>
                    </div>
                    <div className={styles.inputWrapper}>
                      <span className={styles.icon}>🔒</span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className={styles.eyeBtn}
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                  </div>

                  <div className={styles.checkboxGroup}>
                    <input type="checkbox" id="remember" />
                    <label htmlFor="remember">Remember me</label>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={styles.submitBtn}
                  >
                    {isLoading ? 'Processing...' : 'Log In'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSignup} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label>Full Name</label>
                    <div className={styles.inputWrapper}>
                      <span className={styles.icon}>👤</span>
                      <input
                        type="text"
                        placeholder="Enter Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.inputGroup}>
                    <label>Email Address</label>
                    <div className={styles.inputWrapper}>
                      <span className={styles.icon}>✉️</span>
                      <input
                        type="email"
                        placeholder="username@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.inputGroup}>
                    <label>Password</label>
                    <div className={styles.inputWrapper}>
                      <span className={styles.icon}>🔒</span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Minimum 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className={styles.eyeBtn}
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                  </div>

                  <div className={styles.inputGroup}>
                    <label>Confirm Password</label>
                    <div className={styles.inputWrapper}>
                      <span className={styles.icon}>🔒</span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        minLength={8}
                      />
                    </div>
                  </div>

                  <div className={styles.checkboxGroup}>
                    <input type="checkbox" id="terms" required />
                    <label htmlFor="terms">
                      I agree to the Terms and Privacy Policy
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={styles.submitBtn}
                  >
                    {isLoading ? 'Creating account...' : 'Create Account'}
                  </button>
                </form>
              )}

              {isLogin && (
                <div
                  style={{
                    marginTop: '1.2rem',
                    padding: '0.8rem 1rem',
                    background: 'rgba(255, 255, 255, 0.4)',
                    border: '1px dashed rgba(20, 24, 62, 0.3)',
                    borderRadius: '10px',
                    fontSize: '0.82rem',
                    color: 'var(--navy-dark)',
                    textAlign: 'center',
                  }}
                >
                  <strong>Demo:</strong> test@jadoo.com / password123
                </div>
              )}

              <div className={styles.divider}>or continue with</div>
              <div className={styles.socialButtons}>
                <button className={styles.socialBtn} type="button">
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google"
                    width={20}
                  />
                  Google
                </button>
                <button className={styles.socialBtn} type="button">
                  <img
                    src="https://www.svgrepo.com/show/475647/facebook-color.svg"
                    alt="Facebook"
                    width={20}
                  />
                  Facebook
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
