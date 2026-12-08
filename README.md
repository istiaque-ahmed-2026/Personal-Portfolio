# Istiaque Ahmed | Personal Portfolio V3

**AI/ML ও Software Engineering-এর কাজ, শেখার অগ্রগতি এবং প্রজেক্টের পোর্টফোলিও।**

[Live Portfolio](https://istiaque-ahmed-portfolio.vercel.app)

## ১. প্রজেক্টটি কেন তৈরি করা হয়েছে?

একজন CSE শিক্ষার্থীর প্রোগ্রামিং প্রজেক্ট, গবেষণার আগ্রহ, একাডেমিক কাজ ও প্রযুক্তিগত দক্ষতা বিভিন্ন প্ল্যাটফর্মে ছড়িয়ে থাকতে পারে। Portfolio তৈরি করা হয়েছে সেগুলো এক জায়গায় সুসংগঠিতভাবে উপস্থাপন করার জন্য, যাতে দর্শক প্রকল্পের উদ্দেশ্য, ব্যবহৃত প্রযুক্তি এবং প্রকাশিত কাজ সম্পর্কে ধারণা নিতে পারেন।

## ২. প্রজেক্টটি কীভাবে কাজ করে?

Next.js দিয়ে পোর্টফোলিওর পেজ ও রুট তৈরি করা হয়েছে। src/data/content.ts ও src/data/engineering.ts-এ প্রজেক্ট, গবেষণা ও অন্যান্য কনটেন্ট রাখা হয়। Static generation দিয়ে project detail pages তৈরি হয়। React components, Motion এবং Three.js দিয়ে ইন্টারফেস, অ্যানিমেশন ও ভিজ্যুয়াল তৈরি করা হয়। GitHub summary পাবলিক তথ্যের ওপর নির্ভরশীল; theme ও motion preferences ব্যবহারকারীর ব্রাউজারে থাকে।

```mermaid
flowchart TD
    A[Typed project and research data] --> B[Next.js static pages]
    B --> C[React components ও UI]
    C --> D[Portfolio visitor]
```

V3-তে engineering hero, technology dashboard এবং Future Dark, Tech Light ও Terminal themes রয়েছে। বিস্তারিত [Phase 06](docs/phase-06.md)।

## ৩. নিজের কম্পিউটারে কীভাবে সেটআপ করবেন?

প্রয়োজন: Git, Node.js 22 ও npm।

```bash
git clone https://github.com/istiaque-ahmed-2026/Personal-Portfolio.git
cd Personal-Portfolio
npm ci
npm run dev
```

ব্রাউজারে `http://localhost:3000` খুলুন।

Production build যাচাই করতে:

```bash
npm run typecheck
npm run build
npm start
```

কনটেন্ট পরিবর্তনের জন্য src/data/content.ts ও src/data/engineering.ts সম্পাদনা করুন। প্রকাশের আগে লিংক ও তথ্য যাচাই করুন। ব্যক্তিগত তথ্য বা credentials commit করবেন না।

## ব্যবহৃত প্রযুক্তি

| প্রযুক্তি | উদ্দেশ্য |
| --- | --- |
| Next.js 15, React 19 | Page generation ও UI |
| TypeScript | Typed data ও application logic |
| Motion, Three.js | Animation ও interactive visuals |
| CSS, Tailwind CSS | Responsive styling |
| Vercel | Deployment |

## পূর্ববর্তী ডকুমেন্টেশন ও QA

নিচের আগের setup, structure ও phase notes ঐতিহাসিক প্রেক্ষাপটসহ সংরক্ষিত। V3-এর বর্তমান নকশা ও release নির্দেশনার জন্য [Phase 06](docs/phase-06.md) অগ্রাধিকার পাবে।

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

## Phase 06 / V3

[Portfolio V3 design, verification and rollback](docs/phase-06.md)। এই README আপডেটে নতুন build, browser QA, Lighthouse বা deployment করা হয়নি।

## CraftCycle project showcase

[CraftCycle — Java OOP academic project](https://istiaque-ahmed-portfolio.vercel.app/projects/craftcycle) added using the existing project cards and case-study structure. ULAB CSE 2200 Design Project I, Semester 06; team contribution, Java Swing, CheerpJ and verified live demo. [Project source and documentation](https://github.com/istiaque-ahmed-2026/Projects-2026/tree/main/CraftCycle). Full browser GUI testing of CraftCycle itself is not independently verified.
