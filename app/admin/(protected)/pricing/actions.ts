// FILE:   actions.ts
// FOLDER: app/admin/(protected)/pricing/
// FULL PATH: app/admin/(protected)/pricing/actions.ts
// WHAT:   Server actions that create, update and delete services in Supabase.
// (Keep "use server" as the first line of code, below these comments.)

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import { CATEGORIES, PAGE_PATH, PRICE_TYPES } from "./shared";

/* ---------- helpers (not exported, so they stay server-only) ---------- */

// Server actions are public endpoints, so check the user inside each one
// even though the (protected) layout already guards the pages.
async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authorized");
  return supabase;
}

function readNumber(formData: FormData, key: string): number | null {
  const raw = String(formData.get(key) ?? "").trim();
  if (raw === "") return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) throw new Error(`Invalid value for ${key}`);
  return n;
}

function readService(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) throw new Error("Name is required");

  const category = String(formData.get("category"));
  const priceType = String(formData.get("price_type"));
  if (!CATEGORIES.includes(category as (typeof CATEGORIES)[number])) {
    throw new Error("Invalid category");
  }
  if (!PRICE_TYPES.includes(priceType as (typeof PRICE_TYPES)[number])) {
    throw new Error("Invalid price type");
  }

  const priceMin = readNumber(formData, "price_min");
  if (priceMin === null) throw new Error("Price is required");
  const priceMax = readNumber(formData, "price_max");
  if (priceMax !== null && priceMax < priceMin) {
    throw new Error("Max price can't be lower than the price");
  }

  return {
    name,
    description: String(formData.get("description") ?? "").trim() || null,
    category,
    price_type: priceType,
    price_min: priceMin,
    price_max: priceMax,
    sort_order: readNumber(formData, "sort_order") ?? 0,
    active: formData.get("active") === "on",
  };
}

function refreshPages() {
  revalidatePath(PAGE_PATH);
  revalidatePath("/services");
  revalidatePath("/scheduling");
}

function messageFrom(e: unknown) {
  return e instanceof Error ? e.message : "Something went wrong";
}

/* ---------- actions ---------- */
// redirect() works by throwing, so it's always called outside try/catch.

export async function createService(formData: FormData) {
  let message: string | null = null;
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("services").insert(readService(formData));
    if (error) message = error.message;
  } catch (e) {
    message = messageFrom(e);
  }

  if (message) redirect(`${PAGE_PATH}/new?error=${encodeURIComponent(message)}`);
  refreshPages();
  redirect(`${PAGE_PATH}?notice=created`);
}

export async function updateService(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  let message: string | null = null;
  try {
    if (!id) throw new Error("Missing id");
    const supabase = await requireAdmin();
    const { data, error } = await supabase
      .from("services")
      .update(readService(formData))
      .eq("id", id)
      .select("id");
    if (error) {
      message = error.message;
    } else if (!data || data.length === 0) {
      // Supabase doesn't error when row-level security blocks an update;
      // it just changes zero rows. Catch that here.
      message =
        "Nothing was saved. The database blocked the update. Check the admin email in the services policies.";
    }
  } catch (e) {
    message = messageFrom(e);
  }

  if (message) {
    redirect(`${PAGE_PATH}/${id}?error=${encodeURIComponent(message)}`);
  }
  refreshPages();
  redirect(`${PAGE_PATH}?notice=saved`);
}

export async function deleteService(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  let message: string | null = null;
  try {
    if (!id) throw new Error("Missing id");
    const supabase = await requireAdmin();
    const { data, error } = await supabase
      .from("services")
      .delete()
      .eq("id", id)
      .select("id");
    if (error) {
      message = error.message;
    } else if (!data || data.length === 0) {
      message =
        "Nothing was deleted. The database blocked it. Check the admin email in the services policies.";
    }
  } catch (e) {
    message = messageFrom(e);
  }

  if (message) {
    redirect(`${PAGE_PATH}/${id}?error=${encodeURIComponent(message)}`);
  }
  refreshPages();
  redirect(`${PAGE_PATH}?notice=deleted`);
}