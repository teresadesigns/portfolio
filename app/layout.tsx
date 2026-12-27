import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteJsonLd, siteDescription, siteTitle, siteUrl } from "@/lib/seo";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Outline } from "@/components/outline";

// One family for the whole site, from the logo to the captions.
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Teresa Yeh",
  authors: [{ name: "Teresa Yeh", url: siteUrl }],
  creator: "Teresa Yeh",
  title: { default: siteTitle, template: "%s · Teresa Yeh" },
  description: siteDescription,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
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
      <body className={hanken.variable}>
        <a className="skip" href="#main">Skip to content</a>
        <SiteJsonLd />
        <Nav />
        <Outline />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
