import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { RevealObserver } from "./components/site/RevealObserver";


export const metadata: Metadata = {
  metadataBase: new URL("https://megaglassdc.com"),
  title: "Mega Glass LLC | Commercial Glazing Contractor, Vienna, VA",
  description:
    "Commercial glazing partner for general contractors across Virginia, Maryland, Washington, DC and beyond. Design, supply and installation of glass and aluminum systems.",
  openGraph: {
    title: "Mega Glass LLC | Commercial glazing",
    description: "Commercial glazing. Built on expertise.",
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
