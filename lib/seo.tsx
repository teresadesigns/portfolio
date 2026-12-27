import type { Metadata } from "next";

export const siteUrl = "https://www.teresayeh.xyz";
export const siteTitle = "Teresa Yeh — UX Researcher";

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
  const shareTitle = `${title} · Teresa Yeh`;
  const images = ownImage ? {} : { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteTitle }] };
  return {
    title,
    description,
    alternates: { canonical: path, ...(markdown && { types: { "text/markdown": `${path}.md` } }) },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: "Teresa Yeh",
      locale: "en_US",
      type,
      ...images,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, ...images },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const personRef = { "@type": "Person", "@id": `${siteUrl}/#person`, name: "Teresa Yeh", url: siteUrl };

/** Structured data for one case study: the article itself and where it sits in the site. */
export function CaseStudyJsonLd({
  path,
  title,
  description,
  about,
  image,
}: {
  path: string;
  title: string;
  description: string;
  about: string[];
  image: string;
}) {
  const url = `${siteUrl}${path}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: title,
            description,
            url,
            mainEntityOfPage: url,
            image: `${siteUrl}${image}`,
            inLanguage: "en",
            author: personRef,
            about,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              { "@type": "ListItem", position: 2, name: "Work", item: `${siteUrl}/work` },
              { "@type": "ListItem", position: 3, name: title, item: url },
            ],
          },
        ],
      }}
    />
  );
}
