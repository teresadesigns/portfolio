import type { Metadata } from "next";
import { Inter, Instrument_Serif, Newsreader } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/seo";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { CaseStudyToc } from "@/components/case-study-toc";

const serif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
});

// Readable text serif for participant quotes (the logo serif is display-only).
const quoteSerif = Newsreader({
  variable: "--font-quote",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteDescription =
  "Teresa Yeh is a UX researcher and MS HCDE student at the University of Washington, studying what stands between people and the support they need: healthcare, behavior change and long-term adoption.";

// Structured data so search engines can connect the name "Teresa Yeh" to this site.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Teresa Yeh",
  url: siteUrl,
  image: `${siteUrl}/about/teresa.jpg`,
  jobTitle: "UX Researcher",
  description: siteDescription,
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of Washington" },
    { "@type": "CollegeOrUniversity", name: "Tatung University" },
  ],
  knowsAbout: ["UX research", "Usability testing", "Healthcare", "Behavior change", "Human-centered design"],
  sameAs: ["https://www.linkedin.com/in/teresa-yeh"],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Teresa Yeh",
  authors: [{ name: "Teresa Yeh", url: siteUrl }],
  creator: "Teresa Yeh",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  title: {
    default: "Teresa Yeh — UX Researcher",
    template: "%s · Teresa Yeh",
  },
  description: siteDescription,
  openGraph: {
    title: "Teresa Yeh — UX Researcher",
    description: siteDescription,
    url: siteUrl,
    locale: "en_US",
    siteName: "Teresa Yeh",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teresa Yeh — UX Researcher",
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply a saved light/dark choice before first paint, so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${serif.variable} ${quoteSerif.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Nav />
        <CaseStudyToc />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
