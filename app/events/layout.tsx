import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events & Private Dining",
  description:
    "Host your next event at Cinnamon Grill and Bar. Private dining, corporate events, catering, and special celebrations in Succasunna, NJ.",
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
