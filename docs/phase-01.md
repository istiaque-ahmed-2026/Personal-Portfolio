# Phase 01 — Foundation & Quality
Production origin: https://istiaque-ahmed-portfolio.vercel.app
## Implemented
- Unique descriptions, canonical URLs, Open Graph/Twitter metadata and JSON-LD.
- XML sitemap and robots sitemap reference; share card endpoint.
- Basic security headers; no extra paid service.
- Narrow-screen layout safeguards, accessible mobile-menu Escape handling, theme toggle state.
## Remaining verification
- Git connection: Vercel currently lists a different GitHub namespace than this repository's owner. Connect the correct GitHub account and grant repository access in the Vercel dashboard; do not change repository visibility or transfer ownership.
- Actual screenshot capture requires a reachable browser. Keep existing clearly labeled illustrations until real screenshots are obtained and reviewed.
- Run the browser checks across desktop, tablet, mobile and reduced-motion modes. See test script. No browser or Lighthouse result may be reported until run.

## Owner-approved scope adjustment (6 December 2026)
Real project screenshots and GitHub-to-Vercel automatic integration are deferred. Vercel remains the production host; manual source deployments are allowed. Initial browser QA passed desktop, tablet, mobile, small mobile, reduced motion and SEO endpoints. PostCSS was flagged by npm audit, so the dependency is overridden to patched 8.5.34; repeat build and audit before release.
