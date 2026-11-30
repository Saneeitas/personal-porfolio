# saneeitas.com

Personal portfolio of Muhammad Sani Ibrahim, CTO & Software Engineer.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and MDX.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Editing content

| What | Where |
| --- | --- |
| Name, headline, bio, experience, skills, certifications | `src/content/site.ts` |
| Projects (live iframe previews) | `projects` array in `src/content/site.ts` |
| Case studies | `src/content/projects/*.mdx` |
| Blog posts | `src/content/posts/*.mdx` |
| Colours & typography | `src/app/globals.css` |

### Adding a project

Add an entry to `projects` in `src/content/site.ts`:

```ts
{
  title: "My Project",
  url: "https://example.com/",          // shown live in an iframe
  description: "One sentence on what it is.",
  role: "Lead Engineer",
  year: "2026",
  tags: ["Cloud", "Security"],
  image: "/images/previews/my-project.jpg", // 1440×900 screenshot, shown under the iframe
  caseStudy: "my-project",              // optional: links to src/content/projects/my-project.mdx
  featured: true,                       // optional: show on the home page
}
```

If a site refuses to be embedded (it sends `X-Frame-Options` or a CSP `frame-ancestors` header), set `embeddable: false` and only the screenshot is shown. Check with:

```bash
curl -sIL https://example.com | grep -iE 'x-frame-options|frame-ancestors'
```

### Writing a post

Create `src/content/posts/my-post.mdx`:

```mdx
---
title: "Post title"
publishedAt: "2026-01-31"
summary: "One or two sentences."
tag: "Security"
---

Content in Markdown…
```

Posts appear automatically on `/blog`, the home page, the sitemap and the RSS feed (`/rss.xml`).

### Newsletter (Code Currents)

Editions shown on `/blog` and the home page live in `src/content/newsletter.json`. To pull new editions from the public LinkedIn newsletter page (and download their covers):

```bash
npm run sync:newsletter
npm run build
```

LinkedIn only shows the most recent editions publicly, so add older ones to `newsletter.json` by hand. Hand edits (a full title, a date) are never overwritten by the sync.
