import type { Metadata } from "next";
import { Geist, Geist_Mono, Jomhuria, Inter, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jomhuria = Jomhuria({
  variable: "--font-jomhuria",
  weight: "400",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const clashGrotesk = localFont({
  src: "./fonts/ClashGrotesk-Variable.woff2",
  variable: "--font-clash",
  weight: "200 700",
});

const siteDescription =
  "UX Researcher studying what stands between people and the support they need. MS HCDE at UW; healthcare, behavior change, long-term adoption.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.teresayeh.xyz"),
  title: {
    default: "Teresa Yeh — UX Researcher",
    template: "%s · Teresa Yeh",
  },
  description: siteDescription,
  openGraph: {
    title: "Teresa Yeh — UX Researcher",
    description: siteDescription,
    url: "https://www.teresayeh.xyz",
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${jomhuria.variable} ${inter.variable} ${serif.variable} ${clashGrotesk.variable} antialiased`}
      >
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
