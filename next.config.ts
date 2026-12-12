import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "10003",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
