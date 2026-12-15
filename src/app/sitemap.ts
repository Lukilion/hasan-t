import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://hasan.reliablzz.com/",
      lastModified: new Date("2026-12-15T16:30:00Z"),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        "https://hasan.reliablzz.com/images/og-preview.jpg",
        "https://hasan.reliablzz.com/images/hasan.jpg",
      ],
    },
  ];
}
