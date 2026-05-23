# Whodo Frontend Engine

[![Next.js](https://img.shields.io/badge/Next.js-14-000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Server-rendered frontend engine that powers the **Whodo** storefront and Brillify content blocks. Built with Next.js (App Router + legacy Pages Router) on top of a shared design system, this is the rendering layer behind public-facing pages — landing, commerce, and dynamic content driven by the platform's API.

## Highlights

- **Next.js 14** with hybrid `app/` (App Router) and `pages/` (Pages Router) coexisting.
- SSR/ISR-ready for SEO-sensitive routes (storefront, dentist landing, brillify pages).
- Containerized deploy via Docker + `entrypoint.sh`.
- GitLab CI pipeline ready (`/.gitlab-ci.yml`) for automated builds.

## Tech stack

| Layer            | Tool                                           |
| ---------------- | ---------------------------------------------- |
| Framework        | Next.js 14                                     |
| Language         | TypeScript 5                                   |
| UI library       | React 18                                       |
| Linting          | ESLint (`next/core-web-vitals`)                |
| Formatting       | Prettier                                       |
| Container build  | Docker + `entrypoint.sh`                       |

## Project structure

```
.
├── app/             # Next.js App Router (pages, layouts, server components)
├── pages/           # Legacy Pages Router routes
├── components/      # Shared React components
├── contexts/        # React Context providers
├── lib/             # Utilities and shared libraries
├── models/          # Domain models / data shapes
├── service/         # API client services
├── themes/          # Theme tokens and overrides
├── types/           # TypeScript types
├── utils/           # Helpers
├── public/          # Static assets
├── Dockerfile       # Container build definition
├── entrypoint.sh    # Runtime entrypoint
└── next.config.mjs  # Next.js configuration
```

## Requirements

- [Node.js](https://nodejs.org/) **18+** (LTS)
- A package manager: `npm`, `pnpm`, or `yarn`

## Getting started

```bash
git clone https://github.com/lucasdcorrea1/whodo-frontend-engine.git
cd whodo-frontend-engine
npm install
npm run dev
```

The dev server starts on [http://localhost:3003](http://localhost:3003).

## Available scripts

| Script             | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Starts Next.js in development mode (port 3003).     |
| `npm run build`    | Builds the production bundle.                       |
| `npm run start`    | Starts the production server.                       |
| `npm run lint`     | Runs `next lint`.                                   |

## Environment variables

Create a `.env.local` at the project root (git-ignored):

```env
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
```

## Docker

```bash
docker build -t whodo-frontend-engine .
docker run -p 3003:3003 whodo-frontend-engine
```

The container uses `entrypoint.sh` to bootstrap the runtime — handy when you need to inject env vars at start.

## Notes

- The package name in `package.json` is `base-commerce-v1` because this engine was originally extracted from an e-commerce base and adapted for Whodo. The framework is generic enough to render any catalog/landing pipeline.

## Author

**Lucas Damas Correa**
- GitHub: [@lucasdcorrea1](https://github.com/lucasdcorrea1)
- LinkedIn: [lucas-damas](https://www.linkedin.com/in/lucas-damas/)

Released under the [MIT License](LICENSE).
