import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0E0F12",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hasan.reliablzz.com"),
  title: "Hasan T. | Full-Stack Developer & CEO, Reliablz",
  description:
    "Portfolio of Hasan Tareen (Hasan T.) — Full-Stack Developer, System Architect, Top-Rated Upwork & Level 2 Fiverr Engineer, and CEO of Reliablz. Building high-speed web apps, WordPress & Next.js platforms, and technical SEO systems for global clients.",
  openGraph: {
    type: "website",
    url: "https://hasan.reliablzz.com",
    siteName: "Hasan T. — Reliablz",
    title: "Hasan T. | Full-Stack Developer & CEO, Reliablz",
    description:
      "Full-Stack Developer & CEO of Reliablz. Explore verified client websites, SaaS builds, and digital engineering delivered across Canada, USA, Europe, and Asia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasan T. | Full-Stack Developer & CEO, Reliablz",
    description:
      "Full-Stack Developer & CEO of Reliablz — Production Next.js, WordPress, e-commerce, and technical SEO architectures.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://brand.reliablzz.com/v1/brand.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Montserrat:wght@400;500;600;700;800&family=Poiret+One&family=Roboto:wght@400;500;700&display=swap"
        />
      </head>
      <body className="antialiased selection:bg-[#FFA012]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
