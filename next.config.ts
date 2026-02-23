import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://datumhub.fly.dev/api/:path*",
      },
      {
        source: "/docs",
        destination: "https://datumhub.fly.dev/docs",
      },
      {
        source: "/openapi.json",
        destination: "https://datumhub.fly.dev/openapi.json",
      },
    ];
  },
};

export default nextConfig;
