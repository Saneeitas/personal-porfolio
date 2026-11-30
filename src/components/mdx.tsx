import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { highlight } from "sugar-high";

function slugify(children: ReactNode) {
  return String(children)
    .toLowerCase()
    .trim()
    .replace(/&/g, "-and-")
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

function heading(level: 2 | 3 | 4) {
  const Tag = `h${level}` as const;
  function H({ children }: { children?: ReactNode }) {
    const id = slugify(children);
    return (
      <Tag id={id} className="group scroll-mt-20">
        <a href={`#${id}`} className="no-underline">
          {children}
          <span className="ml-2 text-subtle opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
            #
          </span>
        </a>
      </Tag>
    );
  }
  H.displayName = `H${level}`;
  return H;
}

function A({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  if (href.startsWith("#")) return <a href={href} {...props} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}

function Code({ children, className, ...props }: ComponentProps<"code">) {
  // Only highlight fenced code blocks (they carry a language-* class).
  if (!className || typeof children !== "string") return <code {...props}>{children}</code>;
  return <code className={className} dangerouslySetInnerHTML={{ __html: highlight(children) }} {...props} />;
}

const components = {
  h2: heading(2),
  h3: heading(3),
  h4: heading(4),
  a: A,
  code: Code,
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose max-w-none prose-neutral prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-2xl prose-h3:text-lg prose-img:rounded-xl">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
