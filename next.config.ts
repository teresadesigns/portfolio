import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root so a stray lockfile in a parent folder isn't picked up.
  turbopack: { root: __dirname },
  poweredByHeader: false,
  async redirects() {
    return [
      // Old copy of the CTAR case study; the current one lives at /work/ctar-training.
      { source: "/work/project-4", destination: "/work/ctar-training", permanent: true },
    ];
  },
};

export default nextConfig;
