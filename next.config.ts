// import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      // You can add other hosts here in the future, e.g.:
      // {
      //   protocol: 'https',
      //   hostname: 'your-own-image-host.com',
      // },
    ],
  },
};

export default nextConfig;
