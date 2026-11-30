import type { Metadata } from "next";
import Link from "next/link";
import { projects, securityProjects, site } from "@/content/site";
import { getCaseStudies, formatDate } from "@/lib/content";
import { ProjectCard } from "@/components/project-card";
import { SecurityCard } from "@/components/security-card";
import { StoreLinks } from "@/components/store-links";
import { Section } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Products, mobile apps and security engineering by Muhammad Sani Ibrahim: live previews of 20 platforms plus cloud security, DevSecOps and AI security projects.",
  path: "/work",
});

export default function Work() {
  const caseStudies = getCaseStudies();
  const withApps = projects.filter((p) => p.apps?.length);
  const jump = [
    { href: "#products", label: "Products & platforms", count: projects.length },
    { href: "#apps", label: "Mobile apps", count: withApps.reduce((n, p) => n + (p.apps?.length ?? 0), 0) },
    { href: "#security", label: "Security engineering", count: securityProjects.length },
    { href: "#case-studies", label: "Case studies", count: caseStudies.length },
  ];

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-24 px-4 pt-16 sm:px-6 sm:pt-24">
      <header className="animate-in max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">Work</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Products I&apos;ve built, and the security work behind them.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Product previews are the live sites, loaded in real time. Security projects are open source on GitHub.
        </p>
        <nav aria-label="Sections" className="mt-8 flex flex-wrap gap-2">
          {jump.map((j) => (
            <a
              key={j.href}
              href={j.href}
              className="rounded-full border border-line px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              {j.label} <span className="ml-1 font-mono text-xs text-subtle">{j.count}</span>
            </a>
          ))}
        </nav>
      </header>

      <Section id="products" eyebrow="Products & platforms" title="Shipped to real users">
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.url} project={p} priority={i < 2} />
          ))}
        </div>
      </Section>

      <Section id="apps" eyebrow="Mobile apps" title="On the App Store and Google Play">
        <ul className="divide-y divide-line border-y border-line">
          {withApps.map((p) => (
            <li key={p.url} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-medium tracking-tight">{p.title}</span>
                <span className="text-sm text-muted">{p.description}</span>
              </div>
              <div className="shrink-0">
                <StoreLinks apps={p.apps!} title={p.title} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="security" eyebrow="Security engineering" title="Cloud security, DevSecOps & AI security">
        <div className="grid gap-6 md:grid-cols-2">
          {securityProjects.map((p, i) => (
            <SecurityCard key={p.repo} project={p} wide={i === 0} />
          ))}
        </div>
      </Section>

      {caseStudies.length > 0 && (
        <Section id="case-studies" eyebrow="Case studies" title="The engineering behind the work">
          <ul className="divide-y divide-line border-y border-line">
            {caseStudies.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/work/${c.slug}`}
                  className="group -mx-3 flex flex-col gap-1 rounded-lg px-3 py-6 transition-colors hover:bg-accent-soft sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <time className="w-28 shrink-0 font-mono text-xs text-subtle">
                    {formatDate(c.metadata.publishedAt, "short")}
                  </time>
                  <div className="flex flex-1 flex-col gap-1">
                    <span className="font-medium tracking-tight transition-colors group-hover:text-accent">
                      {c.metadata.title}
                    </span>
                    <span className="text-sm text-muted">{c.metadata.summary}</span>
                  </div>
                  <span className="hidden text-subtle transition-transform group-hover:translate-x-1 sm:block">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}
