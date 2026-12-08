import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "70vh",
      backgroundColor: "#121212",
      color: "#ffffff",
      textAlign: "center",
      padding: "2rem"
    }}>
      <h1 style={{ fontSize: "5rem", margin: "0", color: "#e63946" }}>404</h1>
      <h2 style={{ fontSize: "1.8rem", margin: "1rem 0" }}>Page Not Found</h2>
      <p style={{ color: "#bbbbbb", marginBottom: "2rem", maxWidth: "400px" }}>
        Sorry, the page you are looking for doesn't exist or has been moved.
      </p>
      <Link 
        href="/"
        style={{
          backgroundColor: "#e63946",
          color: "#ffffff",
          padding: "0.75rem 1.5rem",
          borderRadius: "6px",
          textDecoration: "none",
          fontWeight: "bold"
        }}
      >
        Return Home
      </Link>
    </main>
  );
}