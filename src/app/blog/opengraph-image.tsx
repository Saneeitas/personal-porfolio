import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Code Currents: software, cloud, security & AI";

export default function Image() {
  return ogImage({ title: "Code Currents: software, cloud, security & AI", eyebrow: "Writing" });
}
