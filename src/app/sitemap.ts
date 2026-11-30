import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getCaseStudies, getPosts } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString().split("T")[0];
  const pages = ["", "/about", "/work", "/blog"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: today,
  }));
  const posts = getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.metadata.publishedAt }));
  const work = getCaseStudies().map((c) => ({ url: `${site.url}/work/${c.slug}`, lastModified: c.metadata.publishedAt }));
  return [...pages, ...work, ...posts];
}
