# Thinkficial Engineering Network (TEN)

Thinkficial Engineering Network is a technology-focused organization offering digital solutions, consultancy, information research and practical ICT training for individuals and organizations. Its website introduces TEN's services, training areas and leadership, and helps visitors prepare project and training enquiries.

This repository contains the completed **six-page React application**, the preserved original HTML/CSS/JavaScript website, automated regression tests, GitHub Actions CI and technical documentation. A five-member team migrated the site while preserving TEN's content, contact information and navy, blue and cyan identity.

The integration branch is [`migration/react-vite`](https://github.com/thinkficial/didactic-dollop/tree/migration/react-vite). **Run application npm commands from `react-app/`.** No production hosting provider has been selected, and this document does not claim a live React deployment.

For the detailed application guide, see the [React README](react-app/README.md).

## Website features

| Page | Route | Features |
| --- | --- | --- |
| Home | `/` | Network/globe illustration, capabilities ticker, TEN approach, keyboard- and touch-operable services carousel, Academy promotion and enquiry links |
| About | `/about` | Organization overview, Mission, Vision, values, orbital illustration and Contact call to action |
| Services | `/services` | Technology Consulting, Web Application Development, Information Research, ICT Training and AI Solutions, with audiences, process and enquiry links |
| Academy | `/academy` | Learning categories and 16 original course cards; visitors contact TEN to confirm course details and availability |
| Management | `/management` | Nine original management profiles with names, roles and initials |
| Contact | `/contact` | Direct contact links, validated email/WhatsApp draft preparation, character counter, recovery links, status announcements and FAQ disclosures |

Shared features include responsive layouts, active navigation, a mobile menu, a consistent footer, skip navigation, visible keyboard focus, route scroll/focus management, legacy URL redirects and a 404 recovery page. Animation controls and reduced-motion support are available across all six pages.

**Contact prepares drafts; it does not deliver messages.** Visitors review and send the draft in their own email application or WhatsApp. No backend, database or delivery service is configured. Form fields survive route changes during the mounted application session, but are cleared by a full reload.

## Technology stack

Versions below are resolved by `react-app/package-lock.json`; declared version ranges and the complete tooling list are documented in the [React README](react-app/README.md#technology-stack).

| Technology | Locked version | Role |
| --- | --- | --- |
| React and React DOM | `19.3.1` | Runtime component rendering, state and hooks |
| React Router | `8.5.2` | Runtime client-side routing and navigation |
| Vite | `8.3.8` | Development server, production build and preview tooling |
| Vite React plugin | `6.3.0` | React integration during development and builds |
| ESLint | `10.15.0` | Development-time JavaScript/JSX and React lint checks |
| JavaScript/JSX, HTML, CSS and SVG | — | Application source, semantics, styling and artwork |
| Node.js test runner | Built into Node.js | Unit/helper and content-parity tests |
| GitHub Actions | Repository workflow | Automated installation, lint, test, build and security checks |

React, React DOM and React Router are runtime dependencies. Vite, its React plugin and ESLint are development dependencies. CI selects **Node.js 26 LTS**; npm is supplied with Node and is not separately version-pinned. No TypeScript build or additional UI framework is configured.

## Repository structure

Selected source and configuration paths:

```text
didactic-dollop/
├── README.md                         # Master repository guide
├── .github/workflows/react-ci.yml    # React CI; no deployment step
├── index.html, about.html, services.html,
│   academy.html, management.html, contact.html
├── assets/images/                   # Original TEN images
├── components/layout.html           # Original shared header/footer templates
├── css/                             # Original stylesheets
├── js/                              # Original scripts and layout loader
└── react-app/                       # Application and npm command root
    ├── README.md
    ├── .gitignore
    ├── package.json, package-lock.json
    ├── index.html                   # Vite HTML entry
    ├── vite.config.js, eslint.config.js
    ├── public/
    │   ├── assets/images/           # React-served TEN logo and emblem
    │   └── favicon.svg, icons.svg   # Retained public URLs
    ├── src/
    │   ├── main.jsx                 # React/browser entry
    │   ├── app/App.jsx              # Active router
    │   ├── components/layout/       # Shared layout, navigation and recovery UI
    │   ├── pages/                   # Six route components
    │   ├── hooks/                   # Motion, reveal, carousel and route behavior
    │   ├── data/contact.js          # Validation and draft URL helpers
    │   └── styles/                  # Eight active shared/page stylesheets
    ├── tests/                       # Node unit/content tests
    ├── scripts/                     # Browser, motion, legacy and axe QA scripts
    └── docs/MODERNIZATION-REPORT.md  # Historical audit and verification record
```

Installed dependencies, build output and local browser evidence are generated or ignored. They are not part of the source tree above. The original and React TEN image copies are intentionally retained for their separate serving paths.

## Getting started

Install Git and **Node.js 26**, matching CI, with its bundled npm. The following commands work in Windows Git Bash and common Unix shells:

```bash
git clone --branch migration/react-vite https://github.com/thinkficial/didactic-dollop.git
cd didactic-dollop/react-app
npm ci
npm run dev
```

Open the URL printed by Vite, normally [http://localhost:5173/](http://localhost:5173/). Vite may choose another port if that port is occupied. Stop the server with `Ctrl+C`.

Clone the whole repository: content-parity tests require the original HTML files above `react-app/`. No backend service, API key or hosting credentials are needed to run the current application.

## Available scripts

Run all commands below from `react-app/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development with hot updates |
| `npm run lint` | Run ESLint using the existing configuration |
| `npm test` | Run `node --test tests/*.test.js` |
| `npm run build` | Generate the production application in `dist/` |
| `npm run preview` | Serve an existing production build locally |

Development serves source with development tooling. Preview serves the built output for local review; it requires a successful build and is not a production hosting server:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/).

Security audits are npm commands rather than package scripts:

```bash
npm audit
npm audit --omit=dev
```

The full audit includes development tooling; the second checks production dependencies. Results depend on the locked packages and advisories available when the audit runs.

## React architecture

`react-app/index.html` loads `src/main.jsx`, which mounts React in `StrictMode`, wraps the application in `BrowserRouter` and provides an error boundary. The active router is **`src/app/App.jsx`**.

All six route components share `SiteLayout`, one Header, a focusable main landmark and one Footer. Page components retain their own content and styles. Custom hooks coordinate route titles, scroll/focus behavior, motion preferences, reveal effects and the Home carousel.

The six original `.html` URLs redirect to their React routes while retaining query strings and fragments. Back/Forward scroll positions are recorded during the mounted session. The host must serve the SPA entry for deep URLs before client-side routing can run.

Contact validation and encoded draft links live in `src/data/contact.js`; `SiteLayout` holds the temporary form state. Direct contact cards work independently of form validation. Sending remains under the visitor's control in the destination application.

See the [React architecture](react-app/README.md#react-architecture) and [Contact functionality](react-app/README.md#contact-functionality) guides for details.

## Testing and CI

The application has **10 Node.js tests** covering Contact validation/draft generation and content parity for Academy, Management and Services. Content checks preserve all 16 course cards and nine management profiles, including their original descriptions or roles.

Optional browser scripts check all six pages, seven viewport widths, navigation, scrolling, motion, the carousel, Contact interactions and legacy comparisons. The axe script performs automated accessibility checks; manual review remains necessary. These scripts are separate from `npm test` and are not currently run by standard CI. Setup and interpretation are documented in the [testing guide](react-app/README.md#testing-and-quality).

The [React CI workflow](.github/workflows/react-ci.yml) runs on pull requests targeting `migration/react-vite` or `main`, and pushes to either branch. On Ubuntu with Node.js 26, it runs:

1. `npm ci`
2. `npm run lint`
3. `npm test`
4. `npm run build`
5. `npm audit`

The workflow uses the React lockfile for npm caching, read-only repository permissions and no deployment step.

Historical successful GitHub executions are recorded for [PR #22](https://github.com/thinkficial/didactic-dollop/pull/22): the [PR run](https://github.com/thinkficial/didactic-dollop/actions/runs/47144208440) and subsequent [integration-branch push](https://github.com/thinkficial/didactic-dollop/actions/runs/47144337725). Those results apply to their recorded commits; they do not establish hosted CI success for this cleanup branch. Dated local verification belongs in the modernization report or change review.

## Legacy website

The root HTML pages, `css/`, `js/`, `components/` and `assets/` form the original static implementation. They remain in place for migration history, content-parity tests and optional rendered comparisons. **They are reference material, not the React application's production entry point.**

To preview the original site, run an HTTP server from the repository root in a separate terminal. With Python installed:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

On Windows, `py -m http.server 8000 --bind 127.0.0.1` is an alternative if the Python launcher is available. Visit [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

Use HTTP rather than opening HTML through `file://`: `js/main.js` fetches the shared Header/Footer templates from `components/layout.html`. Legacy pages load `css/style.css` plus their page styles; Academy also requires `css/pages.css`. Keep these files and their original image paths intact. Do not remove legacy comparisons merely to enable cleanup.

## Team contributions

A five-member team delivered the migration through these workstreams:

| Workstream | Responsibility |
| --- | --- |
| Shared architecture and integration | React/Vite foundation, routing, shared layout and integration |
| Home | Home content and interactions |
| About and Management | Organization and management pages |
| Services and Academy | Services and technology-training pages |
| Contact | Enquiry validation and draft preparation |

The nine Management profiles represent TEN's organization and are separate from the five-person development team. Migration and modernization history is preserved in Git and the [modernization report](react-app/docs/MODERNIZATION-REPORT.md).

## Deployment

No hosting provider is confirmed. Configure the selected static host with:

| Setting | Value |
| --- | --- |
| Project root | `react-app` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist`, relative to the project root |
| Repository-relative output | `react-app/dist` |

Serve existing files normally and provide an **SPA fallback to `index.html`** for unmatched application URLs. Verify direct navigation and refresh on all six routes, legacy redirects and required assets on the selected host. Use HTTPS.

Vite's default base is `/`. Subdirectory deployment requires a matching Vite base and fallback within that subdirectory; `BrowserRouter` derives its basename from Vite's `BASE_URL`. Preserve public assets in the output. Local preview does not configure a remote host or prove its routing behavior. See the [deployment guide](react-app/README.md#deployment) before adding host-specific configuration.

## Documentation

- [React README](react-app/README.md): setup, architecture, design system, interactions, QA and deployment details.
- [Modernization report](react-app/docs/MODERNIZATION-REPORT.md): historical findings, implementation manifests, dated verification and limitations.
- [GitHub Actions workflow](.github/workflows/react-ci.yml): authoritative CI triggers and checks.
- [Repository](https://github.com/thinkficial/didactic-dollop) and [integration branch](https://github.com/thinkficial/didactic-dollop/tree/migration/react-vite).

## Known limitations and future improvements

Outstanding acceptance checks include selected-host SPA/base-path behavior, physical devices, additional browsers, manual keyboard/screen-reader and contrast review, and real email-client/WhatsApp handoffs. Automated accessibility checks do not establish WCAG certification. The site cannot confirm message delivery.

Contact drafts and scroll history are held in memory and do not survive a full reload. External fonts require connectivity, with system-font fallbacks available. TEN should confirm course availability and organization information before publication.

Potential future improvements include a maintained browser/accessibility CI job, broader device/browser coverage, asset/font delivery refinements and reviewed configuration for the selected host. These are proposals, not implemented features.

## License and ownership

No license file is present. Confirm licensing and reuse permissions with the repository owners before redistributing the code, TEN logos, content or other organization assets. Public repository access does not establish an open-source license.
