import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "About Muhammad Sani Ibrahim";

export default function Image() {
  return ogImage({ title: "About Muhammad Sani Ibrahim", eyebrow: "CTO · DevSecOps · Founder" });
}
