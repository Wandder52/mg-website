import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { RevealObserver } from "./components/site/RevealObserver";


export const metadata: Metadata = {
  metadataBase: new URL("https://megaglassdc.com"),
  title: "Mega Glass LLC | Commercial Glazing Contractor, Vienna, VA",
  description:
    "Commercial glazing subcontractor in Vienna, VA. Storefronts, curtain walls and interior glazing for general contractors in Virginia, Maryland, DC and 15+ states.",
  openGraph: {
    title: "Mega Glass LLC | Commercial glazing & aluminum systems",
    description: "Storefronts, curtain walls and interior glazing, from estimating through installation.",
    images: ["/images/work/hero-pinnacle.jpg"],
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
      </body>
    </html>
  );
}
