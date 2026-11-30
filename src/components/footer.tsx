import Link from "next/link";
import { site, socials } from "@/content/site";
import { LocalTime } from "./local-time";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1">
          <span className="text-fg">{site.name}</span>
          <span className="font-mono text-xs text-subtle">
            {site.location} · <LocalTime timeZone={site.timezone} /> WAT
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
                {s.name}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-fg">
              Email
            </a>
          </li>
          <li>
            <Link href="/rss.xml" className="transition-colors hover:text-fg">
              RSS
            </Link>
          </li>
        </ul>
      </div>
      <div className="mx-auto max-w-5xl overflow-hidden px-4 sm:px-6" aria-hidden>
        <span className="wordmark -mb-[1.5%] block w-full text-fg opacity-[0.06]" />
      </div>
    </footer>
  );
}
