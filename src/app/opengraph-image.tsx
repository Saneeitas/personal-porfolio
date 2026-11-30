import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${site.name} | ${site.title}`;

export default function Image() {
  return ogImage({ title: `${site.title}. ${site.tagline}` });
}
