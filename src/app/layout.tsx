import type { Metadata, Viewport } from "next";
import {
  Cinzel_Decorative,
  Montserrat,
  Poiret_One,
  Roboto,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const poiret = Poiret_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-poiret-one",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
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
      "Full-Stack Developer & CEO of Reliablz. Explore verified client websites, SaaS builds, and digital engineering delivered across Canada, Cambodia, USA, and Europe.",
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
    <html
      lang="en"
      className={`${cinzel.variable} ${montserrat.variable} ${roboto.variable} ${poiret.variable}`}
    >
      <body className="antialiased selection:bg-[#FFA012]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
