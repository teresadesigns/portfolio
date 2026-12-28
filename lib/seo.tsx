import type { Metadata } from "next";
import { project } from "@/lib/projects";

export const siteUrl = "https://www.teresayeh.xyz";
export const siteTitle = "Teresa Yeh, UX researcher in healthcare and behavior change";
export const siteDescription =
  "Teresa Yeh is a UX researcher in healthcare and behavior change. MS in Human Centered Design & Engineering at the University of Washington, graduating June 2027.";
export const EMAIL = "teresa.yeh1999@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/teresa-yeh";
/** The last day the text on the site changed. The sitemap and the case studies use it. */
export const UPDATED = "2026-12-27";

type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** True when the route has its own opengraph-image file. */
  ownImage?: boolean;
  type?: "website" | "article";
  /** True when lib/markdown-pages.tsx has a Markdown copy of the page. */
  markdown?: boolean;
};

// Next merges metadata shallowly, so a page that inherits `openGraph` from the layout is shared as if it
// were the homepage. Every page sets its own title, description and URL through this helper.
export function pageMetadata({ path, title, description, ownImage, type = "website", markdown = type === "article" }: PageSeo): Metadata {
  const full = title.includes("Teresa Yeh") ? title : `${title} · Teresa Yeh`;
  const images = ownImage ? {} : { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteTitle }] };
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path, ...(markdown && { types: { "text/markdown": `${path}.md` } }) },
    openGraph: { title: full, description, url: path, siteName: "Teresa Yeh", locale: "en_US", type, ...images },
    twitter: { card: "summary_large_image", title: full, description, ...images },
  };
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

const personId = `${siteUrl}/#person`;
const personRef = { "@type": "Person", "@id": personId, name: "Teresa Yeh", url: siteUrl };

/** Who Teresa is, on every page, so search engines connect the name to this site. */
export function SiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            ...personRef,
            image: `${siteUrl}/about/teresa.webp?v=portrait`,
            jobTitle: "UX Researcher",
            description: siteDescription,
            affiliation: { "@type": "CollegeOrUniversity", name: "University of Washington" },
            alumniOf: { "@type": "CollegeOrUniversity", name: "Tatung University" },
            knowsAbout: [
              "UX research",
              "Human factors",
              "Usability testing",
              "User interviews",
              "Survey design",
              "Thematic analysis",
              "Healthcare",
              "Behavior change",
              "Human-centered design",
            ],
            knowsLanguage: ["en", "zh"],
            sameAs: [LINKEDIN],
          },
          { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Teresa Yeh", inLanguage: "en", author: { "@id": personId } },
        ],
      }}
    />
  );
}

/** Tells search engines that About is the page about this person. */
export function ProfileJsonLd() {
  return <JsonLd data={{ "@type": "ProfilePage", url: `${siteUrl}/about`, dateModified: UPDATED, mainEntity: { "@id": personId } }} />;
}

/** One case study, and where it sits in the site. */
export function CaseStudyJsonLd({ href }: { href: string }) {
  const { title, description, tags, published } = project(href);
  const url = `${siteUrl}${href}`;
  const crumbs = [["Home", siteUrl], ["Work", `${siteUrl}/work`], [title, url]];
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: title,
            description,
            url,
            mainEntityOfPage: url,
            image: `${url}/opengraph-image`,
            inLanguage: "en",
            datePublished: published,
            dateModified: UPDATED,
            author: personRef,
            keywords: tags,
          },
          { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
        ],
      }}
    />
  );
}

/** An essay. */
export function EssayJsonLd({ path, title, description, published }: { path: string; title: string; description: string; published: string }) {
  const url = `${siteUrl}${path}`;
  return (
    <JsonLd
      data={{
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: title,
        description,
        url,
        mainEntityOfPage: url,
        image: `${url}/opengraph-image`,
        inLanguage: "en",
        datePublished: published,
        dateModified: published,
        author: personRef,
      }}
    />
  );
}
