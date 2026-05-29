import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ESLint soll den Produktions-Build (Deploy) nicht blockieren.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
