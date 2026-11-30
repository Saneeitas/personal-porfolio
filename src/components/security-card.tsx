import type { SecurityProject } from "@/content/site";
import { Tag } from "./ui";

export function SecurityCard({ project, wide = false }: { project: SecurityProject; wide?: boolean }) {
  const repoName = project.repo.replace("https://github.com/", "");

  return (
    <article
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-elevated transition-colors hover:border-line-strong ${
        wide ? "md:col-span-2 md:grid md:grid-cols-[1.1fr_1fr]" : ""
      }`}
    >
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-wider text-accent uppercase">{project.category}</span>
          <GitHubIcon />
        </div>
        <h3 className="text-lg font-medium tracking-tight">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
            <span className="ml-1 inline-block text-subtle transition-all group-hover:translate-x-0.5 group-hover:text-accent">
              ↗
            </span>
          </a>
        </h3>
        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="flex flex-col gap-1.5 text-sm text-muted">
          {project.highlights.slice(0, wide ? 4 : 3).map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </div>

      {project.snippet && (
        <div
          className={`border-line bg-bg ${wide ? "border-t md:border-t-0 md:border-l" : "border-t"} flex flex-col`}
          aria-label={`${project.title} example output`}
        >
          <div className="flex items-center gap-2 border-b border-line px-4 py-2 font-mono text-[11px] text-subtle">
            <span className="size-2 rounded-full bg-line-strong" aria-hidden />
            ~/{repoName.split("/")[1]}
          </div>
          <pre className="flex-1 overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed text-muted sm:p-5">
            {project.snippet}
          </pre>
        </div>
      )}
    </article>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden className="text-subtle">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
