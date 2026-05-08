# The Teaching Project

A portfolio and manifesto site for a classroom teacher whose work centres on AI, bottom-up reform, and student-centred design. The home page is a 15-section, scroll-driven manifesto; the rest of the site (resume, projects, writing, contact) acts as supporting evidence.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) on Vite 7 |
| UI | React 19 + TanStack Router (file-based) |
| Styling | Tailwind CSS 4 + Radix UI primitives |
| Content | [Content Collections](https://www.content-collections.dev) (type-safe markdown) |
| Forms | Netlify Forms (contact page) |
| Hosting | Netlify (`@netlify/vite-plugin-tanstack-start`) |
| Language | TypeScript 5.7 (strict) |

## Run it locally

```bash
npm install
npm run dev      # starts vite on :3000
```

To exercise the Netlify dev environment (forms, redirects, functions):

```bash
netlify dev      # serves on :8888, proxies to vite on :3000
```

To make a production build:

```bash
npm run build    # outputs to dist/
```

## Project layout

- `src/routes/index.tsx` — the manifesto one-pager (15 sections)
- `src/routes/blog/` — writing index + post detail
- `src/routes/resume.tsx` — career evidence, fed by `content/jobs` and `content/education`
- `src/routes/projects.tsx` — selected work, fed by `content/projects`
- `src/routes/contact.tsx` — Netlify-Forms-backed contact form
- `src/components/ui/` — Radix-based UI primitives (Card, Badge, etc.)
- `content/` — markdown sources for jobs, education, blog posts, projects
- `content-collections.ts` — Zod schemas for those collections

## Editing content

The four content collections all live under `content/` and are validated by `content-collections.ts`. Add a markdown file with the right frontmatter and it appears on the relevant page. See `AGENTS.md` for the schema details.

## Deploy

Push to the connected Netlify site. The build command is `vite build`; the publish directory is `dist/client`. See `netlify.toml`.
