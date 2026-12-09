# DeveloperResources

[DeveloperResources](https://developerresources.cyou) is a curated directory of genuinely
useful free tools for developers, makers, and small teams.

It focuses on products with a practical free tier — not just a short trial — and makes their
limits, access requirements, and current pricing pages easy to find.

**Live site:** <https://developerresources.cyou>

## What is included

- 145 free developer tools across 14 categories: hosting, databases, AI, authentication,
  email, monitoring, CI/CD, analytics, APIs, design, security, teamwork, content, and media.
- A featured section for hand-picked tools, a full directory with live search, and
  "No card" / "No sign-up" filters.
- A static page for every tool, with its free tier, access requirements, pricing link,
  code example, and alternatives.
- Category pages, a search page, and blog roundups drawn from the catalog.
- Submission pricing and a submit form that opens a prefilled GitHub issue. There is no
  backend and no payment wiring on the site; paid tiers are confirmed during manual review.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, featured tools, and the full directory |
| `/categories/<slug>/` | One page per category (14 in total) |
| `/tools/<slug>/` | One detail page per tool (145 in total) |
| `/search/` | Search the whole catalog |
| `/blog/` | Roundups drawn from the catalog |
| `/pricing/` | Submission pricing: Free, Featured, Extended |
| `/submit/` | Propose a tool (opens a prefilled GitHub issue) |
| `/about/` | What the directory is and where its data comes from |
| `/sitemap.xml` | Sitemap for search engines |

## Data source & attribution

The directory catalog comes from [itsfree.dev](https://github.com/midudev/itsfree.dev), a
curated bilingual directory of free tools for developers. DeveloperResources re-presents
that catalog in a new design.

The data lives in `src/data/resources.ts`, with free-tier limits and access requirements
in `src/data/free-tiers.ts`, tool details in `src/data/resource-details.ts`, code examples
in `src/data/code-examples.ts`, and blog posts in `src/data/blog.ts`. Spanish descriptions
are kept in the data files, but the site itself is English-only.

## Tech stack

- [Astro](https://astro.build/) for the static site.
- TypeScript for the catalog and supporting data.
- Plain CSS for the design system and responsive layout.
- [Tabler Icons](https://tabler.io/icons) for category icons.

## Run locally

Requirements: Node.js 22 or newer and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

The development server is available at `http://localhost:4321` by default.

## Available commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Astro development server. |
| `pnpm check` | Run Astro and TypeScript diagnostics. |
| `pnpm build` | Validate and generate the production site in `dist/`. |
| `pnpm preview` | Preview the generated production build. |
| `pnpm preview:cloudflare` | Build and preview the site in the Workers runtime. |
| `pnpm deploy` | Build and deploy the static assets with Wrangler. |

## Project structure

```text
src/
├── components/          Reusable interface components (shell, sidebar, tool cards, footer)
├── data/                Resources, pricing links, free-tier details, blog posts
├── layouts/             Shared page metadata and document layout
├── pages/               Home, categories, tool pages, search, blog, pricing, submit, about
├── styles/              Global design system
└── worker.ts            Plain Cloudflare Workers passthrough for static assets
public/
├── favicons/            Local resource icons
├── og.svg               Social sharing image
└── robots.txt           Search crawler rules
```

The catalog lives primarily in [`src/data/resources.ts`](src/data/resources.ts), while
free-tier limits and access requirements live in
[`src/data/free-tiers.ts`](src/data/free-tiers.ts).

## Deploy to Cloudflare Workers

The project is configured as an assets-only Cloudflare Worker in
[`wrangler.jsonc`](wrangler.jsonc). Astro generates a static `dist/` directory and Wrangler
uploads it to Workers Static Assets. No SSR adapter is required beyond the plain
passthrough in [`src/worker.ts`](src/worker.ts).

To preview the production build locally:

```bash
pnpm preview:cloudflare
```

To deploy from an authenticated local environment:

```bash
pnpm exec wrangler login
pnpm deploy
```

For [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/),
connect this GitHub repository and use:

- Production branch: `main`
- Build command: `pnpm build`
- Deploy command: `pnpm exec wrangler deploy`
- Root directory: `/`

The custom domain `developerresources.cyou` is attached to the Worker from its
**Settings → Domains & Routes** section, and that URL is set as the canonical site URL
in `astro.config.mjs`.

## Submitting a tool

Use the [Submit page](https://developerresources.cyou/submit/) on the live site. It opens
a prefilled GitHub issue with the tool's name, URL, category, and description. Every
submission is reviewed by hand before it appears in the directory.

## Contributing

Corrections and genuinely useful additions are welcome. Please read
[CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Acknowledgements

Category icon paths come from [Tabler Icons](https://tabler.io/icons), available under the
MIT license. Directory data comes from [itsfree.dev](https://github.com/midudev/itsfree.dev).

## License

No license has been granted for this repository yet. Please open an issue before reusing
substantial parts of the project.
