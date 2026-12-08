"use client";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerSection}>
          <h3>Steaming Detail</h3>
          <p>Professional Mobile Interior Detailing.</p>
          <a href="mailto:steaming-detail@outlook.com"
            className={styles.emailLink}
          >
            Email Us
          </a>
        </div>

        <div className={styles.footerSection}>
          <h3>Connect</h3>
          <a 
            href="https://www.facebook.com/profile.php?id=61578110882010" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.fbLink}
          >
            Find us on Facebook
          </a>
        </div>

        <div className={styles.footerSection}>
          <h3>Contact</h3>
          <a href="tel:+13607464182">(360)746-4182</a>
        </div>
      

        <div className={styles.footerSection}>
          <h3>Service Area</h3>
          <p>Mount Vernon, Burlington, Sedro-Woolley, Anacortes, Bellingham</p>
          <p>Skagit, Whatcom Counties</p>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} Steaming Detail | Built by Trades with Jack</p>
      </div>
    </footer>
  );
}