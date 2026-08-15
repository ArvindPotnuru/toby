"use client";

import { MotionConfig } from "framer-motion";

/**
 * Makes every Framer Motion animation on the site honour the OS
 * "reduce motion" setting. Server-rendered children pass straight through, so
 * wrapping the layout in this does not push the page into the client bundle.
 */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
