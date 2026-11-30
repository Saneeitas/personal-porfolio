import data from "@/content/newsletter.json";

/** One Code Currents edition. Kept in src/content/newsletter.json (run `npm run sync:newsletter`). */
export type Edition = {
  edition?: number;
  title: string;
  publishedAt?: string;
  url: string;
  cover?: string;
};

export type EditionView = Edition & {
  /** Series name pulled from the title, e.g. "Cloud Security Journey". */
  series?: string;
  /** Title without the "Series #N:" prefix. */
  headline: string;
};

const PREFIX = /^(.*?)\s*#\d+\s*:\s*/;

export function getEditions(): EditionView[] {
  return (data as Edition[])
    .map((e) => {
      const m = e.title.match(PREFIX);
      return { ...e, series: m?.[1] || undefined, headline: m ? e.title.slice(m[0].length) : e.title };
    })
    .sort((a, b) => (b.edition ?? 0) - (a.edition ?? 0) || String(b.publishedAt ?? "").localeCompare(String(a.publishedAt ?? "")));
}
