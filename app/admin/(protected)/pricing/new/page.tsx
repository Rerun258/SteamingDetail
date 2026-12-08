// FILE:   page.tsx
// FOLDER: app/admin/(protected)/pricing/new/
// FULL PATH: app/admin/(protected)/pricing/new/page.tsx
// WHAT:   The "Add a service" form. URL: /admin/pricing/new
// (The folder must be named exactly "new". If your parent folder is spelled
//  "priceing", use that spelling instead.)

import Link from "next/link";
import styles from "../pricing.module.css";
import ServiceFields from "../ServiceFields";
import { createService } from "../actions";
import { PAGE_PATH } from "../shared";

type SearchParams = { error?: string };
type Props = { searchParams: Promise<SearchParams> | SearchParams };

export default async function NewServicePage({ searchParams }: Props) {
  const { error } = await searchParams;

  return (
    <div className={styles.page}>
      <Link href={PAGE_PATH} className={styles.backLink}>
        ← Back to services
      </Link>

      <p className={styles.eyebrow}>Admin</p>
      <h1 className={styles.title}>Add a Service</h1>
      <p className={styles.subtitle}>
        It shows on the website once &ldquo;Show on website&rdquo; is checked.
      </p>

      {error && <p className={styles.error}>{error}</p>}

      <form action={createService} className={`${styles.card} ${styles.grid}`}>
        <ServiceFields />
        <div className={styles.actions}>
          <Link href={PAGE_PATH} className={styles.secondaryLink}>
            Cancel
          </Link>
          <button type="submit" className={styles.primary}>
            Add service
          </button>
        </div>
      </form>
    </div>
  );
}