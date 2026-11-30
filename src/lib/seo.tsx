import type { Metadata } from "next";
import { certifications, education, site, socials } from "@/content/site";

/** Stable @id values so every JSON-LD block on the site points at the same entities. */
export const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
};

/** Trim to Google's ~155-character snippet at a word boundary. */
export function clampDescription(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

export const absolute = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);

/**
 * Complete metadata for one page. Next.js replaces (does not merge) a page's
 * openGraph/twitter objects with the layout's, so every page sets all of them here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: {
  /** Page title. Omit on the home page to use the full default title. */
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
}): Metadata {
  // Google shows ~60 characters. Long titles (articles) drop the name suffix so the
  // part people actually search for isn't cut off.
  const suffixed = title ? `${title} | ${site.name}` : `${site.name} | ${site.title}`;
  const fullTitle = title && suffixed.length > 65 ? title : suffixed;
  description = clampDescription(description);
  return {
    title: title && fullTitle === suffixed ? title : { absolute: fullTitle },
    description,
    alternates: { canonical: path, types: { "application/rss+xml": `${site.url}/rss.xml` } },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "en_US",
      title: fullTitle,
      description,
      ...(type === "article" && publishedTime ? { publishedTime, authors: [site.url] } : {}),
      ...(type === "profile" ? { firstName: "Muhammad", lastName: "Sani Ibrahim", username: site.handle } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

/** Person + WebSite graph, rendered once in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.name,
        alternateName: ["Saneeitas", "Sanee Itas"],
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": ids.person },
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.name,
        alternateName: ["Sanee Itas", "Saneeitas", "Muhammad Sani"],
        url: site.url,
        image: absolute(site.avatar),
        jobTitle: site.title,
        description: site.description,
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Kano", addressCountry: "NG" },
        nationality: { "@type": "Country", name: "Nigeria" },
        worksFor: [
          { "@type": "Organization", name: "YARE", url: "https://yare.northino.com/" },
          { "@type": "Organization", name: "Techsion" },
        ],
        alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
        knowsAbout: [
          "Software Engineering",
          "System Architecture",
          "Cloud Security",
          "DevSecOps",
          "AI Security",
          "AWS",
          "Azure",
          "Terraform",
          "ISO/IEC 27001",
          "ISO/IEC 42001",
        ],
        hasCredential: certifications
          .filter((c) => c.headline)
          .map((c) => ({
            "@type": "EducationalOccupationalCredential",
            name: c.name,
            credentialCategory: "certification",
            recognizedBy: { "@type": "Organization", name: c.issuer },
          })),
        sameAs: socials.filter((s) => s.name !== "Newsletter").map((s) => s.href),
      },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
