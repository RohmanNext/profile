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

export default function robots(): MetadataRoute.Robots {
  const siteUrl = resolveSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
