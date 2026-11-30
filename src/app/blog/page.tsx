import type { Metadata } from "next";
import { newsletter, site } from "@/content/site";
import { getPosts } from "@/lib/content";
import { getEditions } from "@/lib/newsletter";
import { PostList } from "@/components/post-list";
import { EditionGrid, SubscribeButton } from "@/components/newsletter";
import { ButtonLink, Section } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Writing",
  description:
    "Code Currents, a weekly newsletter on software, cloud, security and AI by Muhammad Sani Ibrahim, plus essays on engineering and leadership.",
  path: "/blog",
});

export default function Blog() {
  const posts = getPosts();
  const editions = getEditions();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-24 px-4 pt-16 sm:px-6 sm:pt-24">
      <header className="animate-in max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">Writing</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{newsletter.name}</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">{newsletter.description}</p>
        <p className="mt-2 font-mono text-xs text-subtle">{newsletter.cadence}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SubscribeButton />
          <ButtonLink href={newsletter.href} variant="secondary" external>
            All editions on LinkedIn ↗
          </ButtonLink>
        </div>
      </header>

      {editions.length > 0 && (
        <Section
          id="newsletter"
          eyebrow="Newsletter"
          title="Latest editions"
          action={{ href: newsletter.href, label: "More on LinkedIn" }}
        >
          <EditionGrid editions={editions} priority={3} />
        </Section>
      )}

      {posts.length > 0 && (
        <Section id="essays" eyebrow="Essays" title="Longer pieces on engineering & leadership">
          <PostList posts={posts} />
          <div className="mt-8">
            <ButtonLink href="/rss.xml" variant="secondary" external>
              RSS feed
            </ButtonLink>
          </div>
        </Section>
      )}
    </div>
  );
}
