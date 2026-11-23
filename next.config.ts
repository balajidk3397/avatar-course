import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: lets a phone on the same Wi-Fi load the dev server at
  // http://192.168.x.x:3001 (Next blocks non-localhost dev origins by default).
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sn-main.b-cdn.net",
      },
    ],
  },
};

export default nextConfig;
