import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        pathname: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
};

export default nextConfig;
