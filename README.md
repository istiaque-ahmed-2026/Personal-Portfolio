# Istiaque Ahmed | Personal Portfolio
A responsive, content-first AI/ML and engineering portfolio using the selected Canva Page 04 reference: white, forest green, lavender sculptural ring, three featured project cards and a simple research panel.

## Run locally
Use Node.js 22 (or supported Next.js Node version). Run `npm install`, `npm run dev`, then open http://localhost:3000. Run `npm run typecheck` and `npm run build` before deploying.
 
## Structure
- `src/data/content.ts`: projects, research, education, links, selected videos and routes.
- `src/pages/[[...slug]].tsx`: statically generated pages and detail views.
- `src/pages/_app.tsx`: persistent navigation, theme and route transitions using Motion.
- `src/components/Torus.tsx`: progressive WebGL torus with pointer response, reduced-motion and static SVG fallback.
- `src/components/GithubStats.tsx`: public GitHub repository summary, session cache, fallback.
- `src/styles/globals.css`: design tokens, responsive CSS and reduced-motion rules.

## Updating content
Edit the typed data in `src/data/content.ts` and commit. New project/research slugs are included in static paths automatically. Change profile details in the relevant page sections. Verify public links and claims before publishing. Do not commit private records or credentials.

## Deployment
Import this GitHub repository into Vercel as a Next.js project, root directory repository root, production branch main. Default build command is npm run build. No database, authentication, paid APIs or secret environment variables required.

## Known limitations
The illustrated project UI previews are not genuine screenshots; replace with approved real screenshots when available. The research project documentation and academic repository link are incomplete. YouTube values are a dated public snapshot; no fabricated live stats. GitHub fetch is public and rate-limited. No public resume or private contact information is included. No working contact form is claimed. No Lighthouse results are claimed until measured.

## Phase 01 quality checks
Production URL: https://istiaque-ahmed-portfolio.vercel.app
Sitemap: /sitemap.xml; share image: /social-card.png. See [Phase 01 notes](docs/phase-01.md). Run browser checks using the QA workflow or `npm install --no-save @playwright/test@1.56.1`, `npx playwright install chromium`, `npm run build`, `npm run start`, and `node scripts/browser-qa.mjs` (default localhost:3000). Public demo screenshots are collected separately; review before publishing.

Phase 01 scope: project screenshots and Git-linked automatic deployments deferred at owner's request. Deploy source to the existing Vercel project; GitHub remains the source of record. The QA workflow captures portfolio layout screenshots only for review.

## Phase 02
See [Design and motion updates](docs/phase-02.md). Theme and motion preferences stay on the visitor's device. Manual Vercel deployment remains the production workflow.

## Phase 03
See [Research & engineering](docs/phase-03.md). Project case studies are maintained in `src/data/engineering.ts`; the educational playground is at `/playground`. Use public evidence only when updating research entries.

## Phase 04
See [Personal branding and CSE theme](docs/phase-04.md). Portrait: `public/images/portrait.webp`; public links: `src/data/content.ts`. Developer theme and motion preferences are stored locally.

## Phase 05
See [Quality and maintenance](docs/phase-05.md). Automated Lighthouse and axe reports are stored with QA artifacts. Review test findings and use the documented release/rollback process.
