import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chef Mahendra Singh",
  description:
    "Meet Chef Mahendra Singh, the Morris County restaurateur and former Cinnamon owner opening Toby Grill and Bar in Succasunna, NJ.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
