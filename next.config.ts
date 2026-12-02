import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  poweredByHeader: false,
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.vmhgroupsmr.com" }],
        destination: "https://vmhgroupsmr.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
