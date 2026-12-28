import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root so a stray lockfile in a parent folder isn't picked up.
  turbopack: { root: __dirname },
  poweredByHeader: false,
  async headers() {
    // Pictures and sounds rarely change, so a visitor only gets them once a day.
    return [
      // The resume keeps Teresa’s name when a recruiter saves it.
      { source: "/resume.pdf", headers: [{ key: "Content-Disposition", value: 'inline; filename="Teresa-Yeh-Resume.pdf"' }] },
      {
        source: "/:file(.*\\.(?:webp|png|svg|wav))",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  async redirects() {
    return [
      // Old copy of the CTAR case study; the current one lives at /work/ctar-training.
      { source: "/work/project-4", destination: "/work/ctar-training", permanent: true },
      // There is one essay for now, so the short address goes straight to it.
      { source: "/writing", destination: "/writing/voice-id", permanent: false },
    ];
  },
  async rewrites() {
    // Markdown copies for AI tools: add .md to a page address.
    return {
      beforeFiles: [
        { source: "/work/:slug.md", destination: "/md/:slug" },
        { source: "/writing/:slug.md", destination: "/md/:slug" },
        { source: "/:slug(about|playground).md", destination: "/md/:slug" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
