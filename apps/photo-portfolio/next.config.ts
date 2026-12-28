import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@portfolio/ui"],
  images: {
    unoptimized: process.env.NODE_ENV === "development",
    formats: ["image/webp"],
    imageSizes: [],
    deviceSizes: [640, 1200, 2560],
    qualities: [80],
    minimumCacheTTL: 2678400, // 31 days (URLs are timestamped on upload)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.photosbybenwyatt.com",
        port: "",
        pathname: "/**",
        search: "",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "54321",
        pathname: "/storage/v1/object/public/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
