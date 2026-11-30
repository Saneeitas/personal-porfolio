import Image from "next/image";
import { newsletter } from "@/content/site";
import { formatDate } from "@/lib/content";
import type { EditionView } from "@/lib/newsletter";
import { SwipeRow } from "./swipe-row";

/** Subscribe button, in brand monochrome (LinkedIn's blue would clash with the brand). */
export function SubscribeButton({ variant = "primary" }: { variant?: "primary" | "secondary" }) {
  const cls =
    variant === "primary"
      ? "bg-fg text-bg hover:opacity-85"
      : "border border-line-strong text-fg hover:border-fg/40 hover:bg-accent-soft";
  return (
    <a
      href={newsletter.subscribe}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-all ${cls}`}
    >
      <LinkedInIcon />
      Subscribe on LinkedIn
    </a>
  );
}

export function EditionCard({ e, priority }: { e: EditionView; priority?: boolean }) {
  return (
    <article className="group relative flex min-w-0 flex-col gap-4">
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-elevated">
        {e.cover ? (
          <Image
            src={e.cover}
            alt={`Cover image for ${e.headline.replace(/…$/, "")}`}
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            priority={priority}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center font-mono text-xs text-subtle">{newsletter.name}</div>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-subtle">
          {e.series && <span>{e.series}</span>}
          {e.edition && <span className="text-fg">#{e.edition}</span>}
          {e.publishedAt && (
            <>
              <span aria-hidden>·</span>
              <time dateTime={e.publishedAt}>{formatDate(e.publishedAt, "short")}</time>
            </>
          )}
        </div>
        <h3 className="leading-snug font-medium tracking-tight">
          <a href={e.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:content-['']">
            {e.headline}
            <span className="ml-1 inline-block text-subtle transition-all group-hover:translate-x-0.5 group-hover:text-fg">↗</span>
          </a>
        </h3>
      </div>
    </article>
  );
}

/** Swipeable row on phones, 2–3 column grid on larger screens. */
export function EditionGrid({ editions, priority = 0 }: { editions: EditionView[]; priority?: number }) {
  return (
    <SwipeRow label={`${newsletter.name} editions`} cols={3}>
      {editions.map((e, i) => (
        <EditionCard key={e.url} e={e} priority={i < priority} />
      ))}
    </SwipeRow>
  );
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
