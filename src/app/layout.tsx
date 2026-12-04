import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://davbitwise.dev"),
  title: {
    default: siteConfig.title,
    template: "%s | Davbitwise",
  },
  description: siteConfig.description,
  applicationName: "Davbitwise",
  keywords: ["Davbitwise", "Computer Science", "Developer Portfolio", "Python", "Web Development"],
  openGraph: {
    type: "website",
    siteName: "Davbitwise",
    title: siteConfig.title,
    description: siteConfig.description,
    url: "https://davbitwise.dev",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "DAVBITWISE — Bots, web apps and practical tools" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: "/og-image.png", alt: "DAVBITWISE — Bots, web apps and practical tools" }],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
