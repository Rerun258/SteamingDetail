"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
/* Ensure this path matches your folder structure exactly */
import styles from "./Nav.module.css"; 

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className={styles.nav} ref={navRef}>
      <div className={styles.navTop}>
        {/* LOGO ON THE LEFT */}
        <div className={styles.navLeft}>
          <Link href="/">
            <img src="/Images/logo.jpg" alt="Steaming Detail Logo" className={styles.logo} />
          </Link>
        </div>

        {/* LINKS AND BUTTON ON THE RIGHT */}
        <div className={styles.navRight}>
          <ul className={styles.desktopLinks}>
            <li className={pathname === "/" ? styles.active : ""}>
              <Link href="/">Home</Link>
            </li>
            <li className={pathname === "/site/pastProjects" ? styles.active : ""}>
              <Link href="/site/pastProjects">Past Work</Link>
            </li>
            <li className={pathname === "/site/services" ? styles.active : ""}>
              <Link href="/site/services">Services</Link>
            </li>
          </ul>
          
          <div className={styles.navActions}>
            <Link href="/site/scheduling" className={styles.bookBtn}>
              Schedule Now
            </Link>
            <button className={styles.hamburger} onClick={() => setOpen(!open)}>
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <ul className={styles.dropdown}>
          <li className={pathname === "/" ? styles.active : ""}>
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          </li>
          <li className={pathname === "/site/pastProjects" ? styles.active : ""}>
            <Link href="/site/pastProjects" onClick={() => setOpen(false)}>Past Work</Link>
          </li>
          <li className={pathname === "/site/services" ? styles.active : ""}>
            <Link href="/site/services" onClick={() => setOpen(false)}>Services</Link>
          </li>
          <li className={pathname === "/site/scheduling" ? styles.active : ""}>
            <Link href="/site/scheduling" onClick={() => setOpen(false)}>Schedule Service</Link>
          </li>
        </ul>
      )}
    </nav>
  );
}