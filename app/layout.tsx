import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { RevealObserver } from "./components/site/RevealObserver";
import { Analytics } from "./components/site/Analytics";
import { GOOGLE_SITE_VERIFICATION } from "@/lib/analytics";


export const metadata: Metadata = {
  metadataBase: new URL("https://megaglassdc.com"),
  title: "Mega Glass LLC | Commercial Glazing Contractor, Vienna, VA",
  description:
    "Commercial glazing subcontractor in Vienna, VA. Storefronts, curtain walls and interior glazing for general contractors in Virginia, Maryland, DC and 15+ states.",
  openGraph: {
    title: "Mega Glass LLC | Commercial glazing & aluminum systems",
    description: "Storefronts, curtain walls and interior glazing, from estimating through installation.",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Mega Glass: commercial glazing & aluminum systems" }],
  },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-cover.jpg"],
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
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        {children}
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
