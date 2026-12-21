import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/footer/Footer";
import { Header } from "@/components/layout/header/Header";
import { ScrollBlur } from "@/components/motion/ScrollBlur";
import { ScrollRefresh } from "@/components/motion/ScrollRefresh";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SvgSprite } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { motionBootScript } from "@/lib/motion";
import { SiteProvider } from "@/providers/SiteProvider";
import "./globals.css";

const interTight = localFont({
  src: "../../public/fonts/inter-tight.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.title,
  // Files live in /public; the web app manifest comes from app/manifest.ts.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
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
          <SmoothScroll>
            <Header />
            {children}
            <Footer />
            <ScrollBlur />
          </SmoothScroll>
        </SiteProvider>
        <ScrollRefresh />
      </body>
    </html>
  );
}
