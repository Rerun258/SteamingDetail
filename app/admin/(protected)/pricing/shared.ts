// FILE:   shared.ts
// FOLDER: app/admin/(protected)/pricing/
// FULL PATH: app/admin/(protected)/pricing/shared.ts
// WHAT:   Shared types, constants and helpers for the pricing admin.

// If your folder is spelled differently (e.g. "priceing"), change this ONE line.
export const PAGE_PATH = "/admin/pricing";

export type Service = {
  id: string;
  name: string;
  description: string | null;
  category: "package" | "addon";
  price_type: "fixed" | "from" | "hourly";
  price_min: number;
  price_max: number | null;
  sort_order: number;
  active: boolean;
};

export const CATEGORIES = ["package", "addon"] as const;
export const PRICE_TYPES = ["fixed", "from", "hourly"] as const;

function money(n: number) {
  return `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
}

// "$125", "$125–$150", "$100+", "$75/hr"
// Handy later for the public /services and /scheduling pages too.
export function formatPrice(
  s: Pick<Service, "price_type" | "price_min" | "price_max">
) {
  const min = money(Number(s.price_min));
  if (s.price_type === "hourly") return `${min}/hr`;
  if (s.price_type === "from") return `${min}+`;
  return s.price_max != null ? `${min}–${money(Number(s.price_max))}` : min;
}