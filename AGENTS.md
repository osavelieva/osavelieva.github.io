# AGENTS.md

Guidance for people and coding agents working on Olena Savelieva's CV site.

## Project overview

- Single-page CV deployed to GitHub Pages at `https://osavelieva.github.io`.
- React, React Router, TypeScript, Vite, Tailwind CSS, and shadcn/ui.
- Candyland theme from tweakcn, with light, dark, system, and high-contrast modes.
- GitHub Pages is static-only. Use React Router build-time prerendering, not a runtime SSR server.
- The production artifact is `build/client`; never commit `build/`, `.react-router/`, or test output.

## Authoritative content

- `input/Olena_Savelieva_Senior_Frontend_CV_20260920.pdf` is the only CV source of truth.
- Structured site content lives in `app/data/resume.ts`.
- The downloadable original is `public/Olena_Savelieva_Senior_Frontend_CV_20260920.pdf`.
- When CV content changes, update the structured data and downloadable PDF together.
- Do not invent roles, dates, qualifications, contact details, or achievements. Do not reintroduce content from the removed JSON resume unless it is added to the authoritative PDF first.

## Toolchain and commands

- Use npm and commit `package-lock.json` changes with dependency updates.
- Node.js must satisfy `>=22.22.0`; CI uses Node 24.
- Prefer existing dependencies and patterns. Justify new dependencies and keep `npm audit` clean.

Common commands:

```sh
npm ci
npm run dev
npm run format
npm run format:check
npm run lint
npm run lint:fix
npm run typecheck
npm run build
npm run preview
npm run test:e2e
npm run test:a11y
```

Browser tests run against the production build, so run `npm run build` first. Local Playwright runs use installed Google Chrome; CI installs Chromium.

## Code conventions

- Keep changes focused and consistent with the existing TypeScript and React style.
- Use en dashes (–) instead of em dashes in all editable text, including CV content, metadata, and documentation.
- Use functional components, typed props, and strict TypeScript. Avoid `any` and unnecessary client-side state.
- Put reusable UI in `app/components`, shadcn primitives in `app/components/ui`, shared helpers in `app/lib`, and CV content in `app/data`.
- Use the `cn` helper from `~/lib/utils` for conditional classes.
- Use shadcn/Radix primitives for interactive controls rather than reimplementing focus management or keyboard behavior.
- Use Candyland CSS variables and Tailwind tokens for colors, spacing, typography, and shadows. Preserve the light and dark token pairs in `app/app.css`.
- Keep asset URLs root-relative. This is a user GitHub Pages site, not a project site with a repository base path.
- Do not add a `CNAME` file or runtime server configuration unless the hosting requirements explicitly change.

## Accessibility requirements

Target **WCAG 2.2 Level AA**. Accessibility is a required part of completion, not a follow-up.

### Semantics and keyboard use

- Keep one logical `h1`, ordered headings, semantic landmarks, lists, buttons, and links.
- Every interactive control must have an accessible name that includes its visible label.
- All functionality must work with a keyboard alone. Preserve visible focus, sensible focus order, and focus return when menus or dialogs close.
- The skip link must remain the first keyboard stop and move focus to `main`.
- Use native links for navigation and buttons for actions. Do not attach click handlers to non-interactive elements.
- Preserve Radix ARIA relationships, including `aria-expanded`, `aria-controls`, labels, descriptions, and checked/selected states.
- Icon-only buttons need an accessible name. Decorative icons and images must be hidden from assistive technology.

### Visual and motor accommodations

- Maintain text and non-text contrast in light, dark, and high-contrast modes.
- Support 200% browser zoom and the site's 150% text option without clipped content or horizontal page scrolling.
- Preserve the accessibility menu controls: text size, high contrast, reduced motion, easier reading, larger targets, and reset.
- Respect `prefers-contrast`, `prefers-reduced-motion`, and `prefers-color-scheme` unless the user explicitly overrides them.
- Keep `app/components/accessibility-provider.tsx` and its pre-paint initialization script synchronized with the accessibility CSS and storage format.
- Do not remove focus outlines, disable zoom, or use motion that cannot be reduced.
- Maintain touch targets of at least 24×24 CSS pixels, with 44×44 targets available through Larger buttons.
- Show a pointer cursor for every enabled interactive element on hover; preserve the disabled state for unavailable controls.

