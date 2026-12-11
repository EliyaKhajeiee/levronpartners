import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/lib/site";
import { organizationSchema } from "@/lib/schema";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MetaPixel } from "@/components/MetaPixel";

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${body.variable} h-full antialiased`}>
      <head>
        <meta
          name="business-profile-verification"
          content="27fRh3Ml2dWBpcSeVnemE3Fn9xdfSaiI8DUabrWC1jA"
        />
        <script
          id="vtag-ai-js"
          async
          src="https://r2.leadsy.ai/tag.js"
          data-pid="WDGcUbfQZ7DAemCQ"
          data-version="062024"
        />
      </head>
      <body className="bg-paper text-ink flex min-h-full flex-col">
        <JsonLd data={organizationSchema()} />
        <MetaPixel />
        <Nav />
        {children}
        <Footer />
        {/* Welcome video popup is paused. Restore with <BuildExpoWelcomeModal /> from @/components/buildexpo/BuildExpoWelcomeModal. */}
        <Analytics />
      </body>
    </html>
  );
}
