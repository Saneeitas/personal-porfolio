"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const GRID = {
  2: "md:grid-cols-2 md:gap-x-8 md:gap-y-14",
  3: "md:grid-cols-2 lg:grid-cols-3 md:gap-x-6 md:gap-y-10",
} as const;

/**
 * Horizontal, snap-scrolling row on phones and small tablets; a normal
 * grid from `md` up (2 columns, or 3 from `lg` with cols={3}). Dots show (and set) the current item.
 */
export function SwipeRow({ children, label, cols = 2 }: { children: ReactNode; label: string; cols?: 2 | 3 }) {
  const items = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Track which card is most visible.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = [...track.children] as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.6) setActive(cards.indexOf(e.target as HTMLElement));
        }
      },
      { root: track, threshold: [0.6] },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [items.length]);

  function go(i: number) {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft - 16, behavior: "smooth" });
  }

  return (
    <div>
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        className={`-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:snap-none md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden ${GRID[cols]}`}
      >
        {items.map((child, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            className="w-[85%] max-w-[420px] shrink-0 snap-start sm:w-[60%] md:w-auto md:max-w-none"
          >
            {child}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-6 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-1" role="tablist" aria-label={`${label} navigation`}>
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show item ${i + 1}`}
                onClick={() => go(i)}
                className="grid h-8 w-6 place-items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === active ? "w-5 bg-fg" : "w-1.5 bg-line-strong"
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="font-mono text-xs text-subtle" aria-live="polite">
            {active + 1} / {items.length}
          </span>
        </div>
      )}
    </div>
  );
}
