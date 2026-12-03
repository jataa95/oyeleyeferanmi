import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The Vercel account's Image Optimization quota is used up (requests return 402),
    // so serve the pre-sized JPGs in src/assets directly instead of through /_next/image.
    unoptimized: true,
  },
};

export default nextConfig;
