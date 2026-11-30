import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/content";
import { Article } from "@/components/article";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const { title, summary, publishedAt } = post.metadata;
  return {
    title,
    description: summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title, description: summary, publishedTime: publishedAt },
  };
}

export default async function Post({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return <Article entry={post} back={{ href: "/blog", label: "Writing" }} type="BlogPosting" />;
}
