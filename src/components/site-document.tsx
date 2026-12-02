import type { Metadata } from "next";
import React from "react";
import { Analytics } from "@vercel/analytics/next";
import { defaultOgImage, indexableRobots, siteMetadata } from "@/lib/seo";
import "@/app/globals.css";

// First 12 SHA-256 characters of src/app/icon.svg; the regression test enforces a new URL when it changes.
const faviconUrl = "/icon.svg?v=63151849dd76";

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.baseUrl),
  applicationName: siteMetadata.name,
  title: {
    default: siteMetadata.title,
    template: siteMetadata.titleTemplate,
  },
  description: siteMetadata.description,
  authors: [{ name: "Julio Vela" }],
  creator: "Julio Vela",
  publisher: siteMetadata.name,
  category: "technology",
  icons: {
    icon: [{ url: faviconUrl, type: "image/svg+xml" }],
    shortcut: [faviconUrl],
    apple: [{ url: "/apple-icon", type: "image/png" }],
  },
  robots: indexableRobots,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [defaultOgImage],
    url: "/",
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [defaultOgImage.url],
    title: siteMetadata.title,
    description: siteMetadata.description,
  },
};

export default function RootLayout({
  children,
  locale = "en",
}: Readonly<{
  children: React.ReactNode;
  locale?: "es" | "en";
}>) {
  // Local next start has no Vercel Analytics endpoint, even with NODE_ENV=production.
  const analyticsEnabled = process.env.VERCEL === "1" && process.env.VERCEL_ENV !== "development";
  return (
    <html lang={locale}>
      <body className="min-h-screen bg-[color:var(--brand-soft)] text-[color:var(--brand-space)]">
        {children}
        {analyticsEnabled ? <Analytics /> : null}
      </body>
    </html>
  );
}
