import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { Article } from "@/components/article";
import { SitePreview } from "@/components/site-preview";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getCaseStudy((await params).slug);
  if (!entry) return {};
  const { title, summary, publishedAt } = entry.metadata;
  return {
    title,
    description: summary,
    alternates: { canonical: `/work/${entry.slug}` },
    openGraph: { type: "article", title, description: summary, publishedTime: publishedAt },
  };
}

export default async function CaseStudy({ params }: Props) {
  const entry = getCaseStudy((await params).slug);
  if (!entry) notFound();

  // Prefer a project from site.ts linked to this case study; fall back to the MDX `link`.
  const project = projects.find((p) => p.caseStudy === entry.slug);
  const liveUrl = project?.url ?? entry.metadata.link;

  return (
    <Article entry={entry} back={{ href: "/work", label: "Work" }} type="CreativeWork">
      {liveUrl && (
        <figure className="flex flex-col gap-3">
          <SitePreview
            url={liveUrl}
            title={project?.title ?? entry.metadata.title}
            image={project?.image ?? entry.metadata.images?.[0]}
            embeddable={project?.embeddable}
            interactive
            priority
          />
          <figcaption className="text-center font-mono text-xs text-subtle">
            Live site. Scroll and click inside to explore.
          </figcaption>
        </figure>
      )}
    </Article>
  );
}
