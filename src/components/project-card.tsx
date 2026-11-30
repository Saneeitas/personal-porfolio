import Link from "next/link";
import type { Project } from "@/content/site";
import { SitePreview } from "./site-preview";
import { StoreLinks } from "./store-links";
import { Tag } from "./ui";

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const href = project.caseStudy ? `/work/${project.caseStudy}` : project.url;
  const external = !project.caseStudy;

  return (
    <article className="group relative flex min-w-0 flex-col gap-4">
      <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <SitePreview
          url={project.url}
          title={project.title}
          image={project.image}
          embeddable={project.embeddable}
          priority={priority}
        />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <h3 className="font-medium tracking-tight">
            <Link
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {project.title}
              <span className="ml-1 inline-block text-subtle transition-all group-hover:translate-x-0.5 group-hover:text-accent">
                {external ? "↗" : "→"}
              </span>
            </Link>
          </h3>
          {(project.role || project.year) && (
            <span className="font-mono text-xs text-subtle">
              {[project.role, project.year].filter(Boolean).join(" · ")}
            </span>
          )}
        </div>
        <p className="text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        {project.apps && project.apps.length > 0 && (
          <div className="pt-2">
            <StoreLinks apps={project.apps} title={project.title} />
          </div>
        )}
      </div>
    </article>
  );
}
