import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the full menu at Toby Grill and Bar — Italian-American fusion: pasta, lamb rack, seafood, burgers, rice bowls, and more in Succasunna, NJ.",
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
