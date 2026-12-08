import { createBrowserClient } from "@supabase/ssr";

// For client components ("use client"). It automatically uses the logged-in
// admin's session, so storage/database policies see them as that user.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}