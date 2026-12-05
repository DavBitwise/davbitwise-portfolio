import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.personName,
  url: siteConfig.url,
  description: siteConfig.description,
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
  knowsAbout: ["Computer Science", "Software Development", "Web Development", "Python", "TypeScript", "Next.js"],
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url),
  title: { default: siteConfig.title, template: "%s | DAVBITWISE" },
  description: siteConfig.description,
  applicationName: "DAVBITWISE",
  keywords: ["Dawit Dereje", "DAVBITWISE", "Computer Science", "Software Development", "Web Development", "Personal Portfolio"],
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    type: "website",
    siteName: "DAVBITWISE",
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Dawit Dereje — DAVBITWISE personal portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: "/og-image.png", alt: "Dawit Dereje — DAVBITWISE personal portfolio" }],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} /></body></html>;
}
