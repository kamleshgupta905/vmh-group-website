import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Cloud preview origin for this workspace; remove when deploying.
  allowedDevOrigins: [
    "lqly485njw-3000.agent37.app",
    "pv-c116396ee150-a37l-bdd77cb5-c9b6-4dfb-bbd5-9ed95fde2643.freebuff.site",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
  },
  poweredByHeader: false,
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
