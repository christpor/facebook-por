import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "static.xx.fbcdn.net" },
      { protocol: "https", hostname: "www.facebook.com" },
      { protocol: "https", hostname: "scontent.*.fbcdn.net" }
    ]
  }
};

export default nextConfig;
