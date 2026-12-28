import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { siteUrl, UPDATED } from "@/lib/seo";
import { essay } from "@/app/writing/voice-id/essay";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/work", ...projects.map((p) => p.href), "/about", "/playground"];
  return [
    ...paths.map((path) => ({ url: `${siteUrl}${path}`, lastModified: UPDATED })),
    { url: `${siteUrl}${essay.path}`, lastModified: essay.published },
    { url: `${siteUrl}/reading` },
  ];
}
