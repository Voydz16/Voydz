import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/footer/Footer";
import { Header } from "@/components/layout/header/Header";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SvgSprite } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { motionBootScript } from "@/lib/motion";
import { SiteProvider } from "@/providers/SiteProvider";
import "lenis/dist/lenis.css";
import "./globals.css";

const interTight = localFont({
  src: "../assets/fonts/inter-tight.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.title,
  keywords: ["creative agency", "brand identity", "packaging", "websites", "UI/UX", "motion", "3D", "Faisalabad"],
  openGraph: {
    type: "website",
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.title,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The boot script adds a motion class to <html> before React hydrates.
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>
        <SvgSprite />
        <SiteProvider>
          <Header />
          {children}
          <Footer />
        </SiteProvider>
        <SmoothScroll />
      </body>
    </html>
  );
}
