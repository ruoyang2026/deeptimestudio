import type { Metadata } from "next";
import Script from "next/script";
import "../styles/globals.css";
import "../styles/related.css";
import "../styles/collect.css";
import "../styles/tools-demo.css";
import { SITE_URL, SITE_NAME } from "../lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Deep Time Studio | Free Fossil Identification",
  description:
    "The largest visual fossil database on the web — 3,524 taxa with real specimen photos. Identify your fossil free against 3,312 species. No sign-up, no limit.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: "Deep Time Studio | Free Fossil Identification",
    description:
      "The largest visual fossil database on the web — 3,524 taxa with real specimen photos. Identify your fossil free against 3,312 species. No sign-up, no limit.",
    url: SITE_URL,
    images: [{ url: `${SITE_URL}/trilobite-shop-cover.webp`, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deep Time Studio | Free Fossil Identification",
    description:
      "The largest visual fossil database on the web — 3,524 taxa with real specimen photos. Identify your fossil free against 3,312 species. No sign-up, no limit.",
    images: [`${SITE_URL}/trilobite-shop-cover.webp`],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description:
        "The largest visual fossil database on the web — 3,524 taxa with real specimen photos: ammonites, trilobites, brachiopods, fossil shark teeth and dinosaurs.",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          // Archive search, not the homepage: /?q=… URLs were 43 of the
          // 99 GSC duplicate-parameter URLs (2026-12-28 hygiene).
          urlTemplate: `${SITE_URL}/archive/trilobites?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6135524846646839"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="7848ff99-fcd0-4682-ac62-2495b27f4dc5"
          data-domains="deep-time-studio.com,www.deep-time-studio.com"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
