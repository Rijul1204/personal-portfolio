import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

const display = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const text = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-text" });
const book = IBM_Plex_Serif({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--font-book", preload: false });

const { description } = site;
const images = [{ url: "/images/og/site.jpg", width: 1200, height: 630, alt: site.name }];

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s | ${site.name}` },
  description,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  authors: [{ name: site.name, url: site.url }],
  openGraph: { type: "website", siteName: site.name, title: site.name, description, url: "/", locale: "en_US", images },
  twitter: { card: "summary_large_image", creator: "@rijul1204", title: site.name, description, images },
};

export const viewport: Viewport = { themeColor: "#042a52", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The points component writes the colours of the chapter on this element.
    <html lang="en" className={`${display.variable} ${text.variable} ${book.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
