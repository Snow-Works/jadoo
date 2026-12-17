'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push('/');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.authWrapper}>
      {/* LEFT PANEL - The visual side */}
      <div className={styles.leftPanel}>
        <Link href="/" className={styles.brandLink}>
          <img src="/images/Logo.svg" alt="Jadoo" className={styles.logo} />
        </Link>

        <div className={styles.visualContent}>
          {/* The Flying Plane Animation */}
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

          {/* The Traveler Image */}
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

          {/* Floating Glassmorphic Stats */}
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

      {/* RIGHT PANEL - The Form side */}
      <div className={styles.rightPanel}>
        <div className={styles.formContainer}>
          {/* Dashed Tab Switcher */}
          <div className={styles.tabsContainer}>
            <button
              className={isLogin ? styles.activeTab : styles.tab}
              onClick={() => setIsLogin(true)}
            >
              Log In
            </button>
            <button
              className={!isLogin ? styles.activeTab : styles.tab}
              onClick={() => setIsLogin(false)}
            >
              Create Account
            </button>
            {/* The sliding white background */}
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

              <form onSubmit={handleSubmit} className={styles.form}>
                {/* If Sign Up, show Full Name */}
                {!isLogin && (
                  <div className={styles.inputGroup}>
                    <label>Full Name</label>
                    <div className={styles.inputWrapper}>
                      <span className={styles.icon}>👤</span>
                      <input
                        type="text"
                        placeholder="Enter Full Name"
                        required
                      />
                    </div>
                  </div>
                )}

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
                    {isLogin && (
                      <a href="#" className={styles.forgotLink}>
                        Forgot password?
                      </a>
                    )}
                  </div>
                  <div className={styles.inputWrapper}>
                    <span className={styles.icon}>🔒</span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder={
                        isLogin
                          ? 'Enter your password'
                          : 'Minimum. 8 characters'
                      }
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className={styles.eyeBtn}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                {!isLogin && (
                  <div className={styles.inputGroup}>
                    <label>Confirm Password</label>
                    <div className={styles.inputWrapper}>
                      <span className={styles.icon}>🔒</span>
                      <input
                        type="password"
                        placeholder="Confirm password"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className={styles.checkboxGroup}>
                  <input type="checkbox" id="terms" required={!isLogin} />
                  <label htmlFor="terms">
                    {isLogin
                      ? 'Remember me'
                      : 'I agree to the Terms and Privacy Policy'}
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={styles.submitBtn}
                >
                  {isLoading
                    ? 'Processing...'
                    : isLogin
                      ? 'Log In'
                      : 'Create Account'}
                </button>
              </form>

              <div className={styles.divider}>or continue with</div>
              <div className={styles.socialButtons}>
                <button className={styles.socialBtn}>
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google"
                    width="20"
                  />
                  Google
                </button>
                <button className={styles.socialBtn}>
                  <img
                    src="https://www.svgrepo.com/show/475647/facebook-color.svg"
                    alt="Facebook"
                    width="20"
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
