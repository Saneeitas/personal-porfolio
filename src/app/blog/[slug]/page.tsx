import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/content";
import { Article } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const { title, summary, publishedAt } = post.metadata;
  return pageMetadata({ title, description: summary, path: `/blog/${post.slug}`, type: "article", publishedTime: publishedAt });
}

export default async function Post({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return <Article entry={post} back={{ href: "/blog", label: "Writing" }} type="BlogPosting" />;
}
