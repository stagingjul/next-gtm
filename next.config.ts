import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['vpadyooogwivnudupbdq.supabase.co'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vpadyooogwivnudupbdq.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
