import type { Metadata, Viewport } from "next";
import {
  buildPortfolioJsonLd,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo-schema";
import { ThemeProvider } from "@/components/ThemeProvider";
import { THEME_INIT_SCRIPT } from "@/utils/theme";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0E0F12" },
    { media: "(prefers-color-scheme: light)", color: "#F7F7F7" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hasan T. (Hasan Tareen) | Full-Stack Developer & CEO, Reliablz",
    template: "%s | Hasan T. — Reliablz",
  },
  description:
    "Portfolio of Hasan Tareen (Hasan T.) — Full-Stack Next.js & WordPress Developer, Technical & Local SEO Specialist, and CEO of Reliablz in Lahore serving clients globally.",
  keywords: [
    "Hasan T.",
    "Hasan Tareen",
    "CEO Reliablz",
    "Full-Stack Developer",
    "Full-Stack Developer Lahore",
    "Next.js Developer",
    "WordPress Developer Pakistan",
    "Technical SEO Specialist",
    "Local SEO Consultant",
    "Upwork Top Rated Developer",
    "Fiverr Level 2 Web Developer",
    "Stripe Connect Developer",
    "Custom SaaS & Marketplace Architect",
    "Reliablz",
    "hasan.reliablzz.com",
  ],
  authors: [{ name: "Hasan Tareen (Hasan T.)", url: `${SITE_URL}/` }],
  creator: "Hasan Tareen (Hasan T.)",
  publisher: "Reliablz",
  category: "Technology & Web Development",
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      en: `${SITE_URL}/`,
      "x-default": `${SITE_URL}/`,
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "Hasan T. — Reliablz",
    title: "Hasan T. | Full-Stack Developer & CEO, Reliablz",
    description:
      "Top-Rated Upwork (100% JSS) & Level 2 Fiverr Full-Stack Engineer. Next.js, WordPress, Technical & Local SEO, and CEO of Reliablz.",
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Hasan T. (Hasan Tareen) — Full-Stack Developer & CEO of Reliablz Portfolio Preview",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasan T. | Full-Stack Developer & CEO, Reliablz",
    description:
      "Full-Stack Next.js & WordPress Developer, Technical SEO Specialist & CEO of Reliablz. 100% Upwork JSS · 113+ 5-Star Deliveries.",
    images: [
      {
        url: OG_IMAGE_URL,
        alt: "Hasan T. (Hasan Tareen) — Full-Stack Developer & CEO of Reliablz",
      },
    ],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/icon.png", type: "image/png" }],
    shortcut: ["/icon.png"],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "geo.region": "PK-PB",
    "geo.placename": "Lahore, Pakistan",
    "geo.position": "31.5204;74.3587",
    ICBM: "31.5204, 74.3587",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildPortfolioJsonLd();

  return (
    <html lang="en" className="dark" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://brand.reliablzz.com" />
        <link rel="dns-prefetch" href="https://cdn.simpleicons.org" />
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://brand.reliablzz.com/v1/brand.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Montserrat:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poiret+One&family=Roboto:wght@400;500;700&display=swap"
        />
        <meta property="og:image:secure_url" content={OG_IMAGE_URL} />
        <meta itemProp="image" content={OG_IMAGE_URL} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased selection:bg-[#9D25A3]/35 selection:text-[#222325] dark:selection:text-white"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
