# TEN React application

Thinkficial Engineering Network's six-page React migration. The original HTML, CSS, JavaScript and assets one directory above remain the migration reference. This application lives in **react-app/**; run every command below from this directory.

## Stack and commands

React 19, React Router 8, Vite 8, JavaScript/JSX and CSS. Dependency versions are governed by package.json and package-lock.json. No UI framework, animation package, backend or TypeScript migration was added.

Use the maintained Node.js **26 LTS** line, matching CI and the locally verified runtime (26.13.0). It satisfies the installed Vite engine (`^20.19.0 || >=22.12.0`).

```powershell
cd react-app
npm ci
npm run dev -- --host 127.0.0.1
npm run lint
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
npm audit
npm audit --omit=dev
```

`npm test` uses Node's built-in test runner. No test dependency is required. It verifies contact validation and Unicode-safe email/WhatsApp URL generation, plus original course descriptions, team names/roles and Services headings.

## Continuous integration

The repository-root workflow [React CI](../.github/workflows/react-ci.yml) runs on pull requests targeting `migration/react-vite` or `main`, and on pushes to either branch. It uses Node.js 26 LTS on `ubuntu-latest` and runs these required steps in `react-app`: `npm ci`, `npm run lint`, `npm test`, `npm run build`, and `npm audit`. Each step fails the job on a nonzero exit code; no failures are ignored and no deployment step exists.

The official checkout v7.0.1 and setup-node v7.2.0 releases are pinned by full commit SHA. Permissions are limited to `contents: read`, checkout credentials are not persisted, superseded runs are cancelled, and the job has a 15-minute timeout. setup-node caches npm downloads using `react-app/package-lock.json` relative to the repository root; it does not cache node_modules. Run defaults apply to shell steps, while action/cache paths remain relative to the workspace root. The whole repository is checked out because the content-parity tests read the original HTML reference files outside react-app.

Local syntax/configuration validation and local command results do **not** establish that GitHub CI passed. The first real Actions result is pending until the changes are reviewed, committed/pushed, and used in a PR to a configured target. After that first successful run, repository maintainers can make `React checks (Node 26 LTS)` a required branch-protection check. No repository settings were changed here.

