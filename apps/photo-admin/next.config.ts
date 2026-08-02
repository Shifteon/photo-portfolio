import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },
  transpilePackages: ["@portfolio/ui"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.photosbybenwyatt.com",
        port: "",
        pathname: "/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
