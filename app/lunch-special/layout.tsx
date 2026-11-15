import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lunch Special",
  description:
    "Enjoy Toby Grill & Bar's $12.99 Lunch Special in Succasunna, NJ. Choose two from a sandwich, soup, or salad, Monday–Thursday from 12 Noon–2 PM. Dine-in only.",
};

export default function LunchSpecialLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
