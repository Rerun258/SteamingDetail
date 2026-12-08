import Link from "next/link";
import styles from "./services.module.css";

export const metadata = {
  title: "Interior Detailing Packages & Pricing",
  description: "Mobile interior detailing packages from $125, with steam cleaning, extraction, pet hair removal, and odor treatment in Skagit & Whatcom Counties.",
};

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.mainTitle}>Interior Packages</h1>
      
      <div className={styles.packageGrid}>
        
        {/* LEVEL 1: MAINTENANCE */}
        <section className={styles.packageCard}>
          <div className={styles.cardHeader}>
            <h2>Level 1 — Maintenance</h2>
            <p className={styles.price}>$125 – $150</p>
          </div>
          
          <p className={styles.disclaimer}>
            *Designed for well-maintained vehicles. Severe conditions require Level 2 or additional fees.
          </p>

          <ul className={styles.featureList}>
            <li>Thorough vacuum (Seats, Floor, Trunk)</li>
            <li>Dashboard & console wipe-down</li>
            <li>Interior glass cleaning</li>
            <li>Steam blast in cupholders & vents</li>
            <li><strong>Spot Extraction</strong> (Targeted stains)</li>
          </ul>

          <div className={styles.addOnBox}>
            <h3>Package Add-ons</h3>
            <ul>
              <li><strong>$50</strong> — Partial Pet Hair Removal</li>
              <li><strong>$100+</strong> — Full Pet Hair Removal</li>
              <li><strong>$30</strong> — Rain-X & Anti-Fog Treatment</li>
            </ul>
          </div>
        </section>

        {/* LEVEL 2: THE DEEP RESET */}
        <section className={`${styles.packageCard} ${styles.featured}`}>
          <div className={styles.cardHeader}>
            <h2>Level 2 — The Deep Reset</h2>
            <p className={styles.price}>$225 – $300</p>
          </div>
          
          <p className={styles.description}>
            The "as clean as it can get" package. I use vacuum, steam, brushes, APC, and extraction to restore your interior.
          </p>

          <ul className={styles.featureList}>
            <li><strong>Everything in Level 1</strong></li>
            <li>Full steam sanitation (Cracks & Crevices)</li>
            <li><strong>Full Extraction</strong> (All carpets & mats)</li>
            <li>Leather deep clean & conditioning</li>
            <li>Headliner spot cleaning</li>
            <li>Full agitation & deep debris removal</li>
            <li className={styles.freebie}><strong>FREE</strong> — Professional Deodorizer</li>
          </ul>

          <div className={styles.addOnBox}>
            <h3>Package Add-ons</h3>
            <ul>
              <li><strong>$100+</strong> — Pet Hair Fee*</li>
              <li><strong>$30</strong> — Rain-X & Anti-Fog Treatment</li>
            </ul>
            <p className={styles.note}>*Pet fee may be waived if customer agrees to partial removal only.</p>
          </div>
        </section>

        {/* LEVEL 3: THE DISASTER DETAIL */}
        <section className={styles.disasterCard}>
          <div className={styles.cardHeader}>
            <h2 className={styles.disasterTitle}>Level 3 — Disaster</h2>
            <p className={styles.price}>$75 / Hour</p>
            <p className={styles.minimum}>4-Hour Minimum</p>
          </div>
          
          <p className={styles.description}>
            For vehicles in extreme condition. Labor-intensive restoration for mold, biological messes, or severe neglect.
          </p>

          <ul className={styles.featureList}>
            <li><strong>Full Deep Reset protocols +</strong></li>
            <li>Bio-hazard sanitation & PPE usage</li>
            <li>Unlimited extraction passes</li>
            <li>Deep-set odor neutralization</li>
            <li>Seat & trim removal (as needed)</li>
            <li><strong>Dedicated Focus:</strong> I stay until it's done.</li>
          </ul>

          <div className={styles.disasterWarning}>
            Note: Final billing based on total hours recorded. Requires in-person assessment before start.
          </div>
        </section>

      </div>

      {/* SPECIALTY ADD-ONS SECTION */}
      <section className={styles.extraServices}>
        <h2 className={styles.sectionTitle}>Specialty Add-Ons</h2>
        <div className={styles.extraGrid}>
          <div className={styles.extraItem}>
            <h3>Fabric & Carpet Protection</h3>
            <p>Hydrophobic coating to prevent future spills from staining.</p>
            <span className={styles.extraPrice}>$40</span>
          </div>
          <div className={styles.extraItem}>
            <h3>Child Car Seat Deep Clean</h3>
            <p>Full steam sanitation and debris removal for car seats.</p>
            <span className={styles.extraPrice}>$35/ea</span>
          </div>
          <div className={styles.extraItem}>
            <h3>Leather & UV Protection</h3>
            <p>Premium conditioning to prevent cracking and sun fading.</p>
            <span className={styles.extraPrice}>$25</span>
          </div>
          <div className={styles.extraItem}>
            <h3>Cabin Air Filter Swap</h3>
            <p>Improve air quality. (Price is Labor + Cost of Filter).</p>
            <span className={styles.extraPrice}>$20+</span>
          </div>
          <div className={styles.extraItem}>
            <h3>Emergency Spill Kit</h3>
            <p>Pro-grade cleaner and microfiber for on-the-go messes.</p>
            <span className={styles.extraPrice}>$25</span>
          </div>
          <div className={styles.extraItem}>
            <h3>Deodorizing Bomb</h3>
            <p>Eliminate lingering odors (Included free with Level 2).</p>
            <span className={styles.extraPrice}>$20</span>
          </div>
          <div className={styles.extraItem}>
            <h3>Rain-X & Anti-Fog Treatment</h3>
            <p>Exterior side/rear windows and mirrors treated with Rain-X Water Repellent. 
          Interior glass treated with Anti-Fog application for clear visibility in wet weather.</p>
            <span className={styles.extraPrice}>$35</span>
          </div>
          <div className={styles.extraItem}>
            <h3>Trunk & Cargo Deep Clean</h3>
            <p>Steam and extraction for the trunk or cargo area, mats included.</p>
            <span className={styles.extraPrice}>$25</span>
          </div>
          <div className={styles.extraItem}>
          <h3>Headlight Restoration</h3>
          <p>Multi-step wet sanding and polishing process followed by a professional UV protective coating to restore clarity and safety.</p>
          <div className={styles.priceContainer}>
            <span className={styles.extraPrice}>+$75 <small>with any detail</small></span>
            <span className={styles.extraPrice}>$115 <small>standalone</small></span>
          </div>
        </div>
        </div>
      </section>

      

      <div className={styles.ctaWrapper}>
        <Link href="/scheduling" className={styles.bookBtn}>Book Your Package</Link>
      </div>
    </div>
  );
}