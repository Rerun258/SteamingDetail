import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Mobile Interior Detailing",
  description:
    "Choose your package and add-ons, get an instant estimate, and book a mobile interior detail in Skagit & Whatcom Counties.",
};

export default function SchedulingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}