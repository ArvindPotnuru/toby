import type { Metadata } from "next";
import { siteConfig } from "@/lib/seo-config";
import { birthdayLabel, rewardLabel, rewardsProgram } from "@/data/rewards";

const title = `${rewardsProgram.name} | Earn ${rewardLabel} Off Every ${rewardsProgram.visitsPerReward} Visits`;
const description = `Join ${rewardsProgram.name} at Toby Grill and Bar in ${siteConfig.address.city}, ${siteConfig.address.state}. Get ${rewardsProgram.signupBonusVisits} bonus visit, earn ${rewardLabel} off every ${rewardsProgram.visitsPerReward} visits, and enjoy ${birthdayLabel} off during your ${rewardsProgram.birthdayWindow}.`;

/*
 * `title.absolute` because the root layout's template appends the restaurant
 * name, and the required title already ends with it — without this the tab
 * would read "… | Toby Grill and Bar | Toby Grill and Bar".
 */
export const metadata: Metadata = {
  title: { absolute: `${title} | ${siteConfig.name}` },
  description,
  alternates: { canonical: `${siteConfig.url}/rewards` },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/rewards`,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.openGraphImage, width: 753, height: 450 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [siteConfig.openGraphImage],
  },
};

export default function RewardsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
