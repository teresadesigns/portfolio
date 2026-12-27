import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { siteUrl, UPDATED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/work", ...projects.map((p) => p.href), "/about", "/playground"];
  return [
    ...paths.map((path) => ({ url: `${siteUrl}${path}`, lastModified: UPDATED })),
    { url: `${siteUrl}/reading` },
  ];
}
