"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  url: string;
  title: string;
  /** Screenshot shown until the iframe loads, and permanently if embedding is off. */
  image?: string;
  embeddable?: boolean;
  /** Interactive previews can be scrolled/clicked; card previews are static thumbnails. */
  interactive?: boolean;
  /** Width the site is rendered at before being scaled down to fit. */
  viewport?: number;
  aspect?: string;
  priority?: boolean;
};

export function SitePreview({
  url,
  title,
  image,
  embeddable = true,
  interactive = false,
  viewport = 1440,
  aspect = "16 / 10",
  priority = false,
}: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [inView, setInView] = useState(priority);
  const host = new URL(url).host.replace(/^www\./, "");

  // Scale the full-size iframe down to the container width.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / viewport));
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewport]);

  // Mount the iframe only near the viewport. Card previews also unmount once they
  // are far off-screen, so a page of many live sites stays light; the screenshot
  // underneath covers the gap. Interactive previews stay mounted once loaded.
  useEffect(() => {
    if (!embeddable) return;
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
        else if (!interactive) setInView(false);
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [embeddable, interactive]);

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-elevated shadow-[0_1px_0_0_var(--border),0_20px_40px_-24px_rgba(0,0,0,0.35)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-bg px-2 py-0.5 font-mono text-[11px] text-subtle">
          <LockIcon />
          <span className="truncate">{host}</span>
        </div>
        {interactive ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-muted transition-colors hover:text-accent"
          >
            Open ↗
          </a>
        ) : (
          <span className="w-10" aria-hidden />
        )}
      </div>

      {/* Viewport */}
      <div ref={frameRef} className="relative w-full overflow-hidden bg-bg" style={{ aspectRatio: aspect }}>
        {/* The screenshot sits underneath the iframe permanently. An iframe is
            transparent until its page paints, so slow sites show the screenshot
            and fast sites cover it. No blank frames, no timers. */}
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={`${title} screenshot`}
            loading={priority ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 animate-pulse bg-accent-soft" />
        )}

        {embeddable && inView && scale > 0 && (
          <iframe
            src={url}
            title={`Live preview of ${title}`}
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            tabIndex={interactive ? 0 : -1}
            aria-hidden={interactive ? undefined : true}
            className={`absolute top-0 left-0 origin-top-left border-0 bg-transparent ${
              interactive ? "" : "pointer-events-none"
            }`}
            style={{
              width: viewport,
              height: `${100 / scale}%`,
              transform: `scale(${scale})`,
            }}
          />
        )}
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden className="shrink-0">
      <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
