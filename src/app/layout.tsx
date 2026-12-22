import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Qwigley } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/Header";
import { CustomCursor } from "@/components/CustomCursor";
import { PageTransition } from "@/components/PageTransition";
import { FloatingButtons } from "@/components/FloatingButtons";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const qwigley = Qwigley({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-qwigley",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.hireawais.com";

const GTM_ID = "GTM-NNKPF2VX";
const GA4_ID = "G-XFQPRL5N12";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muhammad Awais — Creative Web Developer & UI/UX Designer",
    template: "%s | Muhammad Awais",
  },
  description:
    "Portfolio of Muhammad Awais, an independent web developer and UI/UX designer based in Karachi, Pakistan. Specializing in Next.js, React, Shopify, WordPress, GSAP motion, and AI automation.",
  keywords: [
    "Muhammad Awais",
    "Web Developer Pakistan",
    "Next.js Developer",
    "React Developer",
    "Shopify Developer",
    "WordPress Developer",
    "UI UX Designer",
    "GSAP Creative Developer",
    "Freelance Web Developer Karachi",
  ],
  authors: [{ name: "Muhammad Awais", url: SITE_URL }],
  creator: "Muhammad Awais",
  publisher: "Muhammad Awais",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Muhammad Awais Portfolio",
    title: "Muhammad Awais — Creative Web Developer & UI/UX Designer",
    description:
      "Expressive, high-performance websites, Shopify stores, Next.js apps, and interactive digital experiences crafted by Muhammad Awais.",
    images: [
      {
        url: "/muhammad-awais-main-banner.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Awais — Web Developer & Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Awais — Creative Web Developer & UI/UX Designer",
    description:
      "Expressive, high-performance websites, Shopify stores, Next.js apps, and interactive digital experiences crafted by Muhammad Awais.",
    images: ["/muhammad-awais-main-banner.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
      verification: {
        google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
      },
    }
    : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Muhammad Awais",
      url: SITE_URL,
      image: `${SITE_URL}/muhammad-awais-main-banner.png`,
      jobTitle: "Creative Web Developer & UI/UX Designer",
      email: "mailto:awaisarain953@gmail.com",
      telephone: "+923103751421",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK",
      },
      sameAs: [
        "https://www.linkedin.com/in/muhammadawais-webdev/",
        "https://github.com/awaisarain-marker",
        "https://www.instagram.com/awais_khan_48",
        "https://www.fiverr.com/awaislancer48",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Muhammad Awais Portfolio",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics 4 (GA4) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
          strategy="afterInteractive"
        />
        <Script
          id="ga4-gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA4_ID}', { send_page_view: true });
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${qwigley.variable}`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <AnalyticsTracker />
        <Analytics />
        <CustomCursor />
        <PageTransition />
        <FloatingButtons />
        <SmoothScroll>
          <Header />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
