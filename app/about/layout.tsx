import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Toby Grill and Bar — our story, our chef, and our vision for Italian-American fusion dining in Succasunna, NJ.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
