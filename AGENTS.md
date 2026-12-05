# Agent Guide

This repository is ai.itkamianets.com, the documentation site of the **IT Kamianets AI Framework**
(AI ITKP): its packages, constructors, agents and docs. It is an Angular 22 site that consumes base conventions,
AI guidance, and reusable defaults from the npm package `@wawjs/ngx-default`.

Treat this project as a prerender-first business website. The app owns its pages, routes, layouts,
business content, company profile, and static assets. Reusable default feature
APIs must be imported from `@wawjs/ngx-default`.

## Quick Reference

- Stack: Angular 22, TypeScript 6, Angular SSR/prerender, Tailwind CSS, SCSS
- Package manager: `npm`
- Main goal: fast, clean, SEO-friendly framework documentation
- Primary output: prerendered static site from `dist/app/browser`
- Local app source: `src/`
- App-owned company profile: `src/data/company/company.json`, `src/app/feature/company/` and
  `src/app/feature/bootstrap/`
- Catalog and docs data: `src/data/catalog/` (packages, constructors, agents) and `src/data/docs/docs.json`
- Reusable package: `@wawjs/ngx-default`
- Package guidance: `node_modules/@wawjs/ngx-default/ai/` (in the source workspace only:
  `projects/ngx-default/ai/`)
- Build: `npm run build` (catalog validation, `packages.md` generation, production prerender build,
  then `tools/seo/generate-static-seo.mjs`); there are no tests

## This Site

- The framework is a set of Node.js npm packages (`ai-*`, scope `@itkamianets`), one repository each in
  the IT-Kamianets GitHub organization. This repository only documents them; it contains no package code.
- Layers, from generic to specific: schemas (`ai-*-schema`), core (`ai-core`), providers
  (`ai-<provider>`), integrations (`ai-<service>`), constructors (`ai-constructor-*` starter
  repositories), agent packages (`<agent>-*`, outside the catalog). openUnity is the first agent.
- Edit the catalog JSON, not generated output: `src/assets/packages.md` is written by
  `tools/catalog/generate-packages-md.mjs` on every build, `src/assets/agents.json` (served at
  `/agents.json`, read by the desktop host, `@wawjs/ai-host`, to install agents) by
  `tools/catalog/generate-agents-json.mjs` from the agents that have a `server` entry, and
  `tools/catalog/validate-catalog.mjs` checks names, links and dependencies.
- English strings are the translation keys; Ukrainian (the default language) lives in `src/i18n/ua.json`.
  Every new visible string needs its Ukrainian entry.
- SEO metadata (`company.json` `pageSeo`, `index.html`) is Ukrainian only.
- Never use the em dash anywhere on the site, in any language; the validator fails the build on one.
- Sister site: 3d.itkamianets.com (IT Kamianets 3D Engine) uses the same structure.

## Package Guidance

After reading this file, load the package guidance from:

```text
node_modules/@wawjs/ngx-default/ai/
```

The package is scoped. Use `node_modules/@wawjs/ngx-default`, not
`node_modules/wawjs/ngx-default`.

In the source workspace only, read and edit `projects/ngx-default/ai/` instead; the `node_modules`
copy is the last published version.

Start with `node_modules/@wawjs/ngx-default/ai/onboarding.md`, then open only the guides needed for
the task:

- `node_modules/@wawjs/ngx-default/ai/architecture.md`
- `node_modules/@wawjs/ngx-default/ai/code-style.md`
- `node_modules/@wawjs/ngx-default/ai/content-pages.md`
- `node_modules/@wawjs/ngx-default/ai/seo.md`
- `node_modules/@wawjs/ngx-default/ai/media.md`
- `node_modules/@wawjs/ngx-default/ai/tooling.md`
- `node_modules/@wawjs/ngx-default/ai/task-execution.md`
- `node_modules/@wawjs/ngx-default/ai/decisions/index.md`

Read the decisions index when a task changes a long-lived convention, resolves an ambiguity likely
to recur, or affects package-facing behavior.

## Companion `@wawjs/*` Package Guidance

Installed `@wawjs/*` packages may provide a package-level `AI.md` file at:

```text
node_modules/@wawjs/<package>/AI.md
```

Before adding or changing code that uses one of these companion packages, read that package's
`AI.md` first.

Current companion package guides include:

- `node_modules/@wawjs/ngx-core/AI.md`
- `node_modules/@wawjs/ngx-translate/AI.md`
- `node_modules/@wawjs/ngx-ui/AI.md`

## Universal Rules

- Treat this repo as a marketing website first, not as a complex application shell.
- Prefer simple, static, content-first pages over heavy abstractions.
- Preserve prerender compatibility by default.
- Keep changes small, clear, and easy to review.
- Prefer Tailwind for layout, spacing, typography, sizing, responsive behavior, and utility styling.
- Use local page content/config over new services unless reuse is real and repeated.
- Do not introduce CMS, API fetching, dashboards, or heavy state management unless explicitly
  requested.

## Default Technical Stance

Use these as defaults unless the local code or the task gives a concrete reason to do otherwise:

- Angular 22 modern patterns only.
- Standalone components are the default. Do not add NgModules for new work.
- Do not set `changeDetection: ChangeDetectionStrategy.OnPush`; OnPush is the Angular 22 default.
- Use `ChangeDetectionStrategy.Eager` only when eager change detection is explicitly required.
- Use `@Service()` for plain root singleton services. Keep `@Injectable()` for guards or deeper DI configuration.
- Use signals for local UI state and derived state.
- Use Angular Signal Forms (`@angular/forms/signals`) for all form work; do not add Reactive or template-driven forms.
- Prefer native control flow (`@if`, `@for`, `@switch`) in templates.
- Use Angular 22 template spread and short arrow functions only for small local UI glue. Keep filtering, sorting, async work, and workflow decisions in TypeScript.
- Use grouped `@case` blocks and `@default never;` when switching over a closed union type.
- Use Angular bindings instead of manual DOM work.
- Use `NgOptimizedImage` for static images when feasible.
- Keep browser-only code guarded so prerender remains safe.
- Prefer `ngxResource()` from `@wawjs/ngx-core` for persisted or generic signal-based async reads. Keep direct imperative async code for startup restore, migrations, and startup fallback flows.
- Prefer `ThemeService` from `@wawjs/ngx-ui` for theme mode, density, radius, and persistence instead of adding duplicate browser storage or document attribute logic.

## Template Bootstrap Reminder

This repo is a template. When a user asks to "change SEO", "rebrand the site", "prepare the
template", or similar, do not stop at route meta only.

At minimum, inspect these surfaces and update the ones that still contain template values:

- `src/data/company/company.json` for shared company name, title, description, image, and `siteUrl`
  (it may also carry an optional `defaultSeo` override)
- `src/app/feature/company/company.data.ts`, which derives the SEO defaults
  (`companyProfile.defaultSeo`) from that JSON
- `src/app/app.config.ts` for global metadata defaults that consume company data
- `src/app/app.routes.ts` for per-page `data.meta` overrides
- `src/index.html` for seed title/meta/canonical/social tags that should match the real project
- `src/assets/` for replaceable brand assets such as `logo.png` and `favicon.png`
- root `CNAME` for the production domain (absent in the template; created at bootstrap)
- `src/environments/environment.prod.ts` for `companyId` and any public runtime defaults that still
  point to template/demo values

Also check visible content so headings, hero copy, contacts, and CTA text stay aligned with the SEO
metadata.
