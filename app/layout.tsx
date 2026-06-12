import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ECONOM AUTO SERVICE — serwis samochodowy we Wrocławiu",
    template: "%s | ECONOM AUTO SERVICE",
  },
  description: siteConfig.description,
  keywords: [
    "serwis samochodowy Wrocław",
    "naprawa samochodów",
    "diagnostyka samochodowa",
    "warsztat samochodowy Wrocław",
    "wymiana oleju",
    "naprawa zawieszenia",
  ],
  alternates: {
    canonical: "/",
    languages: {
      pl: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "ECONOM AUTO SERVICE — naprawa auta bez zbędnych słów",
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-service.png",
        width: 1536,
        height: 1024,
        alt: "Nowoczesna strefa serwisowa ECONOM AUTO SERVICE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ECONOM AUTO SERVICE",
    description: siteConfig.description,
    images: ["/images/hero-service.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body className={`${manrope.variable} antialiased`}>{children}</body>
    </html>
  );
}
