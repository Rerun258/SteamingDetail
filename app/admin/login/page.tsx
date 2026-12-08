import { login } from "./actions";

const MESSAGES: Record<string, string> = {
  invalid: "Incorrect email or password.",
  "not-admin": "This account doesn't have admin access.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const message = error ? MESSAGES[error] : null;

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <form
        action={login}
        style={{
          width: "100%",
          maxWidth: 360,
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <h1 style={{ fontSize: "1.5rem", margin: 0 }}>Admin login</h1>

        {message && (
          <p role="alert" style={{ color: "#b00020", margin: 0 }}>
            {message}
          </p>
        )}

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            style={{ padding: "0.5rem" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            style={{ padding: "0.5rem" }}
          />
        </label>

        <button type="submit" style={{ padding: "0.6rem", cursor: "pointer" }}>
          Sign in
        </button>
      </form>
    </main>
  );
}
