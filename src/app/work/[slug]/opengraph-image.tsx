import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getCaseStudy((await params).slug);
  return ogImage({ title: entry?.metadata.title ?? "Work", eyebrow: "Case study" });
}
