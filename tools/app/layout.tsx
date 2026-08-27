import type { Metadata } from "next";
import "./globals.css";
import { GlowBackground } from "@/components/GlowBackground";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "QuanticData — Free web-data tools, Dataset Builder & scraper playgrounds",
    template: "%s · QuanticData",
  },
  description:
    "Free browser tools for scraping & SEO — proxy format converter, user-agent generator, cURL-to-code, UULE generator, JSON⇄CSV — plus a Dataset Builder and live scraper playgrounds. Powered by 90M+ residential IPs.",
  metadataBase: new URL("https://quantumproxies.io"),
  openGraph: {
    title: "QuanticData — Free web-data tools",
    description: site.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <GlowBackground />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
