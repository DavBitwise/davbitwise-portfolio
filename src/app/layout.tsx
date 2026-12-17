import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import "./globals.css";
import "./signature.css";
import { siteConfig } from "@/lib/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.personName,
  url: siteConfig.url,
  description: siteConfig.description,
  sameAs: [
    siteConfig.socials.github,
    siteConfig.socials.linkedin,
  ],
  knowsAbout: [
    "Computer Science",
    "Software Development",
    "Web Development",
    "Python",
    "TypeScript",
    "Next.js",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url
  ),
  title: {
    default: siteConfig.title,
    template: "%s | DAVBITWISE",
  },
  description: siteConfig.description,
  applicationName: "DAVBITWISE",
  keywords: [
    "Dawit",
    "DAVBITWISE",
    "Computer Science",
    "Software Development",
    "Web Development",
    "Personal Portfolio",
  ],
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    type: "website",
    siteName: "DAVBITWISE",
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: "/og-image.png?v=5",
        width: 1200,
        height: 630,
        alt: "Dawit — DAVBITWISE personal portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png?v=5",
        alt: "Dawit — DAVBITWISE personal portfolio",
      },
    ],
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico?v=5",
        sizes: "16x16 32x32 48x48 64x64",
        type: "image/x-icon",
      },
      {
        url: "/favicon-32.png?v=5",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon.svg?v=5",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png?v=5",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <Analytics />
        <SpeedInsights />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
      </body>
    </html>
  );
}