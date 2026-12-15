import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hasan T. — Full-Stack Developer & CEO, Reliablz",
    short_name: "Hasan T.",
    description:
      "Official portfolio of Hasan Tareen (Hasan T.), Full-Stack Next.js & WordPress Developer, Technical SEO Specialist, and Founder & CEO of Reliablz.",
    start_url: "/",
    display: "standalone",
    background_color: "#0E0F12",
    theme_color: "#0E0F12",
    lang: "en",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/images/reliablz-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
