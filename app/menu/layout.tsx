import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The menu at Toby Grill and Bar in Succasunna, NJ — starters, soups and salads, mains including steak frites, lamb shank and pan roasted salmon, handhelds, burgers, and 10” pizzas.",
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
