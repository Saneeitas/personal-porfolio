import Link from "next/link";
import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  action,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  action?: { href: string; label: string };
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 ${className}`}>
      {(eyebrow || title) && (
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            {eyebrow && <p className="mb-2 font-mono text-xs tracking-wider text-accent uppercase">{eyebrow}</p>}
            {title && <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h2>}
          </div>
          {action && (
            <Link href={action.href} className="-my-2 shrink-0 py-2 text-sm text-muted transition-colors hover:text-fg">
              {action.label} →
            </Link>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">{children}</span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
}) {
  const cls =
    variant === "primary"
      ? "bg-fg text-bg hover:opacity-85"
      : "border border-line-strong text-fg hover:border-fg/40 hover:bg-accent-soft";
  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const isRoute = href.startsWith("/");
  const className = `inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-all ${cls}`;
  return isRoute ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  );
}
