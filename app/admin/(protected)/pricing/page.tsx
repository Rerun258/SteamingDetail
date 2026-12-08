// FILE:   page.tsx
// FOLDER: app/admin/(protected)/pricing/
// FULL PATH: app/admin/(protected)/pricing/page.tsx
// WHAT:   The list of service cards. URL: /admin/pricing
// (If your folder is spelled "priceing", use that spelling instead.)

import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";
import styles from "./pricing.module.css";
import { PAGE_PATH, formatPrice, type Service } from "./shared";

// Always read fresh data in the admin.
export const dynamic = "force-dynamic";

type SearchParams = { notice?: string };
type Props = { searchParams: Promise<SearchParams> | SearchParams };

const NOTICES: Record<string, string> = {
  created: "Service added.",
  saved: "Changes saved.",
  deleted: "Service deleted.",
};

function ServiceCards({ items }: { items: Service[] }) {
  if (items.length === 0) return <p className={styles.hint}>None yet.</p>;

  return (
    <div className={styles.cardGrid}>
      {items.map((s) => (
        <Link
          key={s.id}
          href={`${PAGE_PATH}/${s.id}`}
          className={`${styles.serviceCard} ${s.active ? "" : styles.inactive}`}
        >
          <div className={styles.serviceTop}>
            <span className={styles.serviceName}>{s.name}</span>
            {!s.active && <span className={styles.badge}>Hidden</span>}
          </div>
          <span className={styles.servicePrice}>{formatPrice(s)}</span>
          {s.description && (
            <span className={styles.serviceDesc}>{s.description}</span>
          )}
          <span className={styles.editHint}>Edit →</span>
        </Link>
      ))}
    </div>
  );
}

export default async function PricingAdminPage({ searchParams }: Props) {
  const { notice } = await searchParams;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  const services = (data ?? []) as Service[];
  const packages = services.filter((s) => s.category === "package");
  const addons = services.filter((s) => s.category === "addon");

  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>Admin</p>
      <h1 className={styles.title}>Services &amp; Pricing</h1>
      <p className={styles.subtitle}>
        Tap a service to edit its price or details.
      </p>

      {notice && NOTICES[notice] && (
        <p className={styles.success}>{NOTICES[notice]}</p>
      )}
      {error && (
        <p className={styles.error}>Couldn&apos;t load services: {error.message}</p>
      )}

      <div className={styles.toolbar}>
        <Link href={`${PAGE_PATH}/new`} className={styles.primaryLink}>
          + Add service
        </Link>
      </div>

      <section className={styles.section}>
        <h2>Packages</h2>
        <ServiceCards items={packages} />
      </section>

      <section className={styles.section}>
        <h2>Add-ons</h2>
        <ServiceCards items={addons} />
      </section>
    </div>
  );
}