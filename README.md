<h1 align="center">PALabs website</h1>

<p align="center">
  Official website, docs hub, and live playground demos for <a href="https://github.com/PALabs-v1/AI_friend">AI Friend</a>.
</p>

<p align="center">
  <a href="https://github.com/PALabs-v1/website/actions/workflows/ci.yml"><img src="https://github.com/PALabs-v1/website/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/PALabs-v1/AI_friend/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://vitest.dev/"><img src="https://img.shields.io/badge/tested_with-vitest-6E9F18?logo=vitest&logoColor=white" alt="Vitest" /></a>
</p>

<p align="center">
  <a href="https://palabs.vercel.app/"><b>palabs.vercel.app</b></a>
</p>

<p align="center">
  <img src="public/images/footer.png" alt="PALabs website — CTA section background" width="100%" />
</p>

This repo was split out of `PALabs-v1/AI_friend`'s `website/` directory
(full git history preserved) so the site can build, deploy, and version
independently of the core project.

## Stack

Next.js (App Router) · TypeScript · Tailwind · Radix UI. Docs content lives
under `content/docs/` and renders through the `app/docs/[...slug]` route;
the live playground demos in `lib/brain-math/` and `lib/persona-compiler-math.ts`
are TypeScript ports of the real backend math (ACT-R memory activation,
trust/attachment, metacognitive calibration, theory of mind, persona
compiler temperament inference), unit-tested against hand-computed values.

## Development

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm lint` | eslint, `eslint-config-next` core-web-vitals rules |
| `pnpm test` | vitest, unit tests for `lib/` (data + math modules) |
| `pnpm test:coverage` | same, with a coverage report |
| `pnpm build` | production `next build` |

All four run in CI on every push and pull request to `main`.

## Structure

```text
app/            routes (App Router) — home, docs, playground, research,
                showcase, benchmarks, comparison, roadmap, changelog, about
components/     UI components, incl. shadcn/radix wrappers in components/ui
content/docs/   markdown docs content, rendered by app/docs/[...slug]
lib/            data, site config, ported backend math (brain-math/)
public/         static assets — icons, images
__tests__/      vitest unit tests
```

## Deployment

Deploys to Vercel (`palabs.vercel.app`) on push to `main`.

## Contributing

See [CONTRIBUTING.md](https://github.com/PALabs-v1/AI_friend/blob/main/CONTRIBUTING.md)
in the core repo — contribution guidelines are shared across the org.

## License

MIT — see [PALabs-v1/AI_friend](https://github.com/PALabs-v1/AI_friend/blob/main/LICENSE).
