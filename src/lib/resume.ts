import fs from "node:fs";
import path from "node:path";
import { site } from "@/content/site";

/** The résumé URL if public/resume.pdf (or site.resume) exists at build time, otherwise null. */
export function resumeHref(): string | null {
  if (!site.resume) return null;
  return fs.existsSync(path.join(process.cwd(), "public", site.resume)) ? site.resume : null;
}
