import Link from "next/link";
import { formatDate, type Entry } from "@/lib/content";

export function PostList({ posts }: { posts: Entry[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="group -mx-3 flex flex-col gap-1 rounded-lg px-3 py-5 transition-colors hover:bg-accent-soft sm:flex-row sm:items-baseline sm:gap-6"
          >
            <time className="w-28 shrink-0 font-mono text-xs text-subtle" dateTime={post.metadata.publishedAt}>
              {formatDate(post.metadata.publishedAt, "short")}
            </time>
            <div className="flex flex-1 flex-col gap-1">
              <span className="font-medium tracking-tight transition-colors group-hover:text-accent">
                {post.metadata.title}
              </span>
              <span className="line-clamp-2 text-sm text-muted">{post.metadata.summary}</span>
            </div>
            <span className="hidden shrink-0 font-mono text-xs text-subtle sm:block">{post.readingTime} min</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
