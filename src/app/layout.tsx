import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [
    "lawn cutting Mississauga",
    "lawn mowing Mississauga",
    "Meadowvale lawn cutting",
    "Streetsville lawn mowing",
    "Erin Mills lawn care",
    "Lisgar lawn cutting"
  ],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_CA",
    type: "website"
  },
  alternates: {
    canonical: siteConfig.url
  }
};

export const viewport: Viewport = {
  themeColor: "#14532d",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
