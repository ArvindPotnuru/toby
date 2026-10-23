import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Happy Hour",
  description:
    "Happy Hour at Toby Grill and Bar in Succasunna, NJ. Monday–Thursday 3–6 PM and Late Night Happy Hour Sunday–Thursday 9–11 PM.",
};

export default function HappyHourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
