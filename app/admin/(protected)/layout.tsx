import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { logout } from "../login/actions";

// Every page placed inside app/admin/(protected)/ goes through this check.
// The "(protected)" folder name is a route group: it does not appear in the URL.
export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: adminRow } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRow) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=not-admin");
  }

  return (
    <div>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.75rem 1.5rem",
          borderBottom: "1px solid #ddd",
        }}
      >
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link href="/admin">Dashboard</Link>
          {/* Add links here as you build pages, e.g. /admin/photos */}
        </nav>
        <form action={logout}>
          <button type="submit" style={{ cursor: "pointer" }}>
            Log out
          </button>
        </form>
      </header>
      <div style={{ padding: "1.5rem" }}>{children}</div>
    </div>
  );
}
