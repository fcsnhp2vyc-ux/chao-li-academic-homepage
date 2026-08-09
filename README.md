# Chao Li Academic Homepage

V0.1 – Academic Homepage MVP

A content-driven academic website for Chao Li / 李超. The site is responsive, accessible, SEO-ready, and structured so that routine updates happen in `data/` rather than in page components.

## Pages

- Home
- About
- Research
- Publications
- Projects
- Resources
- CV
- Contact

## Local development

Requirements: Node.js 22.13 or newer and pnpm 11.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

Create a production build with:

```bash
pnpm build
```

Run the build and HTML checks with:

```bash
pnpm test
```

## Content architecture

All maintainable academic content lives in `data/`:

| File | Purpose |
| --- | --- |
| `data/profile.ts` | Name, position, affiliation, biography, links, CV, photo, and site metadata |
| `data/education.ts` | Education timeline |
| `data/research.ts` | Research themes, questions, methods, figures, and related publications |
| `data/publications.ts` | Selected and complete publication records |
| `data/projects.ts` | Project cards, methods, outputs, images, and publication relations |
| `data/resources.ts` | Future code, models, protocols, and datasets |
| `data/cv.ts` | Research experience, awards, skills, and service |
| `data/content-needs.ts` | Checklist of missing real-world materials |
| `data/types.ts` | Shared TypeScript content models |

The `en`-first structure and centralized navigation are ready for a future Chinese content layer without changing the page layout.

## Update personal profile

Edit `data/profile.ts`.

1. Replace every bracketed placeholder.
2. Add real Google Scholar, ORCID, GitHub, and email values.
3. Add `public/images/profile.jpg`.
4. Set `profile.profilePhoto.available` to `true`.

The site only creates external links when a value is a valid public URL, so placeholder links are not broken or accidentally published as fake destinations.

## Add a publication

Add a new object to the `publications` array in `data/publications.ts`. Use a stable, unique `id`.

```ts
{
  id: "li-2026-example",
  title: "Publication title",
  authors: ["Co-author", "Chao Li", "Co-author"],
  year: 2026,
  journal: "Journal name",
  volume: "12",
  issue: "3",
  pages: "100–115",
  doi: "10.xxxx/example",
  url: "https://...",
  pdf: "https://...",
  code: "https://...",
  data: "https://...",
  bibtex: "https://...",
  firstAuthor: false,
  correspondingAuthor: true,
  keywords: ["evacuation", "guidance"],
  topics: ["Dynamic Guidance"],
  status: "Published",
  selected: true,
}
```

Enter `Chao Li` as a separate author item so the interface can highlight the name automatically. Set `selected: true` to include the paper on the home page and in Selected Publications.

## Add a project

Add a new object to `data/projects.ts`. Include its time, role, description, methods, outputs, related publication IDs, and image paths. Set `selected: true` to show it on the home page.

Relationships use stable publication IDs from `data/publications.ts`; no page component needs editing.

## Replace the CV

1. Add the PDF at `public/cv/Chao_Li_CV.pdf`.
2. In `data/profile.ts`, set `profile.cv.available` to `true`.
3. Update `profile.cv.updated`.

Until the PDF is present, Download CV buttons remain visibly disabled instead of leading to a broken file.

## Add research images

Use these folders:

```text
public/images/profile.jpg
public/images/research/
public/images/projects/
```

Update the corresponding image path and `available` flag in `data/profile.ts` or `data/research.ts`. Add project image paths in `data/projects.ts`.

Recommended formats: optimized JPG or WebP, at least 1200 px wide for research figures and 800 × 1000 px or larger for the profile portrait. Always provide meaningful alt text.

## SEO and site URL

The title, description, author, keywords, Open Graph metadata, favicon, sitemap, and robots rules are configured. For production, set:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

This makes canonical Open Graph, sitemap, and robots URLs use the final domain.

## Deploy

### Vercel through GitHub

1. Create a GitHub repository and push this project.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Use Node.js 22 or newer.
4. Set `NEXT_PUBLIC_SITE_URL` to the final Vercel or custom-domain URL.
5. Keep the version-controlled build settings from `vercel.json` and deploy.
6. Confirm `/sitemap.xml`, `/robots.txt`, `/publications`, and `/cv`.

The project uses vinext’s documented Nitro adapter for Vercel. `vercel.json` runs `pnpm build:vercel`; Vercel CI automatically selects Nitro’s Vercel preset and emits the standard Build Output API structure. The included Sites configuration remains the primary zero-config deployment path for this V0.1.

### Sites deployment

The included `.openai/hosting.json` and Vite integration allow the same repository to be published directly with Sites after a successful production build.

## Before publishing real content

Replace the centralized placeholders listed in `data/content-needs.ts`:

- current position and affiliation;
- research statement and biography;
- profile photograph;
- full education history;
- publications and valid links;
- projects, outputs, and figures;
- academic profile URLs and email;
- CV PDF;
- awards, skills, research experience, and academic service.

No factual personal history has been invented in V0.1.
