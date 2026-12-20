# Olena Savelieva – CV

A single-page CV built with React, React Router, Tailwind CSS, and shadcn/ui. The visual theme is [Candyland from tweakcn](https://tweakcn.com/themes/candyland), with light, dark, and system appearance options.

The header accessibility menu provides text scaling (100–150%), high contrast, reduced motion, easier reading, and larger pointer targets. Explicit choices are saved on the device; unset contrast and motion controls follow system preferences.

## Content

`input/Olena_Savelieva_Senior_Frontend_CV_20260920.pdf` is the authoritative source. The structured content used by the site lives in `app/data/resume.ts`, and the downloadable copy is served from `public/Olena_Savelieva_Senior_Frontend_CV_20260920.pdf`.

When updating the CV, update both the structured data and the downloadable PDF.

The frog logo and generated favicon/manifest icons use Font Awesome Free v7.3.1 ([license](https://fontawesome.com/license/free)); attribution is retained in the SVG assets and logo component.

## Local development

Requires Node.js 24 or a compatible version meeting React Router's `>=22.22.0` requirement.

```sh
npm ci
npm run dev
```

Validation and production preview:

```sh
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run preview
```

Run `npm run format` to format supported files and `npm run lint:fix` to apply safe lint fixes. Oxfmt also sorts imports and `package.json` fields, and uses `app/app.css` to sort Tailwind classes inside `className`, `cn`, `cva`, and `clsx`. Oxlint uses `tsrs` for type-aware rules and runs React Router type generation first, so route types are available in a clean checkout. Formatting style is left to Oxfmt; Oxlint focuses on correctness, suspicious code, accessibility, imports, promises, and performance.

Browser and axe accessibility tests run against the production build:

```sh
npm run build
npm run test:e2e   # All browser checks
npm run test:a11y  # axe checks only
```

Tests cover desktop, phone, and small-phone viewports; light, dark, high-contrast, and large-text modes; open menus and accordions; keyboard navigation; persistence; system preferences; and horizontal overflow. Local runs use installed Google Chrome, while CI installs Chromium automatically.

## Rendering and GitHub Pages

GitHub Pages cannot run a Node.js SSR server. React Router therefore prerenders the `/` route at build time (`ssr: true` and `prerender: ["/"]` in `react-router.config.ts`). This produces fully rendered HTML in `build/client`, which then hydrates in the browser.

The site is a user site at `https://osavelieva.github.io`, so it uses root-relative asset paths and does not need a repository base path. `public/.nojekyll` ensures static assets are published without Jekyll processing.

## CI/CD

The GitHub Actions workflow installs dependencies, checks formatting, lints, typechecks, builds, and runs Playwright/axe tests on pull requests and pushes to `main`. Deployment to GitHub Pages runs only after a push to `main` (including a merged pull request).

Create feature branches and open pull requests against `main`; do not commit generated `build/` output.

## Custom domain

The site is intended to use the default `osavelieva.github.io` hostname. Leave **Settings → Pages → Custom domain** empty and do not add a `CNAME` file unless a custom domain is deliberately configured.
