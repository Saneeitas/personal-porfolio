import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { formatDate, type Entry } from "@/lib/content";
import { Mdx } from "./mdx";
import { JsonLd, breadcrumbs, ids } from "@/lib/seo";

export function Article({
  entry,
  back,
  type,
  children,
}: {
  entry: Entry;
  back: { href: string; label: string };
  type: "BlogPosting" | "CreativeWork";
  /** Optional content rendered between the header and the body (e.g. a live preview). */
  children?: ReactNode;
}) {
  const { metadata } = entry;
  const path = `${back.href}/${entry.slug}`;
  const url = `${site.url}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": type,
    headline: metadata.title,
    description: metadata.summary,
    datePublished: metadata.publishedAt,
    dateModified: metadata.publishedAt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: `${url}/opengraph-image`,
    inLanguage: "en",
    author: { "@id": ids.person, "@type": "Person", name: site.name, url: site.url },
    publisher: { "@id": ids.person },
    ...(metadata.tag ? { keywords: metadata.tag } : {}),
  };
  const crumbs = breadcrumbs([
    { name: "Home", path: "/" },
    { name: back.label, path: back.href },
    { name: metadata.title, path },
  ]);

  return (
    <article className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 sm:pt-20">
      <JsonLd data={jsonLd} />
      <JsonLd data={crumbs} />
      <div className="mx-auto max-w-2xl">
        <Link href={back.href} className="text-sm text-muted transition-colors hover:text-fg">
          ← {back.label}
        </Link>
        <header className="animate-in mt-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-subtle">
            <time dateTime={metadata.publishedAt}>{formatDate(metadata.publishedAt)}</time>
            <span aria-hidden>·</span>
            <span>{entry.readingTime} min read</span>
            {metadata.tag && (
              <>
                <span aria-hidden>·</span>
                <span className="text-accent">{metadata.tag}</span>
              </>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.1]">
            {metadata.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{metadata.summary}</p>
        </header>
      </div>

      {children && <div className="mt-12">{children}</div>}

      <div className="mx-auto mt-12 max-w-2xl">
        <Mdx source={entry.content} />
        <div className="mt-16 flex items-center justify-between border-t border-line pt-8 text-sm">
          <Link href={back.href} className="text-muted transition-colors hover:text-fg">
            ← All {back.label.toLowerCase()}
          </Link>
          <a href={`mailto:${site.email}`} className="text-muted transition-colors hover:text-fg">
            Discuss this by email →
          </a>
        </div>
      </div>
    </article>
  );
}
