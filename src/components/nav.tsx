"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Close the mobile menu on navigation, Escape, or a tap outside it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6" aria-label="Main">
        <Link href="/" className="-my-2 flex shrink-0 items-center py-3 text-fg transition-opacity hover:opacity-70">
          <span className="wordmark h-4 sm:h-[18px]" aria-hidden />
          <span className="sr-only">{site.name}, home</span>
        </Link>

        {/* Tablet and desktop */}
        <div className="hidden items-center gap-1 text-sm sm:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`rounded-md px-3 py-2 transition-colors ${isActive(href) ? "text-fg" : "text-muted hover:text-fg"}`}
            >
              {label}
            </Link>
          ))}
          <ThemeToggle />
          <Link
            href="/#contact"
            className="ml-1 rounded-full bg-fg px-3.5 py-1.5 text-bg transition-opacity hover:opacity-85"
          >
            Contact
          </Link>
        </div>

        {/* Phones */}
        <div className="flex items-center gap-1 sm:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-md text-fg transition-colors hover:bg-accent-soft"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-bg sm:hidden">
          <ul className="mx-auto flex max-w-5xl flex-col px-4 py-3">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-base transition-colors hover:bg-accent-soft ${
                    isActive(href) ? "text-fg" : "text-muted"
                  }`}
                >
                  {label}
                  {isActive(href) && <span className="size-1.5 rounded-full bg-fg" aria-hidden />}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center rounded-full bg-fg text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
