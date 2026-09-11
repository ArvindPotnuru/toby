import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The menu at Toby Grill and Bar in Succasunna, NJ — starters, soups and salads, 10” pizzas, mains including NY strip, lamb shank and grilled salmon, burgers, handhelds, and sides.",
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
