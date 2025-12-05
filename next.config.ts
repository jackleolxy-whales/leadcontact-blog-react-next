import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "app.leadcontact.ai",
      },
      {
        protocol: "https",
        hostname: "leadcontact.ai",
      },
    ],
  },
};

export default nextConfig;
