import type { AppLink } from "@/content/site";

function AppleIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.77-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.27-1.6 2.78-.41 6.9 1.15 9.15.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66M14.1 5.85c.63-.77 1.06-1.83.94-2.9-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.27" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="11" height="12" viewBox="0 0 22 24" fill="currentColor" aria-hidden>
      <path d="M1.2.4C.9.7.7 1.2.7 1.8v20.4c0 .6.2 1.1.5 1.4l.1.1L12.7 12.3v-.3L1.3.3l-.1.1Zm15.3 15.7-3.8-3.8v-.3l3.8-3.8.1.1 4.5 2.6c1.3.7 1.3 1.9 0 2.6l-4.5 2.6h-.1Zm-.1.1L12.7 12.4 1.2 23.8c.4.5 1.1.5 1.9.1l13.3-7.7M16.4 7.8 3.1.1C2.3-.3 1.6-.3 1.2.2l11.5 11.5 3.7-3.9Z" />
    </svg>
  );
}

/** App Store / Google Play buttons. Sits above the card's full-cover link. */
export function StoreLinks({ apps, title }: { apps: AppLink[]; title: string }) {
  return (
    <ul className="relative z-10 flex flex-wrap gap-2">
      {apps.map((app) => (
        <li key={app.href}>
          <a
            href={app.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}${app.label ? ` ${app.label}` : ""} on ${app.store}`}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line-strong bg-bg px-2.5 text-xs text-fg transition-colors hover:border-accent hover:text-accent"
          >
            {app.store === "App Store" ? <AppleIcon /> : <PlayIcon />}
            {app.store}
            {app.label && <span className="text-subtle">· {app.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
