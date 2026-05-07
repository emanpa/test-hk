import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 100],
  },
  async redirects() {
    return [
      {
        source: "/academie-digitale",
        destination: "/academie",
        permanent: true,
      },
      {
        source: "/equipe",
        destination: "/notre-staff",
        permanent: true,
      },
      {
        source: "/education",
        destination: "/astuces",
        permanent: true,
      },
      {
        source: "/education/:slug*",
        destination: "/astuces/:slug*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
