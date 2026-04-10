import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://lightning-energy.com.au";
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/solar-batteries`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/heat-pumps`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ev-chargers`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/air-conditioning`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/tesla-powerwall-3`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/reviews`, lastModified, changeFrequency: "weekly", priority: 0.7 },
  ];
}
