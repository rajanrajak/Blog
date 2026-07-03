import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow any remote image host since post/author image URLs are user-provided.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
};

export default nextConfig;
