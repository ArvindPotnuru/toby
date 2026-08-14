import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SITE_LIVE, siteConfig } from "@/lib/seo-config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { OrderOnlineSticky } from "@/components/OrderOnlineButton";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.cuisine} | Succasunna, NJ`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  verification: {
    google: "zDbdPLmgith85CUwdUFHAPzRJDTx5W8osRGZ2l0fQao",
  },
  icons: {
    icon: "/images/toby-logo.png",
    apple: "/images/toby-logo.png",
  },
  ...(SITE_LIVE
    ? {}
    : { robots: { index: false, follow: false } }),
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.openGraphImage, width: 753, height: 450 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.openGraphImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased bg-charcoal text-cream font-sans">
        <JsonLd />
        <Navbar />
        <main
          className={
            siteConfig.onlineOrderingEnabled ? "pb-20 md:pb-0" : undefined
          }
        >
          {children}
        </main>
        <Footer />
        {siteConfig.onlineOrderingEnabled && <OrderOnlineSticky />}
      </body>
    </html>
  );
}
