import type { Metadata } from "next";
import Image from "next/image";
import {
  awsBadges,
  bio,
  certifications,
  education,
  experience,
  focusAreas,
  site,
  skills,
  socials,
  timeline,
} from "@/content/site";
import { resumeHref } from "@/lib/resume";
import { JsonLd, breadcrumbs, ids, pageMetadata } from "@/lib/seo";
import { ButtonLink, Section, Tag } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Muhammad Sani Ibrahim, CTO and DevSecOps engineer from Kano, Nigeria: experience, CCSE and ISO/IEC 27001 & 42001 certifications, and skills.",
  path: "/about",
  type: "profile",
});

export default function About() {
  const resume = resumeHref();
  const headlineCerts = certifications.filter((c) => c.headline);
  const otherCerts = certifications.filter((c) => !c.headline);
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-24 px-4 pt-16 sm:px-6 sm:pt-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${site.url}/about`,
          name: `About ${site.name}`,
          mainEntity: { "@id": ids.person },
        }}
      />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      {/* ── Intro ── */}
      <section className="grid gap-12 md:grid-cols-[1fr_280px] md:gap-16">
        <div className="animate-in">
          <p className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">About</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Engineer, founder, and student of security.
          </h1>
          <div className="mt-8 flex flex-col gap-5 text-lg leading-relaxed text-muted text-pretty">
            {bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink>
            {resume && (
              <ButtonLink href={resume} variant="secondary" external>
                Download résumé
              </ButtonLink>
            )}
            {socials.slice(0, 2).map((s) => (
              <ButtonLink key={s.name} href={s.href} variant="secondary" external>
                {s.name}
              </ButtonLink>
            ))}
          </div>
        </div>
        <div className="animate-in order-first md:order-none" style={{ animationDelay: "120ms" }}>
          <div className="overflow-hidden rounded-2xl border border-line md:sticky md:top-24">
            <Image
              src={site.avatar}
              alt={`Portrait of ${site.name}`}
              width={560}
              height={520}
              priority
              className="aspect-[4/5] w-full max-w-xs object-cover object-top md:max-w-none"
            />
          </div>
        </div>
      </section>

      {/* ── Career at a glance ── */}
      <Section eyebrow="Timeline" title="Career at a glance">
        <ol className="relative grid gap-6 sm:grid-cols-4 lg:grid-cols-8 lg:gap-3">
          <span className="absolute top-[5px] right-0 left-0 hidden h-px bg-line-strong lg:block" aria-hidden />
          {timeline.map((t, i) => (
            <li key={t.title} className="relative flex gap-4 lg:flex-col lg:gap-3">
              <span
                className={`relative mt-1 size-[11px] shrink-0 rounded-full border-2 lg:mt-0 ${
                  i === timeline.length - 1 || t.year === timeline[timeline.length - 1].year
                    ? "border-accent bg-accent"
                    : "border-line-strong bg-bg"
                }`}
                aria-hidden
              />
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-accent">{t.year}</span>
                <span className="text-sm leading-snug text-muted">{t.title}</span>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── Experience ── */}
      <Section id="experience" eyebrow="Experience" title="Where I've worked">
        <ol className="flex flex-col">
          {experience.map((job) => (
            <li key={job.company} className="grid gap-2 border-t border-line py-8 sm:grid-cols-[160px_1fr] sm:gap-8">
              <span className="font-mono text-xs text-subtle sm:pt-1">{job.period}</span>
              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="font-medium tracking-tight">
                    {job.role} ·{" "}
                    {job.url ? (
                      <a href={job.url} target="_blank" rel="noopener noreferrer" className="-my-1 inline-block py-1 hover:text-accent">
                        {job.company} ↗
                      </a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <p className="mt-1 text-muted">{job.summary}</p>
                </div>
                <ul className="flex flex-col gap-1.5 text-sm text-muted">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-subtle" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── Focus ── */}
      <Section eyebrow="Focus" title="Where I spend my time">
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {focusAreas.map((area, i) => (
            <li key={area.title} className="flex gap-4">
              <span className="pt-0.5 font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-medium tracking-tight">{area.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{area.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── Skills ── */}
      <Section eyebrow="Toolbox" title="Skills & technologies">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="flex flex-col gap-4 bg-bg p-6">
              <h3 className="font-medium tracking-tight">{s.group}</h3>
              <div className="flex flex-wrap gap-1.5">
                {s.items.map((i) => (
                  <Tag key={i}>{i}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Education ── */}
      <Section eyebrow="Education" title="Study">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {education.map((e) => (
            <li key={e.school} className="flex flex-col gap-1 bg-bg p-6">
              <span className="font-mono text-xs text-subtle">{e.period}</span>
              <span className="font-medium tracking-tight">{e.degree}</span>
              <span className="text-sm text-muted">{e.school}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Credentials ── */}
      <Section id="credentials" eyebrow="Credentials" title="Certifications & badges">
        <div className="flex flex-col gap-12">
          <ul className="grid gap-4 md:grid-cols-3">
            {headlineCerts.map((c) => (
              <li key={c.name} className="flex flex-col gap-3 rounded-2xl border border-line bg-elevated p-6">
                <span className="font-mono text-xs text-accent">{c.date}</span>
                <div className="flex flex-col gap-1">
                  <span className="font-medium tracking-tight">{c.name}</span>
                  {c.detail && <span className="text-sm text-muted">{c.detail}</span>}
                </div>
                <span className="mt-auto text-xs text-muted">{c.issuer}</span>
                {c.credentialId && (
                  <span className="font-mono text-[11px] break-all text-subtle">ID {c.credentialId}</span>
                )}
              </li>
            ))}
          </ul>

          <ul className="flex flex-col divide-y divide-line border-y border-line">
            {otherCerts.map((c) => (
              <li key={c.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium tracking-tight">{c.name}</span>
                  <span className="text-xs text-muted">
                    {c.issuer}
                    {c.credentialId && <span className="font-mono text-subtle"> · ID {c.credentialId}</span>}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-xs text-subtle">{c.date}</span>
              </li>
            ))}
          </ul>

          <div>
            <h3 className="mb-4 font-medium tracking-tight">
              AWS Academy Graduate <span className="font-mono text-xs text-subtle">· {awsBadges.length} training badges</span>
            </h3>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {awsBadges.map((b) => (
                <li key={b.name} className="flex flex-col gap-1.5 bg-bg p-5">
                  <span className="font-mono text-[11px] text-subtle">{b.date}</span>
                  <span className="text-sm font-medium tracking-tight">{b.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

    </div>
  );
}
