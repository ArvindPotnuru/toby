import type { Metadata } from "next";
import { MENU_COMING_SOON } from "@/lib/seo-config";

export const metadata: Metadata = MENU_COMING_SOON
  ? {
      title: "Menu — Coming Soon",
      description:
        "A new menu is on its way at Toby Grill and Bar in Succasunna, NJ. Call us in the meantime and we'll talk you through what we're serving today.",
    }
  : {
      title: "Menu",
      description:
        "Explore the full menu at Toby Grill and Bar — Italian-American fusion: pasta, lamb rack, seafood, burgers, rice bowls, and more in Succasunna, NJ.",
    };

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
