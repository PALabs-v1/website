# PALabs website

Official website, docs hub, and live playground demos for [AI Friend](https://github.com/PALabs-v1/AI_friend).

**Live:** [palabs.vercel.app](https://palabs.vercel.app/)

This repo was split out of `PALabs-v1/AI_friend`'s `website/` directory
(full history preserved) so the site and the core project can build,
deploy, and version independently.

## Stack

Next.js (App Router), TypeScript, Tailwind, Radix UI. Docs content lives
under `content/docs/` and renders via the `/docs/[...slug]` route.

## Development

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

```bash
pnpm lint             # eslint
pnpm test              # vitest run
pnpm test:coverage      # vitest run --coverage
pnpm build               # next build
```

## Structure

```text
app/            # routes (App Router)
components/     # UI components, incl. shadcn/radix wrappers in components/ui
content/docs/   # markdown docs content, rendered by app/docs/[...slug]
lib/            # data, site config, ported backend math (brain-math/)
public/         # static assets — icons, images
__tests__/      # vitest unit tests
```

## Deployment

Deploys to Vercel (`palabs.vercel.app`) on push to `main`.

## License

MIT — see [PALabs-v1/AI_friend](https://github.com/PALabs-v1/AI_friend/blob/main/LICENSE).
