import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Happy Hour",
  description:
    "Happy Hour at Toby Grill and Bar in Succasunna, NJ — Monday–Thursday, 3–6 PM. Drink specials and food specials at Happy Hour prices.",
};

export default function HappyHourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
