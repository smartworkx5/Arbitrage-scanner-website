import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { guides } from "@/lib/guides";
import { blogPosts } from "@/lib/blog-posts";
import { pairs } from "@/lib/pairs";

// next.config.mjs sets trailingSlash: true, so every canonical URL ends
// with "/". Sitemap entries MUST use the canonical (trailing-slash) form —
// listing the no-slash form makes every entry a 308 redirect, which Google
// reports as "Page with redirect" and deprioritises for discovery.
const u = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}/`);

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified on static/pair pages: claiming every page changed at
  // every deploy (the old `lastModified: now`) is false freshness and
  // Google discounts it. Blog/guide entries keep their real dateModified.
  return [
    {
      url: u("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: u("/guides"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...guides.map((g) => ({
      url: u(`/guides/${g.slug}`),
      lastModified: new Date(g.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: u("/arbitrage"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: u("/live"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: u("/arbitrage-calculator"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: u("/affiliates"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: u("/pricing"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...pairs.map((p) => ({
      url: u(`/arbitrage/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: u("/best-crypto-arbitrage-scanners"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: u("/glossary"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: u("/blog"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...blogPosts.map((b) => ({
      url: u(`/blog/${b.slug}`),
      lastModified: new Date(b.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: u("/about"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: u("/privacy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
