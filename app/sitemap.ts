import type { MetadataRoute } from "next"
import { getAllOffers } from "@/lib/data"
import { absoluteUrl } from "@/lib/site"

// Written to a file at build time (static export).
export const dynamic = "force-static"

/**
 * Date the content last changed, told to search engines. Update it when the treks or the legal
 * pages change: a date that moves at every build would make them recrawl pages for nothing.
 */
const CONTENT_UPDATED = new Date("2026-12-17")
const LEGAL_UPDATED = new Date("2026-11-01")

export default function sitemap(): MetadataRoute.Sitemap {
  const offers = getAllOffers().map((offer) => ({
    url: absoluteUrl(`/book/${offer.id}/`),
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [
    { url: absoluteUrl("/"), lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 1 },
    ...offers,
    ...["/terms/", "/privacy/", "/legal/"].map((path) => ({
      url: absoluteUrl(path),
      lastModified: LEGAL_UPDATED,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ]
}
