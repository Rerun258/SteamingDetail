// FILE:   page.tsx
// FOLDER: app/admin/(protected)/pricing/[id]/
// FULL PATH: app/admin/(protected)/pricing/[id]/page.tsx
// WHAT:   The edit form for one service. URL: /admin/pricing/<service id>
// (The folder name includes the square brackets: [id]. If your parent folder
//  is spelled "priceing", use that spelling instead.)
// test

import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "../../../../lib/supabase/server";
import styles from "../pricing.module.css";
import ServiceFields from "../ServiceFields";
import { deleteService, updateService } from "../actions";
import { PAGE_PATH, type Service } from "../shared";

export const dynamic = "force-dynamic";

type Params = { id: string };
type SearchParams = { error?: string };
type Props = {
  params: Promise<Params> | Params;
  searchParams: Promise<SearchParams> | SearchParams;
};

export default async function EditServicePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data } = await supabase
    .from("services")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!data) notFound();
  const service = data as Service;

  return (
    <div className={styles.page}>
      <Link href={PAGE_PATH} className={styles.backLink}>
        ← Back to services
      </Link>

      <p className={styles.eyebrow}>Edit</p>
      <h1 className={styles.title}>{service.name}</h1>
      <p className={styles.subtitle}>Update the details, then save.</p>

      {error && <p className={styles.error}>{error}</p>}

      <form action={updateService} className={`${styles.card} ${styles.grid}`}>
        <input type="hidden" name="id" value={service.id} />
        <ServiceFields service={service} />

        <div className={styles.actions}>
          <Link href={PAGE_PATH} className={styles.secondaryLink}>
            Cancel
          </Link>
          <button type="submit" className={styles.primary}>
            Save changes
          </button>
        </div>

        {/* Two-step delete without any client JavaScript */}
        <details className={styles.confirm}>
          <summary>Delete this service</summary>
          <p>
            This can&apos;t be undone. To just hide it from the website, uncheck
            &ldquo;Show on website&rdquo; and save instead.
          </p>
          <button type="submit" formAction={deleteService} className={styles.danger}>
            Yes, delete it
          </button>
        </details>
      </form>
    </div>
  );
}
