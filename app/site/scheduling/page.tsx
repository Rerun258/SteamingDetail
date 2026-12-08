"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./scheduling.module.css";

const CALENDLY_URL = "https://calendly.com/reruning93/cardetail-appointment";

export default function SchedulingPage() {
  // Live price calculator state
  const [selectedPackage, setSelectedPackage] = useState("");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  // Contact info, collected up front so we can prefill Calendly
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [notes, setNotes] = useState("");

  const [showScheduler, setShowScheduler] = useState(false);
  const calendlyRef = useRef<HTMLDivElement>(null);

  const calculateTotal = () => {
    let total = 0;
    if (selectedPackage === "Level 1") total += 125;
    if (selectedPackage === "Level 2") total += 225;
    if (selectedPackage === "Level 3") return "Calculated Hourly ($75/hr)";
    if (!selectedPackage) return "$0";

    if (selectedAddons.includes("Pet Hair - Partial ($50)")) total += 50;
    if (selectedAddons.includes("Pet Hair - Full ($100+)")) total += 100;
    if (selectedAddons.includes("Rain-X & Anti-Fog ($35)")) total += 35;
    if (selectedAddons.includes("Car Seat Deep Clean ($35)")) total += 35;
    if (selectedAddons.includes("Fabric Protection ($40)")) total += 40;
    if (selectedAddons.includes("Emergency Spill Kit ($25)")) total += 25;
    if (selectedAddons.includes("Trunk & Cargo Deep Clean ($25)")) total += 25;
    if (selectedAddons.includes("Leather & UV Protection ($25)")) total += 25;
    if (selectedAddons.includes("Deodorizing Bomb ($20)")) total += 20;
    if (selectedAddons.includes("Cabin Air Filter Swap ($20+)")) total += 20;
    if (selectedAddons.includes("Headlight Restoration ($75)")) total += 75;

    return `$${total}+`;
  };

  const handleAddonToggle = (addon: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  const handleContinue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowScheduler(true);
    // give the DOM a tick to render the calendly container before scrolling
    setTimeout(() => {
      calendlyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  // Build the Calendly URL, prefilling name/email and packing everything
  // else into the first custom invitee question (a1). In your Calendly
  // event type, add a custom question (question #1) called something like
  // "Vehicle & Service Details" so this text lands there automatically.

const toE164 = (raw: string) => {
  const digits = raw.replace(/\D/g, "");
  const ten = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return `+1${ten}`;
};

  const buildCalendlyUrl = () => {
    const addonSummary = selectedAddons.length
      ? selectedAddons.join(", ")
      : "None";

    const details = [
      `Vehicle: ${vehicle}`,
      `Package: ${selectedPackage}`,
      `Add-ons: ${addonSummary}`,
      `Estimated Total: ${calculateTotal()}`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    const params: Record<string, string> = {
  name,
  email,
  a1: details,
  a2: toE164(phone),
  hide_event_type_details: "1",
  hide_gdpr_banner: "1",
};

const query = Object.entries(params)
  .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
  .join("&");

return `${CALENDLY_URL}?${query}`;
  };

  // Load the Calendly widget script once the scheduler section is shown
  useEffect(() => {
    if (!showScheduler) return;

    const existing = document.getElementById("calendly-widget-script");
    if (existing) return;

    const script = document.createElement("script");
    script.id = "calendly-widget-script";
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, [showScheduler]);

  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>Mobile Interior Care</p>
      <h1 className={styles.title}>
        Book Your <span className={styles.titleAccent}>Detail</span>
      </h1>

      <section className={styles.card}>
        {!showScheduler ? (
          <form className={styles.form} onSubmit={handleContinue}>
            <div className={styles.section}>
              <h3>1. Contact Info</h3>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="Phone Number"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="text"
                placeholder="Vehicle Year, Make, & Model"
                required
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
              />
            </div>

            <div className={styles.section}>
              <h3>2. Select Package</h3>
              <select
                required
                value={selectedPackage}
                onChange={(e) => setSelectedPackage(e.target.value)}
              >
                <option value="" disabled>
                  Choose a Package
                </option>
                <option value="Level 1">
                  Level 1 — Maintenance ($125 – $150)
                </option>
                <option value="Level 2">
                  Level 2 — The Deep Reset ($225 – $300)
                </option>
                <option value="Level 3">Level 3 — Disaster ($75/hr)</option>
              </select>
            </div>

            <div className={styles.section}>
              <h3>3. Add-Ons</h3>
              <div className={styles.addonGrid}>
                {[
                  "Pet Hair - Partial ($50)",
                  "Pet Hair - Full ($100+)",
                  "Rain-X & Anti-Fog ($35)",
                  "Car Seat Deep Clean ($35)",
                  "Fabric Protection ($40)",
                  "Emergency Spill Kit ($25)",
                  "Trunk & Cargo Deep Clean ($25)",
                  "Leather & UV Protection ($25)",
                  "Deodorizing Bomb ($20)",
                  "Cabin Air Filter Swap ($20+)",
                  "Headlight Restoration ($75)",
                ].map((addon) => (
                  <label
                    key={addon}
                    className={selectedAddons.includes(addon) ? styles.checked : ""}
                  >
                    <input
                      type="checkbox"
                      onChange={() => handleAddonToggle(addon)}
                      checked={selectedAddons.includes(addon)}
                    />
                    {addon}
                  </label>
                ))}
              </div>
            </div>

            <textarea
              placeholder="Notes (Stains, mold, pet hair info, etc.)"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>

            <div className={styles.priceSticky}>
              <span>Estimated Total:</span>
              <strong>{calculateTotal()}</strong>
            </div>

            <button type="submit" className={styles.submit}>
              Continue to Scheduling
            </button>
          </form>
        ) : (
          <div ref={calendlyRef}>
            <div className={styles.section}>
              <h3>4. Pick a Date & Time</h3>
              <p>
                Package: <strong>{selectedPackage}</strong> — Estimated Total:{" "}
                <strong>{calculateTotal()}</strong>
              </p>
              <button
                type="button"
                onClick={() => setShowScheduler(false)}
                className={styles.submit}
                style={{ marginBottom: "1rem" }}
              >
                ← Back to edit details
              </button>
            </div>

            <div
              className="calendly-inline-widget"
              data-url={buildCalendlyUrl()}
              style={{ minWidth: "320px", height: "700px" }}
            ></div>
          </div>
        )}
      </section>
    </div>
  );
}