### Accessibility validation

- Add or update Playwright and axe coverage for every new page, interactive state, or accommodation.
- Test desktop and phone layouts, open menus/dialogs, expanded accordions, light/dark/high-contrast modes, and large text where relevant.
- Do not suppress axe rules, exclude failing content, or broaden test skips to make a change pass. Fix the underlying issue or document why a reported result is a false positive before discussing it with the user.
- For substantial interaction changes, also check the flow with a screen reader such as VoiceOver; axe alone does not prove accessibility.

## SEO and discoverability requirements

- Keep `/` prerendered through `react-router.config.ts`; important content and metadata must exist in `build/client/index.html` before hydration.
- Every page needs a unique, descriptive title and meta description, one canonical URL, and a logical heading hierarchy.
- Maintain Open Graph and Twitter metadata in `app/routes/home.tsx` and canonical/icon/manifest links in `app/root.tsx`.
- Use absolute `https://osavelieva.github.io` URLs for canonical and social metadata.
- Keep the document language, descriptive link text, and meaningful image alternative text accurate. Decorative images remain empty-alt or ARIA-hidden.
- New public routes must be added to React Router's `prerender` list and must work as direct static URLs on GitHub Pages.
- Do not rely on client-only rendering for essential CV content, navigation, or metadata.
- Avoid broken links, unexpected redirects, duplicate `h1` elements, and metadata copied unchanged to unrelated pages.
- After SEO changes, inspect the built HTML and verify status codes, metadata, canonical URLs, and downloadable assets.

## Testing and definition of done

Before considering a change complete, run as applicable:

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run test:e2e
npm audit
git --no-pager diff --check
```

- UI changes require browser coverage and light/dark visual checks.
- Accessibility changes require the full axe suite and keyboard verification.
- Content changes require checking both the rendered page and downloadable PDF.
- Do not claim a command passed unless it was actually run and observed passing.
- Report any unrun validation or pre-existing unrelated failure clearly.

## GitHub branch and pull request process

1. Start from an up-to-date `main` and create a focused feature branch. Use names such as `feat/cv-timeline`, `fix/accordion-focus`, or `docs/project-conventions`.
2. Do not commit directly to `main`. Keep unrelated refactors and generated output out of the branch.
3. Do not commit, push, or merge on the user's behalf unless the user explicitly requests it.
4. Before opening a PR, run the required validation and update tests and documentation with the behavior they cover.
5. Open the PR against `main` with:
   - A concise summary of the change and user-facing impact.
   - Screenshots for visible UI changes, including light/dark and mobile when relevant.
   - Accessibility and SEO considerations.
   - The exact validation commands and their results.
6. Do not merge until GitHub checks are green and requested reviews are resolved. Fix failures in the branch rather than bypassing checks.
7. Use the repository's normal review and merge process; do not force-push over someone else's work or merge with unresolved conversations.
8. Merging to `main` triggers the production build, Playwright/axe tests, and GitHub Pages deployment. Confirm the deployment succeeds after merging.

### Prefilled PR links

When the user asks for a PR link, provide a prefilled GitHub compare URL for the current feature branch:

```text
https://github.com/osavelieva/osavelieva.github.io/compare/main...<branch>?quick_pull=1&title=<url-encoded-title>&body=<url-encoded-body>
```

- Base the title and description on the actual branch diff. Use a concise, descriptive title such as `feat: add accessible CV timeline`.
- Prefill the body with **Summary**, **Accessibility and SEO**, and **Validation** sections. Include user-facing impact, relevant screenshots or screenshot notes, and the exact commands with their observed results.
- URL-encode the title and body, including spaces, newlines, ampersands, and Markdown punctuation. Do not put unencoded multiline text in the URL.
- Do not invent validation results, screenshots, or changes. If the branch has not been pushed, tell the user it must be pushed before GitHub can show its commits; do not push without permission.

## GitHub Pages and domain

- `.github/workflows/deploy.yml` builds and tests pull requests, but deploys only from `main`.
- `public/.nojekyll` must remain in the artifact.
- The canonical hostname is `osavelieva.github.io`; leave **Settings → Pages → Custom domain** empty unless a custom domain is deliberately configured.
- Never point the site to an expired domain. Investigate unexpected custom-domain redirects in both Pages settings and any future `CNAME` file.
