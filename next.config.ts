import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first for the full-bleed hero photograph — it is meaningfully
    // smaller than WebP at the same perceived quality. Next falls back to WebP
    // and then the original for browsers that do not accept it.
    formats: ["image/avif", "image/webp"],
    // Next 16 only honours quality values listed here (default: [75]). 82 is for
    // the full-bleed hero photograph, where 75 shows visible artefacts in the
    // large flat wall and ceiling areas.
    qualities: [75, 82],
  },
};

export default nextConfig;
