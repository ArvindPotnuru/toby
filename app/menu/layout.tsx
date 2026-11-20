import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The menu at Toby Grill and Bar in Succasunna, NJ — starters, soups and salads, mains including NY strip, lamb shank and grilled salmon, burgers, handhelds, a kids menu, sides, and soft drinks.",
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
