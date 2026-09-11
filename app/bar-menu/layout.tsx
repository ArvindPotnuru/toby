import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bar Menu",
  description:
    "The bar at Toby Grill and Bar in Succasunna, NJ — cocktails, sixteen taps of draft beer, red, white, rosé and sparkling wine by the glass or bottle, plus bottles and cans.",
};

export default function BarMenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
