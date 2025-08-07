import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["uts-startup-gambar.s3.us-east-1.amazonaws.com"],
  },
  reactStrictMode: true,
};

export default nextConfig;
