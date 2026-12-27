import type { MetadataRoute } from "next";

const base = "https://www.teresayeh.xyz";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/work", priority: 0.9 },
    { path: "/work/ctar-training", priority: 0.8 },
    { path: "/work/deskes", priority: 0.8 },
    { path: "/work/spendsense", priority: 0.8 },
    { path: "/work/pebble", priority: 0.7 },
    { path: "/work/notion", priority: 0.7 },
    { path: "/about", priority: 0.8 },
    { path: "/playground", priority: 0.6 },
    { path: "/reading", priority: 0.5 },
  ];
  return pages.map(({ path, priority }) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
