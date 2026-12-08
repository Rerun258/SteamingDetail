import type { Metadata } from "next";
import "./global.css";
import NavBar from "./components/Nav/Nav";
import Footer from "./components/Footer/Footer";
import {businessSchema} from "./lib/schema";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.steamingdetail.com"),
  alternates: { canonical: "./" },
  title: {
    default: "Steaming Detail | Mobile Interior Detailing",
    template: "%s | Steaming Detail",
  },
  description:
    "Mobile interior detailing serving Skagit & Whatcom Counties — steam cleaning, stain, odor & pet hair removal.",
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="layout">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />

        <NavBar />
        <main className="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}