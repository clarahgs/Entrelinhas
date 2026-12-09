import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // As capas dos livros vêm de URLs externas digitadas pelo usuário.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
};

export default nextConfig;
