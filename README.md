# Chao Li Academic Homepage

V0.1 – Academic Homepage MVP

A public, content-driven academic website for Chao Li / 李超, built with Next.js, TypeScript, React, and maintainable CSS. The repository is configured for GitHub-based maintenance and automatic Vercel deployments.

## Live deployment

- Website: <https://chao-li-academic-homepage.vercel.app>
- Repository: <https://github.com/fcsnhp2vyc-ux/chao-li-academic-homepage>

The production website is public and does not require a ChatGPT, OpenAI, GitHub, or Vercel login.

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

Requirements:

- Node.js 22.13 or newer
- pnpm 11

Install dependencies and start the local site:

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

Production checks:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Preview the production build locally:

```bash
pnpm start
```

## Content architecture

Routine academic updates belong in `data/`; page components should not contain personal records.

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

## Update personal profile

Edit `data/profile.ts`:

1. Replace the bracketed placeholders.
2. Add real Google Scholar, ORCID, GitHub, and email values.
3. Add `public/images/profile.jpg`.
4. Set `profile.profilePhoto.available` to `true`.

Placeholder URLs are rendered as inactive labels rather than broken external links.

## Add a publication

Add an object to the `publications` array in `data/publications.ts`:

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

Enter `Chao Li` as a separate author item so the site highlights the name automatically. Set `selected: true` to include the record on the home page.

## Add a project

Add an object to `data/projects.ts`. Include a stable ID, time, role, description, methods, outputs, related publication IDs, and image paths. Set `selected: true` to include the project on the home page.

## Replace the CV

1. Add `public/cv/Chao_Li_CV.pdf`.
2. Set `profile.cv.available` to `true` in `data/profile.ts`.
3. Update `profile.cv.updated`.

Until the PDF exists, Download CV buttons remain disabled instead of linking to a missing file.

## Add research images

Use these paths:

```text
public/images/profile.jpg
public/images/research/
public/images/projects/
```

Update the corresponding path and `available` flag in the relevant data file. Always provide meaningful alt text.

## SEO and production URL

The site includes page metadata, author and keyword fields, Open Graph image, favicon, sitemap, and robots rules.

Set this Vercel environment variable to the final production domain:

```text
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

If a custom domain is added later, update the same variable to that domain and redeploy.

## GitHub workflow

After connecting the repository to GitHub:

```bash
git add .
git commit -m "Update academic content"
git push origin main
```

Vercel watches the `main` branch. Every push triggers a new deployment; a successful deployment automatically updates the public production website.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, select **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected framework as **Next.js**.
5. Add `NEXT_PUBLIC_SITE_URL` with the final public URL.
6. Deploy.

No authentication, database, CMS, or private access gate is included in the website. Vercel project protection must remain disabled for the production deployment so all visitors can access it without signing in.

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
