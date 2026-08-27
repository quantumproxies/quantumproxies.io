import type { Metadata } from "next";
import "./globals.css";
import { GlowBackground } from "@/components/GlowBackground";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "QuantumProxies Tools — Web-data playground & Dataset Builder",
    template: "%s · QuantumProxies Tools",
  },
  description:
    "Free interactive tools for scraping, SERP, maps, price monitoring and dataset building — powered by 90M+ residential IPs. Try live, then run for real with 5,000 free credits.",
  metadataBase: new URL("https://quantumproxies.io"),
  openGraph: {
    title: "QuantumProxies Tools",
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
