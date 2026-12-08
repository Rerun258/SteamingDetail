import Link from "next/link";
import styles from "./Home.module.css";
import BeforeAfterSlider from "./components/BeforeAfterSlider/BeforeAfterSlider";


export const metadata = {
  title: {
    absolute: "Mobile Interior Detailing in Burlington & Mount Vernon | Steaming Detail",
  },
  description:
    "Mobile interior detailing serving Mount Vernon, Burlington, Anacortes & Bellingham — dry steam cleaning, stain & pet odor removal.",
};

export default function Page() {
  return (
    <>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <img 
          src="/Images/hero.jpg" 
          alt="Interior steam detailing" 
          className={styles.heroImg} 
          loading="eager" 
        />
        
        

        <div className={styles.heroOverlay}>
          <h1>Mobile Interior Detailing in Skagit & Whatcom Counties</h1>
          <p>Deep steam cleaning for stains, odors, pet hair, and more — serving Skagit & Whatcom Counties.</p>
          <Link href="/scheduling" className={styles.heroCta}>Book Now</Link>
        </div>
      </section>

      <main className={styles.page}>
        {/* INTRO */}
        <div className={styles.introSection}>
          <h2>Premium Mobile Detailing in Skagit County</h2>
          <p className={styles.introSubtitle}>
            Steaming Detail brings high‑pressure dry steam, deep extraction, and professional tools directly to your driveway.
          </p>
        </div>

        {/* WHY CHOOSE US */}
        <section className={styles.why}>
          <h2 className={styles.sectionTitle}>Why Choose Steaming Detail?</h2>
          <div className={styles.whyGrid}>
            <div className={styles.whyCard}>
              <div className={styles.cardIcon}></div>
              <h3>Dry Steam Technology</h3>
              <p>Sanitizes surfaces, lifts stains, and removes odors without harsh chemicals.</p>
            </div>

            <div className={styles.whyCard}>
              <div className={styles.cardIcon}></div>
              <h3>Pet Hair Specialists</h3>
              <p>Advanced tools and techniques for stubborn pet hair and embedded debris.</p>
            </div>

            <div className={styles.whyCard}>
              <div className={styles.cardIcon}></div>
              <h3>Convenient Mobile Service</h3>
              <p>We come to your home or workplace — no waiting rooms, no hassle.</p>
            </div>
          </div>
        </section>

        {/* FEATURED SERVICES */}
        <section className={styles.featured}>
          <h2 className={styles.sectionTitle}>Popular Services</h2>
          <div className={styles.featuredGrid}>
            <Link href="/services" className={styles.featuredCard}>
              <h3>Interior Deep Clean</h3>
              <p>Steam, extraction, stain removal, and full interior reset.</p>
              <span className={styles.cardLink}>View Details →</span>
            </Link>

            <Link href="/services" className={styles.featuredCard}>
              <h3>Maintenance Touch‑Up</h3>
              <p>Perfect for well‑kept vehicles needing a refresh.</p>
              <span className={styles.cardLink}>View Details →</span>
            </Link>

            <Link href="/services" className={styles.featuredCard}>
              <h3>Headlight Restoration</h3>
              <p>Raise the value and improve the looks of your ride.</p>
              <span className={styles.cardLink}>View Details →</span>
            </Link>
          </div>
        </section>

        {/* GALLERY / RESULTS */}
        <section className={styles.gallery}>
          <h2 className={styles.sectionTitle}>Result Driven</h2>
          <div className={styles.galleryRow}>
            <div className={styles.sliderCenterWrapper}>
          <BeforeAfterSlider
            beforeImg="/Images/JeepFrontPassangerBefore.JPG"
            afterImg="/Images/JeepFrontPassangerAfter.JPG"
            altText="Front Passenger Floor"
          />
        </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className={styles.ctaSection}>
          <h2>Ready for a Cleaner Ride?</h2>
          <Link href="/scheduling" className={styles.heroCta}>Book Your Appointment</Link>
        </section>
      </main>
    </>
  );
}