import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones and other machines on the local network use the dev server (e.g. http://192.168.x.x:3000).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  images: {
    // Add the hosts of any remote photos here (for example a CMS or CDN).
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
};

export default nextConfig;
