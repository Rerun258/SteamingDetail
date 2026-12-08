// FILE:   page.tsx
// FOLDER: the same folder as your current admin page, most likely
//         app/admin/(protected)/
// WHAT:   The admin home. One card per section. URL: /admin
// Replaces the old tabbed wireframe. It no longer needs "use client".

import Link from "next/link";
import styles from "./admin.module.css";

type Section = {
  href: string;
  icon: string;
  title: string;
  description: string;
  // Flip to true once that section's page exists.
  live: boolean;
};

const SECTIONS: Section[] = [
  // {
  //   href: "/admin/bookings",
  //   icon: "📅",
  //   title: "Bookings",
  //   description: "Upcoming appointments, requests and the calendar.",
  //   live: false,
  // },
  // {
  //   href: "/admin/customers",
  //   icon: "👥",
  //   title: "Customers",
  //   description: "Contact info, visit history and review requests.",
  //   live: false,
  // },
  {
    href: "/admin/pricing",
    icon: "💲",
    title: "Services & Pricing",
    description: "Edit packages, add-ons and prices.",
    live: true,
  },
  // {
  //   href: "/admin/projects",
  //   icon: "📸",
  //   title: "Past Projects",
  //   description: "Manage the before and after gallery.",
  //   live: false,
  // },
  // {
  //   href: "/admin/reviews",
  //   icon: "⭐",
  //   title: "Reviews",
  //   description: "Google reviews, replies and review requests.",
  //   live: false,
  // },
  // {
  //   href: "/admin/seo",
  //   icon: "🔍",
  //   title: "SEO & Google",
  //   description: "Checklist, page titles and Google Business Profile.",
  //   live: false,
  // },
  // {
  //   href: "/admin/settings",
  //   icon: "⚙️",
  //   title: "Settings",
  //   description: "Business info, service areas and notifications.",
  //   live: false,
  // },
];

function SectionCard({ section }: { section: Section }) {
  const inner = (
    <>
      <span className={styles.icon} aria-hidden="true">
        {section.icon}
      </span>
      <span className={styles.cardTitle}>{section.title}</span>
      <span className={styles.cardDesc}>{section.description}</span>
      {section.live ? (
        <span className={styles.open}>Open →</span>
      ) : (
        <span className={styles.badge}>Coming soon</span>
      )}
    </>
  );

  if (!section.live) {
    return (
      <div className={`${styles.card} ${styles.soon}`} aria-disabled="true">
        {inner}
      </div>
    );
  }

  return (
    <Link href={section.href} className={`${styles.card} ${styles.live}`}>
      {inner}
    </Link>
  );
}

export default function AdminHomePage() {
  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>Admin</p>
      <h1 className={styles.title}>Steaming Detail</h1>
      <p className={styles.subtitle}>Choose a section to manage.</p>

      <div className={styles.grid}>
        {SECTIONS.map((section) => (
          <SectionCard key={section.href} section={section} />
        ))}
      </div>
    </div>
  );
}