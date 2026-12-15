import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "GPTBot",
          "PerplexityBot",
          "Claude-Web",
          "facebookexternalhit",
          "WhatsApp",
          "Twitterbot",
          "LinkedInBot",
        ],
        allow: "/",
      },
    ],
    host: "https://hasan.reliablzz.com",
    sitemap: "https://hasan.reliablzz.com/sitemap.xml",
  };
}
