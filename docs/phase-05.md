# Phase 05 — Quality, security and maintenance
Design and existing routes remain intact. Latin font subsets reduce unnecessary font requests; portrait loading priority is set for the hero. The decorative 3D scene starts later, caps frame rate, and respects low-memory/data-saving conditions. Theme changes no longer recreate the scene. Terminal animation suspends on hidden tabs. Search supports Escape, focus restoration and outside-click dismissal. A custom 404, accessible focus, limited CSP, security headers and explicit portrait caching are included.

## Verification
The existing four-viewport Playwright checks now include search keyboard behavior, custom 404 and response security headers. Axe tests seven routes in all three themes; report findings rather than claim full WCAG conformance. Lighthouse mobile and desktop use the same local production build. These are lab scores, not field Core Web Vitals. Reports and screenshots are GitHub Actions artifacts. Manual cross-browser and visual review remain separate.

## Release and rollback
1. Commit source to main, review GitHub Actions build/audit and browser reports.
2. Create Vercel preview from the exact source files; test major paths and production build.
3. Deploy the tested source to the existing project, verify READY and domain alias.
4. If needed, use Vercel dashboard Deployments > previous verified production deployment > Instant Rollback (availability depends on account). Source rollback should be a reviewed revert commit, not a destructive reset.
5. Do not add paid services, automatic Git integration or private files without approval.

## Remaining limitations
No full translation, contribution heatmap, live YouTube statistics, approved project screenshots or original journal articles were supplied. Git integration remains deferred. No claim of complete accessibility, zero security risk, or perfect performance. Dependency lockfile should be generated and committed from a verified npm install before switching to npm ci.
