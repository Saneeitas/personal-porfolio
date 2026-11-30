import { terminal } from "@/content/site";

/** Hero terminal: lines appear one after another (CSS only, respects reduced motion). */
export function TerminalCard() {
  let step = 0;
  const delay = () => ({ animationDelay: `${400 + step++ * 180}ms` });

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-elevated font-mono text-[12px] shadow-[0_20px_50px_-30px_var(--shadow)] sm:text-[13px]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <span className="text-[11px] text-subtle">sanee@cloud ~ zsh</span>
      </div>
      <div className="flex flex-col gap-1 overflow-x-auto p-4 leading-relaxed sm:p-5">
        {terminal.map((block) => (
          <div key={block.cmd} className="flex flex-col">
            <p className="animate-in" style={delay()}>
              <span className="text-accent">$</span> <span className="text-fg">{block.cmd}</span>
            </p>
            {block.out.map((line) => (
              <p key={line} className="animate-in whitespace-pre text-muted" style={delay()}>
                {line}
              </p>
            ))}
          </div>
        ))}
        <p className="animate-in" style={delay()}>
          <span className="text-accent">$</span>{" "}
          <span className="inline-block h-[1.1em] w-2 translate-y-[3px] animate-pulse bg-accent motion-reduce:animate-none" aria-hidden />
        </p>
      </div>
    </div>
  );
}
