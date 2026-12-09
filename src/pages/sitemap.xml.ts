import type { APIRoute } from "astro"
import { categories, resources, sourceReviewedAt } from "../data/resources"
import { blogPosts } from "../data/blog"

const siteUrl = "https://developerresources.pages.dev"

const escapeXml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;")

export const GET: APIRoute = () => {
  const pages: { loc: string; priority: string }[] = [
    { loc: siteUrl, priority: "1.0" },
    { loc: `${siteUrl}/search/`, priority: "0.8" },
    { loc: `${siteUrl}/blog/`, priority: "0.8" },
    { loc: `${siteUrl}/pricing/`, priority: "0.7" },
    { loc: `${siteUrl}/submit/`, priority: "0.7" },
    { loc: `${siteUrl}/about/`, priority: "0.7" },
    ...blogPosts.map((post) => ({ loc: `${siteUrl}/blog/${post.slug}`, priority: "0.7" })),
    ...categories.map((category) => ({ loc: `${siteUrl}/categories/${category.id}`, priority: "0.9" })),
    ...resources.map((resource) => ({ loc: `${siteUrl}/tools/${resource.slug}`, priority: "0.8" })),
  ]
  const body = pages.map(({ loc, priority }) => `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${sourceReviewedAt}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`).join("\n")

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  })
}
