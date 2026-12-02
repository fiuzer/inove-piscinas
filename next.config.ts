import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [20, 40, 60, 75, 80, 90],
    formats: ["image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  async rewrites() {
    return [
      { source: "/guia-piscina-cristalina", destination: "/guia-piscina-cristalina/index.html" },
      { source: "/guia-piscina-cristalina/termos", destination: "/guia-piscina-cristalina/termos.html" },
      { source: "/guia-piscina-cristalina/privacidade", destination: "/guia-piscina-cristalina/privacidade.html" },
    ];
  },

  async headers() {
    return [
      {
        source: "/guia-piscina-cristalina/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