Node support was checked against the [official release table](https://nodejs.org/en/about/previous-releases); action inputs/runtimes and pinned release commits were checked against the official [checkout](https://github.com/actions/checkout/releases/tag/v7.0.1) and [setup-node](https://github.com/actions/setup-node/releases/tag/v7.2.0) sources.

## Architecture

```text
src/
  main.jsx                 # StrictMode, BrowserRouter, error boundary, shared CSS
  app/App.jsx              # Six routes, legacy redirects, 404 recovery
  components/layout/       # SiteLayout, Header, Footer, MotionToggle, ErrorBoundary
  hooks/                   # Scroll/focus, carousel, reveal, motion
  data/contact.js          # Pure validation, approved destinations, draft URL encoding
  pages/{Home,About,Services,Academy,Management,Contact}/
  styles/                  # Shared tokens plus scoped page styles
public/assets/images/      # Original TEN logo and emblem
scripts/                   # Reproducible browser regression and accessibility checks
tests/                    # Node regression tests
```

`src/main.jsx` imports `src/app/App.jsx`. The dormant Vite starter `src/App.jsx`, its styles and starter assets are not the application entry and are retained outside the active import graph. Do not accidentally reconnect them.

SiteLayout owns one main landmark, the shared Header/Footer, route body classes and an in-memory Contact draft. The draft survives SPA navigation but resets on reload. It is not written to localStorage, sessionStorage or a server. Header remounts on pathname changes so disclosure state cannot leak to another page.

## Routing and navigation

Routes: `/`, `/about`, `/services`, `/academy`, `/management`, `/contact`. Original `index.html`, `about.html`, `services.html`, `academy.html`, `management.html` and `contact.html` URLs redirect with query strings and fragments intact. Unknown paths render a 404 with a Home link. Trailing-slash page classes are normalized.

`useRouteEffects` updates the page title, resets new navigations to the top, moves focus to main after a new page, honors fragment targets and restores recorded positions for Back/Forward. Positions are held per history entry during the mounted session; full reload restoration is not persisted. Scroll events belonging to an already-replaced history entry are ignored. The main landmark is focusable for the skip link. Browser-native same-page anchors remain usable.

The mobile navigation is a disclosure, not a modal. It closes on navigation, Escape, outside click, focus leaving the nav, or resizing to desktop. Escape restores focus only when the menu is open. Links remain in normal keyboard order; there is no focus trap.

## Hooks and motion

- `usePageMotion(prefix)`: manual pause, live reduced-motion preferences, background-tab pause and cleanup.
- `useReveal(selector, readyClass, visibleClass, paused)`: one observer implementation shared by Home, Contact and Services; visible fallback without IntersectionObserver, focus-triggered visibility and preference-change cleanup.
- `useHomeMotion`, `useContactMotion`, `useServicesReveal`: small page adapters retaining the migration interfaces.
- `useHomeCarousel`: native horizontal scrolling and touch support, resize observation, edge controls, visible-card status, Arrow keys and Home/End without capturing key events from child links.
- `useRouteEffects`: route metadata, focus and scrolling.

All six pages offer animation pause/resume. Reduced motion disables movement and makes ticker content static and available. About and Academy keep their orbital centers when rotation is disabled. CSS keeps content visible until reveal enhancement is ready.

## Design and accessibility

The existing TEN palette remains the source of truth in `src/styles/style.css`: navy `#091529`, midnight `#122A48`, blue `#075CB5`, cyan `#A5E7FF`, porcelain `#F3F7FB` and white. Page aliases reference these tokens. Manrope headings and DM Sans body copy retain system fallbacks and Google Fonts `display=swap`.

Shared tokens include `--content-width` (1280px), `--gutter`, `--space-section`, radii, shadow, easing and transition timing. CSS media queries are explicit; CSS custom properties cannot be used directly as native media-query breakpoints. Main shared breakpoints are 1024px for navigation and 620px for compact layout, with content-driven page adjustments. Academy, Management and pages.css selectors are scoped so eager CSS imports cannot change another route.

The refinement aligns content axes and section rhythm, reduces glow and hover movement, retains TEN orbital artwork, keeps keyboard focus visible, makes footer links at least 44px tall, and preserves content on narrow screens. The main skip target suppresses a whole-page outline; individual interactive controls retain visible focus indicators.

## Contact: drafts, not delivery

Approved destinations are unchanged:

- Email: thinkficialengineeringnetwork@gmail.com
- Telephone: +234 906 357 7772
- WhatsApp: +234 908 296 5308

All four fields are required. Invalid fields have inline messages and accessible error associations; the first invalid control receives focus. The message limit is 2,000 characters and the counter uses the same JavaScript string length as the browser maxlength constraint.

**Prepare Email** opens a mailto draft. **Prepare WhatsApp** opens a new WhatsApp draft with noopener/noreferrer. The visitor must send it in the destination application. Status text describes draft preparation, never delivery. A real recovery link remains available if a protocol handler or popup does not open. Input is not cleared. Changing input removes the stale recovery link. Direct contact cards work independently of the form.

Browser and unit checks inspect encoded destinations and content using intercepted handoffs. They do not verify actual delivery. Long mailto URLs depend on the user's email client; use WhatsApp or the direct contact links if that client rejects a long draft.

## Browser regression checks

Start the production preview on port 4173, then use the external Playwright CLI (not an app dependency):

```powershell
npx --yes --package @playwright/cli playwright-cli -s=ten open http://127.0.0.1:4173/ --headed
npx --yes --package @playwright/cli playwright-cli -s=ten --raw run-code --filename=scripts/browser-checks.cjs
npx --yes --package @playwright/cli playwright-cli -s=ten --raw run-code --filename=scripts/accessibility-checks.cjs
npx --yes --package @playwright/cli playwright-cli -s=ten --raw run-code --filename=scripts/motion-layout-checks.cjs
```

The regression runner returns `{ passed, failed, results }`; treat any nonempty `failed` array as failure even if the CLI process exits zero. It saves screenshots under ignored `output/playwright/`. The accessibility runner loads a temporary pinned axe script from CDN into the test page only; it is never included in the application. Review incomplete rules manually. Browser installation, npm cache access and CDN/network access may be required.

Coverage includes 320, 375, 430, 768, 1024, 1440 and 1920px; routes and repeated transitions; landmarks, duplicate IDs, images and app links; mobile disclosure; keyboard carousel; motion; reveal fallback; contact errors, counter and intercepted draft handoffs; FAQ; anchors; Back/Forward; 404; trailing slash; and draft preservation. Automated layout checks do not certify every visual detail or physical touch gesture.

## Deployment requirements

- Project/build root: `react-app`.
- Install: `npm ci`. Build: `npm run build`. Publish directory: `dist` relative to that root.
- Serve actual static assets normally; rewrite unmatched application URLs to `index.html` so direct route visits and refreshes work.
- Default Vite base is `/`. For a subdirectory deployment, set a matching Vite base at build time (`npm run build -- --base=/ten/`); BrowserRouter uses that base and shared asset URLs follow it. Configure the fallback inside the same subdirectory.
- Use HTTPS. Do not expose the development server as production hosting. No environment secrets or backend services are needed.
- No target hosting provider is selected, so no host-specific file was added. A provider that does not supply an SPA fallback automatically must be configured to rewrite unmatched application paths to index.html before deployment. Local Vite preview fallback does not configure a remote host. Verify every direct route/refresh, legacy URL and asset after the host is selected.
- The React-only deployment does not publish the legacy root website. Legacy HTML is reference material, not the deploy entry.

## Merged modernization record

[PR #20](https://github.com/thinkficial/didactic-dollop/pull/20) is merged into `migration/react-vite` at `4153953`. Its actual scope is **41 paths: 27 modified, 13 added, one deleted**. The deletion is `src/styles/home.css~`, an unused editor backup; `src/styles/home.css` remains intact. The corrected complete manifest is in the modernization report. The earlier 40-file count described the pre-commit local snapshot, before this deletion was included.

## Review status and limitations

See `docs/MODERNIZATION-REPORT.md` for the audit, changes, final acceptance evidence and remaining manual checks. Final security acceptance copied the minimal reviewed lockfile fix from security commit `d73dbfb`: cross-spawn 7.0.6 -> 7.1.2. The 2 December security acceptance recorded zero vulnerabilities and passing local quality/browser regressions. Newly executed 3 December CI/release checks are listed separately in the report. No dependency ranges or other locked versions changed. The original modernization work is protected in an ignored recovery snapshot documented in the report. The CI follow-up is prepared on codex/react-ci-release-readiness for review into migration/react-vite; an actual GitHub Actions run, host/device checks and manual accessibility acceptance remain outstanding.

Local Chromium verification is separate from Safari, Firefox, assistive technology, physical mobile devices and a live-host acceptance test. External fonts depend on connectivity; system fallbacks remain usable. Owner confirmation of course availability, names, roles and contact information is still required before publication; none was invented here.
