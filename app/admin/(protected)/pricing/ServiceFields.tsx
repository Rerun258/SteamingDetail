// FILE:   ServiceFields.tsx
// FOLDER: app/admin/(protected)/pricing/
// FULL PATH: app/admin/(protected)/pricing/ServiceFields.tsx
// WHAT:   The form inputs shared by the add page and the edit page.

import styles from "./pricing.module.css";
import type { Service } from "./shared";

// The form inputs, shared by the "add" and "edit" pages.
// Render this inside a <form>.
export default function ServiceFields({ service }: { service?: Service }) {
  return (
    <>
      <label className={styles.wide}>
        Name
        <input name="name" required defaultValue={service?.name} />
      </label>

      <label className={styles.wide}>
        Description
        <textarea
          name="description"
          rows={3}
          defaultValue={service?.description ?? ""}
        />
      </label>

      <label>
        Category
        <select name="category" defaultValue={service?.category ?? "addon"}>
          <option value="package">Package</option>
          <option value="addon">Add-on</option>
        </select>
      </label>

      <label>
        Price type
        <select name="price_type" defaultValue={service?.price_type ?? "fixed"}>
          <option value="fixed">Fixed / range ($125 or $125–$150)</option>
          <option value="from">From ($100+)</option>
          <option value="hourly">Hourly ($75/hr)</option>
        </select>
      </label>

      <label>
        Price ($)
        <input
          name="price_min"
          type="number"
          step="0.01"
          min="0"
          required
          defaultValue={service?.price_min}
        />
      </label>

      <label>
        Max price ($, optional)
        <input
          name="price_max"
          type="number"
          step="0.01"
          min="0"
          defaultValue={service?.price_max ?? ""}
        />
      </label>

      <label>
        Sort order (lower shows first)
        <input
          name="sort_order"
          type="number"
          step="1"
          defaultValue={service?.sort_order ?? 0}
        />
      </label>

      <label className={styles.check}>
        <input
          name="active"
          type="checkbox"
          defaultChecked={service ? service.active : true}
        />
        Show on website
      </label>
    </>
  );
}