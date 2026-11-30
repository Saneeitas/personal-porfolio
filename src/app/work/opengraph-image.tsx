import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Products, apps & security engineering";

export default function Image() {
  return ogImage({ title: "Products, apps & security engineering", eyebrow: "Work" });
}
