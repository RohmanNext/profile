import type { MetadataRoute } from "next";

function resolveSiteUrl(): string {
  const rawUrl = process.env.APP_URL;
  if (rawUrl) {
    try {
      return new URL(rawUrl).origin;
    } catch {
      // Fallback when APP_URL is a placeholder or invalid
    }
  }
  return "https://rohman-profile.vercel.app";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveSiteUrl();
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/cv`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
