import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   allowedDevOrigins: ["crunchy-banter-unit.ngrok-free.dev"],
   devIndicators:false,
    images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/photos/**",
      },
    ],
  },
};

export default nextConfig;
