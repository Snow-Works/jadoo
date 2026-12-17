import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandColumn}>
          <img src="/images/Logo.svg" alt="Jadoo" className={styles.logo} />
          <p>Book your trip in minutes, get full control for much longer.</p>
        </div>

        <div className={styles.linksColumn}>
          <h3>Company</h3>
          <ul>
            <li>
              <Link href="#">About</Link>
            </li>
            <li>
              <Link href="#">Career</Link>
            </li>
            <li>
              <Link href="#">Mobile</Link>
            </li>
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h3>Contact</h3>
          <ul>
            <li>
              <Link href="#">Help/FAQ</Link>
            </li>
            <li>
              <Link href="#">Press</Link>
            </li>
            <li>
              <Link href="#">Affiliates</Link>
            </li>
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h3>More</h3>
          <ul>
            <li>
              <Link href="#">Airline Fees</Link>
            </li>
            <li>
              <Link href="#">Airline</Link>
            </li>
            <li>
              <Link href="#">Low Fare Tips</Link>
            </li>
          </ul>
        </div>

        <div className={styles.socialColumn}>
          <div className={styles.socials}>
            <img src="/images/Social.svg" alt="Facebook" />
            <img src="/images/Socialinsta.svg" alt="Instagram" />
            <img src="/images/Socialtwitter.svg" alt="Twitter" />
          </div>
          <p>Discover our apps</p>
          <div className={styles.appBadges}>
            <img src="/images/Google Play.svg" alt="Google Play" />
            <img src="/images/Play Store.svg" alt="App Store" />
          </div>
        </div>
      </div>

      <div className={styles.copyright}>
        <p>© {new Date().getFullYear()} Jadoo. All rights reserved.</p>
        <p>© {new Date().getFullYear()} Built by Michael Samuel (Snow Works)</p>
      </div>
    </footer>
  );
}
