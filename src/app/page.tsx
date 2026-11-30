import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  awsBadges,
  certifications,
  experience,
  newsletter,
  now,
  projects,
  securityProjects,
  site,
  socials,
} from "@/content/site";
import { getEditions } from "@/lib/newsletter";
import { resumeHref } from "@/lib/resume";
import { ProjectCard } from "@/components/project-card";
import { SecurityCard } from "@/components/security-card";
import { EditionGrid, SubscribeButton } from "@/components/newsletter";
import { TerminalCard } from "@/components/terminal-card";
import { Pipeline } from "@/components/pipeline";
import { ButtonLink, Section } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { SwipeRow } from "@/components/swipe-row";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 6);
  const featuredSecurity = securityProjects.filter((p) => p.featured);
  const editions = getEditions().slice(0, 3);
  const headlineCerts = certifications.filter((c) => c.headline);
  const resume = resumeHref();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-28 px-4 sm:gap-36 sm:px-6">
      {/* ── Hero ── */}
      <section className="relative grid items-center gap-12 pt-16 sm:pt-24 lg:grid-cols-[1.35fr_1fr] lg:gap-14 [&>*]:min-w-0">
        <div className="hero-glow" aria-hidden />
        <div>
          <div className="animate-in flex items-center gap-3">
            <Image
              src={site.avatar}
              alt={site.name}
              width={44}
              height={44}
              priority
              className="size-11 rounded-full border border-line-strong object-cover object-top"
            />
            <div className="flex flex-col text-sm leading-tight">
              <span className="font-medium">{site.name}</span>
              <span className="text-muted">{site.location}</span>
            </div>
          </div>

          <h1
            className="animate-in mt-10 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            <span className="sr-only">{site.name}, </span>
            {site.title}. <span className="text-muted">{site.tagline}</span>
          </h1>

          <p
            className="animate-in mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty"
            style={{ animationDelay: "160ms" }}
          >
            Co-Founder &amp; CTO at <span className="text-fg">YARE</span> and DevSecOps Engineer at{" "}
            <span className="text-fg">Techsion</span>. I design backend systems, cloud infrastructure and AI-powered
            products, with security built in from the first commit.
          </p>

          <div className="animate-in mt-6 flex flex-wrap gap-2" style={{ animationDelay: "220ms" }}>
            {site.focus.map((f) => (
              <span
                key={f}
                className="rounded-full border border-line bg-accent-soft px-3 py-1 font-mono text-xs text-accent"
              >
                {f}
              </span>
            ))}
          </div>

          <div className="animate-in mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "280ms" }}>
            <ButtonLink href="/work">View my work</ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Get in touch
            </ButtonLink>
            {resume && (
              <ButtonLink href={resume} variant="secondary" external>
                Download résumé
              </ButtonLink>
            )}
          </div>

          {site.availability.available && (
            <p
              className="animate-in mt-6 flex items-center gap-2 text-sm text-muted"
              style={{ animationDelay: "320ms" }}
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {site.availability.label}
            </p>
          )}
        </div>

        <div className="animate-in" style={{ animationDelay: "240ms" }}>
          <TerminalCard />
        </div>
      </section>

      {/* ── Credentials strip ── */}
      <Link
        href="/about#credentials"
        className="group -mt-16 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-line px-5 py-4 text-sm transition-colors hover:border-line-strong sm:-mt-24"
      >
        <span className="font-mono text-xs tracking-wider text-accent uppercase">Certified</span>
        {headlineCerts.map((c) => (
          <span key={c.name} className="text-muted">
            {c.name.replace(/:20\d\d/, "").replace("Certified Cloud Security Engineer (CCSE)", "CCSE")}
          </span>
        ))}
        <span className="text-muted">{awsBadges.length} AWS Academy badges</span>
        <span className="ml-auto text-subtle transition-transform group-hover:translate-x-0.5">→</span>
      </Link>

      {/* ── Now ── */}
      <Section eyebrow="Now" title="What I'm working on">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {now.map((item) => (
            <div key={item.title} className="flex flex-col gap-3 bg-bg p-6">
              <span className="font-mono text-xs text-subtle uppercase">{item.label}</span>
              <h3 className="font-medium tracking-tight">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Selected work ── */}
      <Section eyebrow="Selected work" title="Products I've built and shipped" action={{ href: "/work", label: "All work" }}>
        <SwipeRow label="Selected work">
          {featured.map((p, i) => (
            <ProjectCard key={p.url} project={p} priority={i < 2} />
          ))}
        </SwipeRow>
      </Section>

      {/* ── Security engineering ── */}
      <Section
        eyebrow="Security engineering"
        title="Cloud security, DevSecOps & AI security"
        action={{ href: "/work#security", label: "All security work" }}
      >
        <div className="grid gap-6 md:grid-cols-2">
          {featuredSecurity.map((p, i) => (
            <SecurityCard key={p.repo} project={p} wide={i === 0} />
          ))}
        </div>
      </Section>

      {/* ── DevSecOps approach ── */}
      <Section eyebrow="How I work" title="Engineering with security built in">
        <p className="-mt-4 mb-8 max-w-2xl text-muted">
          Security is a core engineering concern, not an afterthought. It's designed into every stage from commit to
          production, and kept observable once it&apos;s running.
        </p>
        <Pipeline />
      </Section>

      {/* ── Experience ── */}
      <Section eyebrow="Experience" title="Where I've worked" action={{ href: "/about#experience", label: "Full history" }}>
        <ul className="divide-y divide-line border-y border-line">
          {experience.map((job) => (
            <li key={job.company} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="w-40 shrink-0 font-mono text-xs text-subtle">{job.period}</span>
              <span className="flex-1 font-medium tracking-tight">{job.company}</span>
              <span className="text-sm text-muted">{job.role}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Writing ── */}
      {editions.length > 0 && (
        <Section eyebrow="Newsletter" title={newsletter.name} action={{ href: "/blog", label: "All writing" }}>
          <div className="-mt-4 mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-muted">
              {newsletter.description} <span className="text-subtle">{newsletter.cadence}.</span>
            </p>
            <SubscribeButton variant="secondary" />
          </div>
          <EditionGrid editions={editions} />
        </Section>
      )}

      {/* ── Contact ── */}
      <section
        id="contact"
        className="grid scroll-mt-20 gap-10 rounded-3xl border border-line bg-elevated px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-[1fr_1.15fr] lg:gap-14"
      >
        <div className="flex flex-col">
          <p className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">Contact</p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Let&apos;s build something secure &amp; scalable.
          </h2>
          <p className="mt-4 text-muted">
            Open to opportunities in DevSecOps, cloud security, platform and software engineering, and happy to talk
            engineering leadership or AI security. Send a message and it comes straight to my WhatsApp.
          </p>
          <ul className="mt-8 flex flex-col gap-3 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="inline-block py-1.5 text-muted transition-colors hover:text-fg">
                <span className="mr-3 font-mono text-xs text-subtle">Email</span>
                {site.email}
              </a>
            </li>
            {socials.slice(0, 2).map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-muted transition-colors hover:text-fg">
                  <span className="mr-3 font-mono text-xs text-subtle">{s.name}</span>
                  {s.href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-8 text-sm text-subtle">
            Or read more <Link href="/about" className="-my-1 inline-block py-1 underline underline-offset-4 hover:text-fg">about me</Link>.
          </p>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
