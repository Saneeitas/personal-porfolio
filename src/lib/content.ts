import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Frontmatter = {
  title: string;
  publishedAt: string;
  summary: string;
  tag?: string;
  image?: string;
  images?: string[];
  link?: string;
};

export type Entry = {
  slug: string;
  metadata: Frontmatter;
  content: string;
  readingTime: number;
};

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

function readCollection(collection: "posts" | "projects"): Entry[] {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      const words = content.trim().split(/\s+/).length;
      return {
        slug: file.replace(/\.mdx$/, ""),
        metadata: {
          title: data.title ?? "",
          publishedAt: data.publishedAt ?? "",
          summary: data.summary ?? "",
          tag: data.tag,
          image: data.image,
          images: data.images ?? [],
          link: data.link,
        },
        content,
        readingTime: Math.max(1, Math.round(words / 220)),
      };
    })
    .sort((a, b) => +new Date(b.metadata.publishedAt) - +new Date(a.metadata.publishedAt));
}

export const getPosts = () => readCollection("posts");
export const getCaseStudies = () => readCollection("projects");

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
export const getCaseStudy = (slug: string) => getCaseStudies().find((p) => p.slug === slug);

export function formatDate(date: string, style: "short" | "long" = "long") {
  if (!date) return "";
  return new Date(date.includes("T") ? date : `${date}T00:00:00`).toLocaleDateString("en-GB", {
    year: "numeric",
    month: style === "long" ? "long" : "short",
    day: style === "long" ? "numeric" : undefined,
  });
}
