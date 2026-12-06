import type { Metadata } from "next";
import { Instrument_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { Suspense } from "react";
import Analytics from "./lib/tracking/Analytics";
import { GOOGLE_ADS_ID } from "./lib/tracking/ads";
import { getMetadataForPath } from "./lib/seo";
import { getSiteUrl } from "./lib/site";
import themeData from "./config/theme.json";
import SmoothScroll from "./components/ui/SmoothScroll";
import JobbChatWidget from "./components/ui/JobbChatWidget";
import ScrollAnimateInitializer from "./components/ui/ScrollAnimateInitializer";
import SiteJsonLd from "./components/seo/SiteJsonLd";
import "./globals.css";

// Obtém a URL base do site a partir do .env para configurar o metadataBase do Next.js
const siteUrl = getSiteUrl();

// Carrega os metadados principais (da rota Home "/")
const baseMetadata = getMetadataForPath("/");

const gscVerificationId = process.env.NEXT_PUBLIC_GSC_VERIFICATION_ID;
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const googleTagId = gaId || GOOGLE_ADS_ID;

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

const sofiaExtra = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-sofia-face",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: baseMetadata.title,
  description: baseMetadata.description,
  icons: {
    icon: themeData.favicon || "/favicon.ico",
  },
  alternates: baseMetadata.alternates,
  openGraph: {
    ...baseMetadata.openGraph,
    siteName: "JobbLive",
  },
  twitter: baseMetadata.twitter,
  ...(gscVerificationId
    ? { verification: { google: gscVerificationId } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      style={{
        "--font-title": "var(--font-instrument), sans-serif",
        "--font-body": "var(--font-instrument), sans-serif",
        "--font-sofia": "var(--font-sofia-face), sans-serif",
      } as React.CSSProperties}
      className={`${instrumentSans.variable} ${sofiaExtra.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              ${gaId ? `gtag('config', '${gaId}');` : ""}
              gtag('config', '${GOOGLE_ADS_ID}');
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-full flex flex-col" suppressHydrationWarning>
        <SiteJsonLd />
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        <ScrollAnimateInitializer />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <JobbChatWidget />
      </body>
    </html>
  );
}
