import { devsecops } from "@/content/site";

export function Pipeline() {
  return (
    <div className="flex flex-col gap-8">
      {/* Stage strip */}
      <div className="rounded-2xl border border-line bg-elevated p-4 sm:p-6">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-3 font-mono text-xs sm:text-[13px]">
          {devsecops.stages.map((stage, i) => {
            const hot = stage === devsecops.highlight;
            return (
              <li key={stage} className="flex items-center gap-1.5">
                <span
                  className={`rounded-md border px-2.5 py-1.5 ${
                    hot ? "border-fg bg-fg text-bg" : "border-line-strong text-fg"
                  }`}
                >
                  {stage}
                </span>
                {i < devsecops.stages.length - 1 && (
                  <span className="text-subtle" aria-hidden>
                    →
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-subtle">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
          security at every stage, not just the scan
        </p>
      </div>

      {/* Practices */}
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {devsecops.practices.map((p) => (
          <li key={p.title} className="flex flex-col gap-1.5 bg-bg p-5">
            <h3 className="text-sm font-medium tracking-tight">{p.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
