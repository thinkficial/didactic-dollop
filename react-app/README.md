# Thinkficial Engineering Network — React Website

Thinkficial Engineering Network (TEN) is a technology-focused organization offering digital solutions, consultancy, information research and practical ICT training for individuals and organizations. Its website introduces TEN's work, training areas and leadership, and helps visitors prepare project or training enquiries.

This directory contains the completed six-page **React, Vite and React Router** application. A five-member team migrated the original HTML, CSS and JavaScript website into route components, shared layouts and reusable interaction hooks. The React architecture gives the team one navigation/footer implementation, coordinated route behavior and maintainable page-level features while preserving TEN's content and visual identity.

The integration branch is [`migration/react-vite`](https://github.com/thinkficial/didactic-dollop/tree/migration/react-vite). The original static website remains at the repository root as migration reference material. **Run application npm commands from `react-app/`.**

## Features

| Page | Route | Implemented functionality |
| --- | --- | --- |
| Home | `/` | Network/globe hero artwork, capabilities ticker, TEN approach, service carousel, Academy promotion and enquiry calls to action. The carousel supports native horizontal scrolling, touch input, Previous/Next buttons, Arrow keys and Home/End keys, with edge states and a visible-card announcement. |
| About | `/about` | Organization overview, approach, Mission and Vision, four values, orbital illustration and Contact call to action. |
| Services | `/services` | Technology Consulting, Web Application Development, Information Research, ICT Training and AI Solutions; audiences served, a three-step process and service enquiry links. |
| Academy | `/academy` | Academy introduction, learning categories, 16 course cards and a training enquiry link. Visitors are directed to confirm current course availability, fees, schedules and entry requirements with TEN. |
| Management | `/management` | Nine management profiles with original names, roles and initials, a TEN emblem illustration and a team-contact link. |
| Contact | `/contact` | Direct email, telephone and WhatsApp links; validated enquiry draft preparation, character counter, recovery links, status announcements and keyboard-operable FAQ disclosures. |

Shared features include a sticky header, active navigation, a mobile menu, consistent footer, skip navigation, route titles, scroll/focus management, legacy URL redirects and a 404 recovery page. All six pages offer animation pause/resume controls; reduced-motion preferences and background-tab visibility are handled by shared hooks.

## Technology stack

The table distinguishes the ranges declared in [package.json](package.json) from the exact versions resolved by [package-lock.json](package-lock.json). `npm ci` installs the locked dependency tree.

| Package | Declared range | Locked version | Purpose |
| --- | --- | --- | --- |
| `react` | `^19.3.1` | `19.3.1` | Component rendering, state and hooks |
| `react-dom` | `^19.3.1` | `19.3.1` | Mounting the React application in the browser |
| `react-router` | `^8.5.2` | `8.5.2` | Client-side routes, links, nested layouts and redirects |
| `vite` | `^8.3.6` | `8.3.8` | Development server, production bundling and local preview |
| `@vitejs/plugin-react` | `^6.1.2` | `6.3.0` | React integration with Vite |
| `eslint` | `^10.14.0` | `10.15.0` | JavaScript/JSX linting |
| `@eslint/js` | `^10.0.1` | `10.0.1` | Recommended JavaScript lint rules |
| `eslint-plugin-react-hooks` | `^7.1.1` | `7.1.1` | React hook correctness rules |
| `eslint-plugin-react-refresh` | `^0.5.7` | `0.5.8` | React Fast Refresh lint rules |
| `globals` | `^17.13.0` | `17.14.0` | Browser global definitions for ESLint |
| `@types/react` | `^19.3.0` | `19.3.0` | React editor/type information |
| `@types/react-dom` | `^19.3.0` | `19.3.0` | React DOM editor/type information |

Application code uses JavaScript, JSX, semantic HTML, CSS and SVG. Tests use Node.js's built-in `node:test` runner and `node:assert/strict`. The type-definition packages support development tooling; the application does not have a TypeScript build. Browser QA tools are described separately below and are not application dependencies.

## Getting started

### Prerequisites

- Git.
- **Node.js 26**, matching the LTS major selected by GitHub Actions CI. It satisfies the installed Vite engine requirement, `^20.19.0 || >=22.12.0`.
- npm supplied with the Node installation. The project does not pin an npm version; the documented local review environment used Node `26.13.0` and npm `11.10.0`. The repository contains an npm lockfile in version 3 format.

Check your environment:

```bash
node --version
npm --version
```

### Clone, install and start

The following commands work in Windows Git Bash and common Unix shells:

```bash
git clone --branch migration/react-vite https://github.com/thinkficial/didactic-dollop.git
cd didactic-dollop/react-app
npm ci
npm run dev
```

Open the URL printed by Vite, normally [http://localhost:5173/](http://localhost:5173/). If that port is occupied, Vite may select another port. Stop the server with `Ctrl+C`.

Clone the whole repository: the automated content tests read the original HTML files one directory above `react-app`. No backend service or hosting credentials are required for the current application.

For contributions, start a focused branch from the current integration branch, keep the change scoped, run the relevant checks and open a pull request targeting `migration/react-vite`. Include any remaining manual verification needs in the PR description.

## Available scripts

Run these commands inside `react-app`:

| Command | Existing script | Purpose |
| --- | --- | --- |
| `npm run dev` | `vite` | Start the development server with hot updates |
| `npm run lint` | `eslint .` | Check configured JavaScript/JSX files using ESLint |
| `npm test` | `node --test tests/*.test.js` | Run the unit/content test files |
| `npm run build` | `vite build` | Generate the production application in `dist/` |
| `npm run preview` | `vite preview` | Serve the production build locally for review |

For a local production preview:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Preview requires a completed build and is not the production hosting server.

### Dependency security audits

Audits are npm commands, separate from the scripts above:

```bash
npm audit
npm audit --omit=dev
```

The full audit includes development tooling and is required by CI. The second command checks the production dependency subset. Audit results describe the dependency/advisory state at the time the command runs; consult the linked CI runs or report for dated results.

## Folder structure

Selected tracked files and directories are shown below. `node_modules/`, `dist/` and local QA output are generated or ignored.

```text
didactic-dollop/
├── .github/workflows/react-ci.yml     # Repository-wide React CI workflow
├── README.md                         # Original static website documentation
├── index.html, about.html, services.html,
│   academy.html, management.html, contact.html
├── components/                       # Legacy shared layout templates
├── css/                              # Legacy stylesheets
├── js/                               # Legacy scripts
├── assets/                           # Legacy organization assets
└── react-app/                        # React application and npm command root
    ├── README.md
    ├── package.json
    ├── package-lock.json
    ├── index.html                    # Vite HTML entry and font/metadata links
    ├── vite.config.js
    ├── eslint.config.js
    ├── public/
    │   └── assets/images/            # TEN logo and emblem, copied into builds
    ├── src/
    │   ├── main.jsx                  # React/browser entry point
    │   ├── app/App.jsx               # Route definitions and legacy redirects
    │   ├── components/layout/        # Shared layout, navigation and recovery UI
    │   ├── pages/                    # Home, About, Services, Academy,
    │   │                            # Management and Contact route components
    │   ├── hooks/                    # Motion, reveal, carousel and route behavior
    │   ├── data/contact.js           # Contact validation and draft URL helpers
    │   ├── styles/                   # Shared design tokens and page styles
    │   └── assets/                   # Retained source assets
    ├── scripts/                      # Browser, motion, legacy and axe QA runners
    ├── tests/                        # Node unit/content regression tests
    └── docs/MODERNIZATION-REPORT.md   # Detailed historical audit and verification
```

The active application is `src/app/App.jsx`. The retained Vite starter `src/App.jsx`, `src/App.css`, `src/index.css` and starter assets are outside the active entry's import graph. They should not be confused with the route application. The obsolete `src/styles/home.css~` backup was removed in PR #20; `src/styles/home.css` remains active.

## React architecture

### Entry, layout and routes

`index.html` loads `src/main.jsx`, which mounts React through `createRoot` in `StrictMode`. `BrowserRouter` wraps the application and derives its basename from Vite's `BASE_URL`. A root `ErrorBoundary` provides reload and direct-email recovery if rendering fails.

`src/app/App.jsx` declares all six routes beneath `SiteLayout` using React Router's `Routes`, `Route` and `Outlet`. Each page imports its own styles and uses the relevant hooks. `SiteLayout` renders the Header, one focusable main landmark and the Footer, applies the current page's body class, and owns the in-memory Contact draft shared through Outlet context.

The Header uses `NavLink` for active-page indication. Its mobile menu closes on link selection, Escape, outside click, focus leaving navigation or resizing to desktop. Escape returns focus to the menu button when the menu is open. The Footer provides shared navigation, contact destinations, the current year and a back-to-top anchor.

### Navigation and legacy URLs

`useRouteEffects` updates the document title, scrolls new page visits to the top and focuses main content. Fragment navigation targets the requested section. Back/Forward restore positions recorded for history entries during the mounted session; positions are not persisted across a full reload.

The original `index.html`, `about.html`, `services.html`, `academy.html`, `management.html` and `contact.html` paths redirect to their React equivalents, retaining query strings and fragments. Unmatched paths render a 404 page with a Home link. These are client-side redirects: the host must serve the SPA entry before React can handle a deep URL.

### Shared hooks

| Hook | Responsibility |
| --- | --- |
| `useRouteEffects` | Route titles, scroll restoration and focus management |
| `usePageMotion` | Pause state, live reduced-motion preference and background-tab animation pause |
| `useReveal` | Scoped IntersectionObserver enhancement, focus-based reveal, visible fallback and cleanup |
| `useHomeMotion` / `useContactMotion` | Page adapters combining motion and reveal behavior |
| `useServicesReveal` | Services adapter for the shared reveal hook |
| `useHomeCarousel` | Native track scrolling, resize observation, controls, card status and keyboard navigation |

The shared layout and hooks keep cross-page behavior in one place. Page components retain their own content, markup and artwork without requiring a large component framework or animation dependency.

## Design system and responsive behavior

TEN's existing navy, blue, cyan and light-surface identity is defined by CSS custom properties in `src/styles/style.css`:

| Token | Colour | Role |
| --- | --- | --- |
| `--navy` | `#091529` | Main dark surfaces |
| `--navy-light` | `#122A48` | Supporting dark surfaces |
| `--blue` | `#075CB5` | Primary actions and accents |
| `--cyan` | `#A5E7FF` | Highlights on dark surfaces |
| `--surface` | `#F3F7FB` | Light section surfaces |
| `--white` | `#FFFFFF` | Cards and contrast surfaces |
| `--ink` | `#18273A` | Main text |
| `--muted` | `#506178` | Supporting text |

Headings use **Manrope** and body text uses **DM Sans**, loaded through Google Fonts with `display=swap` and system-font fallbacks. Shared tokens also define content widths, responsive gutters, section spacing, border radii, shadows and transition timing, including `--content-width`, `--gutter` and `--space-section`.

The layout uses flexible grids, responsive type and content-driven media queries. Shared navigation switches to its mobile disclosure at 1024px and below; compact-layout adjustments include a 620px breakpoint. Page-specific breakpoints accommodate course grids, team cards, hero artwork and the Contact form. Page selectors are scoped to avoid cross-route CSS interference; `pages.css` supports Academy content.

Motion is built with CSS/SVG and browser APIs. Pause controls, live `prefers-reduced-motion` handling, background-tab pause and static ticker layouts support visitors who prefer less movement. Observers and event listeners have cleanup paths.

Accessibility features include semantic landmarks/headings, a skip link, visible focus states, keyboard-operable navigation and carousel controls, labelled form fields, error associations, status announcements and decorative SVG handling. These measures support accessibility review; they do not constitute full WCAG certification.

## Contact functionality

**The Contact form prepares drafts. The visitor sends the message in their own email application or WhatsApp.** There is no form-delivery API, database or email-delivery integration in this application.

1. Enter a full name, email address, phone number and message; all four fields are required.
2. Choose **Prepare Email** or **Prepare WhatsApp**.
3. Review the generated draft in the destination application and send it there.

Validation rejects blank or whitespace-only fields, checks email format and enforces length limits. Inline messages identify invalid fields, the first invalid control receives focus, and a status region announces the preparation/error state. The message counter reflects the 2,000-character limit.

Email preparation creates an encoded `mailto:` URL. WhatsApp preparation creates an encoded `wa.me` URL and opens a separate window with `noopener,noreferrer`. A visible **Open email draft** or **Open WhatsApp draft** recovery link remains available if the application or popup does not open. Changing a field clears the stale recovery link and status, without clearing the input.

Draft fields survive route changes within the mounted SPA through `SiteLayout` state. Reloading the page clears that in-memory state. The website does not persist drafts to localStorage, sessionStorage or a server, and cannot confirm message delivery. Long email drafts remain subject to mail-client URL limits. The direct contact cards work independently of form validation.

| Channel | Existing destination |
| --- | --- |
| Email | [thinkficialengineeringnetwork@gmail.com](mailto:thinkficialengineeringnetwork@gmail.com) |
| Telephone | [+234 906 357 7772](tel:+2349063577772) |
| WhatsApp | [+234 908 296 5308](https://wa.me/2349082965308) |

## Testing and quality

| Check | What it verifies |
| --- | --- |
| Unit/helper tests | Required-field and email validation, length limits, approved draft destinations, encoded Unicode/special characters and unchanged input data |
| Content tests | Original Academy/Management/Services headings, all 16 course names/descriptions and all nine management names/roles against the legacy HTML |
| ESLint | Configured JavaScript/JSX rules, React Hooks and Fast Refresh rules |
| Production build | Vite's production compilation and bundled output |
| Security audits | Known advisories in the full or production-only npm dependency tree |
| Browser regression scripts | Rendered routes, layouts and interactive behavior in a real browser |
| Axe scan | Automated accessibility rules, with incomplete findings requiring human review |
| Manual testing | Real-device layout/input, screen readers, contrast review and actual external application handoffs |

`tests/contact.test.js` and `tests/content.test.js` currently define **10 tests**. They use Node's test runner; no React Testing Library or separate test framework is configured. These tests and browser QA cover different layers. The standard CI workflow runs the npm checks; it does not execute the optional browser/axe scripts.

### Optional browser QA

Start the production preview on `http://127.0.0.1:4173/` using the build/preview commands above. From a second terminal in `react-app`, run:

```bash
mkdir -p output/playwright
npx --yes --package @playwright/cli playwright-cli -s=ten open http://127.0.0.1:4173/ --headed
npx --yes --package @playwright/cli playwright-cli -s=ten --raw run-code --filename=scripts/browser-checks.cjs
npx --yes --package @playwright/cli playwright-cli -s=ten --raw run-code --filename=scripts/motion-layout-checks.cjs
npx --yes --package @playwright/cli playwright-cli -s=ten --raw run-code --filename=scripts/accessibility-checks.cjs
```

These commands use an external Playwright CLI through `npx`; browser installation and network/cache access may be required. The general suite checks the seven widths 320, 375, 430, 768, 1024, 1440 and 1920px, repeated route transitions, mobile navigation, carousel controls, motion, reveals and Contact drafts. Draft handoffs are intercepted, so the checks do not send messages. The motion/layout runner includes Chromium touch emulation; it is not physical-device proof.

The browser and motion runners return `{ passed, failed, results }`. Treat a nonempty `failed` array as failure even if the CLI process exits zero. The accessibility runner returns per-route violations and incomplete checks; inspect both. It loads axe-core **4.10.3** temporarily from a CDN into the test page, outside the production bundle.

`scripts/legacy-checks.cjs` compares rendered hero headings and saves reference screenshots. It also requires the original repository-root site to be served over HTTP at `http://127.0.0.1:8000/`. With both servers running, execute:

```bash
npx --yes --package @playwright/cli playwright-cli -s=ten --raw run-code --filename=scripts/legacy-checks.cjs
```

Use HTTP for the legacy reference: its shared layout uses fetched templates. The browser scripts write screenshots under ignored `output/playwright/`; local output is not committed evidence. The [modernization report](docs/MODERNIZATION-REPORT.md) records dated local and browser results, including the scope and limits of earlier accessibility scans. This README does not present those earlier runs as newly executed tests.

## GitHub Actions CI

The existing [React CI workflow](../.github/workflows/react-ci.yml) runs on:

- Pull requests targeting `migration/react-vite` or `main`.
- Pushes to `migration/react-vite` or `main`.

The job **React checks (Node 26 LTS)** runs on `ubuntu-latest`. It checks out the whole repository, sets up Node 26 and caches npm downloads against `react-app/package-lock.json`. Shell steps run in `react-app`; checkout and cache paths remain relative to the repository workspace.

The required steps are `npm ci`, `npm run lint`, `npm test`, `npm run build` and `npm audit`. Each command must succeed. The workflow uses read-only `contents` permissions, does not persist checkout credentials, pins official checkout/setup-node actions by commit SHA, cancels superseded runs and has a 15-minute timeout. It has no deployment step. The referenced action releases are checkout **v7.0.1** and setup-node **v7.2.0**.

### Verified GitHub execution

As verified on **3 December 2026**, the workflow and its required steps completed successfully for both PR #22 and the subsequent integration-branch push:

| Event | Commit | Verified run |
| --- | --- | --- |
| PR #22 (`fix/add-react-ci-workflow`) | `28c558a` | [Successful PR run](https://github.com/thinkficial/didactic-dollop/actions/runs/47144208440) |
| Push to `migration/react-vite` after PR #22 merged | `eab9689` | [Successful integration run](https://github.com/thinkficial/didactic-dollop/actions/runs/47144337725) |

These are confirmed GitHub Actions results for the linked commits, not a guarantee for future commits. Branch protection is a repository-maintainer setting; this README does not assert that required-check protection has been configured.

## Deployment

No hosting provider has been selected for the React application, and live React deployment acceptance remains outstanding.

| Setting | Value |
| --- | --- |
| Project/build root | `react-app` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist`, relative to `react-app` |
| Repository-relative output | `react-app/dist` |
| Default Vite base | `/` |

The host must serve existing static files normally and fall back to `index.html` for unmatched application URLs. This allows direct navigation and refresh at `/about`, `/services`, `/academy`, `/management` and `/contact` before React Router handles the URL. Without an SPA fallback, a server can return 404 before the application loads. A host without automatic history fallback needs a reviewed host-specific rewrite configuration.

Files in `public/` are copied into the build output. Shared TEN image URLs use `import.meta.env.BASE_URL`, and the favicon uses Vite's `%BASE_URL%` substitution. Keep the generated asset tree intact when publishing. Serve the application over HTTPS.

For a subdirectory such as `/ten/`, build with the matching base:

```bash
npm run build -- --base=/ten/
```

`BrowserRouter` derives its basename from that base. Configure the host's fallback within the same subdirectory and verify direct routes, refreshes, legacy redirects and asset URLs there. Local Vite preview supplies an SPA fallback for review; it does not configure or certify a remote host. No hosting credentials or provider-specific configuration are supplied by this README.

## Team and migration history

A **five-member team** delivered the migration collaboratively across these workstreams:

| Workstream | Responsibility |
| --- | --- |
| Shared architecture and integration | React/Vite foundation, routing, shared layout and integration of page contributions |
| Home | Home page and its page-specific interactions |
| About and Management | Organization content and management profiles |
| Services and Academy | Services presentation and training-area pages |
| Contact | Enquiry page, validation and draft preparation |

The original HTML, CSS, JavaScript and assets remain the legacy implementation. The React application preserves that content through reusable components and regression checks. The nine Management profiles describe TEN's organization; they are separate from the five-member development team.

Relevant merged milestones on `migration/react-vite`:

| Pull request | Scope |
| --- | --- |
| [#20](https://github.com/thinkficial/didactic-dollop/pull/20) | Six-page modernization and accessibility improvements |
| [#21](https://github.com/thinkficial/didactic-dollop/pull/21) | CI/release-readiness documentation |
| [#22](https://github.com/thinkficial/didactic-dollop/pull/22) | Addition of the React CI workflow, followed by successful GitHub runs |

The unused `home.css~` backup was deleted in PR #20. The active Home stylesheet and original static reference remain available. Detailed file-change history belongs in the modernization report rather than the setup guide.

## Additional documentation

- [Modernization report](docs/MODERNIZATION-REPORT.md): architecture/design audit, migration manifest, dated verification evidence and limitations. Its earlier CI-status passages are historical; the verified PR #22 results linked above describe the current CI state.
- [GitHub Actions workflow](../.github/workflows/react-ci.yml): authoritative triggers, runtime and required checks.
- [Repository](https://github.com/thinkficial/didactic-dollop) and [integration branch](https://github.com/thinkficial/didactic-dollop/tree/migration/react-vite).
- [Legacy website README](../README.md): original static layout, assets and preview guidance.

## Known limitations

- A selected live React deployment and its host-specific SPA/base-path behavior still require acceptance.
- Physical-device, Safari/Firefox and real touch/input testing are separate from local Chromium automation and touch emulation.
- Manual keyboard/screen-reader and colour-contrast review remain necessary, including axe cases involving gradients or pseudo-elements. No WCAG certification is claimed.
- Real email-client/WhatsApp handoffs and message delivery depend on the visitor's applications and require device testing. The site cannot verify delivery.
- Contact drafts and recorded scroll positions are held only during the mounted application session; they do not survive a full reload.
- External fonts require connectivity; system-font fallbacks are available. Course availability and organization details should be confirmed by TEN before publication.

## Potential future improvements

These are proposals, not implemented features:

- Add a maintained browser/axe regression job to CI alongside the current npm checks.
- Extend cross-browser and physical-device coverage, guided by manual accessibility review.
- Evaluate smaller image variants and font-delivery improvements while preserving TEN's approved artwork and identity.
- Add and verify the selected host's rewrite/base-path configuration once a hosting decision is made.
