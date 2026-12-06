# Portfolio V3

The production baseline is Git commit 3f15b3ec98d5b18fb0eac14638fe6e43cbbdaedf and Vercel deployment dpl_AgeakbBQtT671Y7w52WakdrZua3f on project istiaque-ahmed-portfolio. GitHub returned no workflow runs for that commit at preflight.

EngineeringHero controls the hero text, destinations and portrait layout. EngineeringScene contains deterministic SVG circuits and the illustrative Python editor. The editor exposes a short preview before expansion so the destinations stay in view on desktop. TechnologyDashboard contains descriptions and existing internal destinations. Project and research records remain in src/data. The original portrait file is public/images/portrait.webp.

The theme tokens and layout are in src/styles/engineering.css. Existing stored dark, light and developer preferences map to Future Dark, Tech Light and Terminal respectively. A new visitor starts in Future Dark. The footer controls site motion. Reduced motion suppresses animation. The hero pauses continuous decoration offscreen, in hidden tabs and when save-data is reported.

## Verify and release

Use npm ci, npm run typecheck, npm run build and npm audit. Start the production server with npm start. Run node scripts/browser-qa.mjs and node scripts/quality-audit.mjs. Set BASE_URL for a different server or CHROME_PATH for an installed Chromium executable. The workflow benchmarks Lighthouse mobile and desktop and archives QA artifacts.

Create a manual file-based preview in the existing Vercel project from the verified source tree. Review before promotion. For a critical regression, restore the previous deployment above using the existing project's rollback action and verify the production alias and homepage. Preserve the Git history by reverting the release through a reviewed commit.

Research diagrams and output are illustrative. Project illustrations and documentation-pending records retain their existing status. Public GitHub data depends on external availability. The Bengali introduction remains on About.
