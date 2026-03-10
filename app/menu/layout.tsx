import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the full menu at Cinnamon Grill and Bar — Indian fusion cuisine including tandoori specialties, curries, biryanis, and more in Succasunna, NJ.",
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
