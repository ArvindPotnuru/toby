import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Tell Toby Grill and Bar in Succasunna, NJ about yourself and the role you're interested in — server, bartender, host, busser, cook, or dishwasher.",
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
