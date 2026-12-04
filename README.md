<div align="center">

<img src="static/img/logo.svg" alt="GEOnBI" width="96" />

# GEOnBI User Guide

**End-user documentation for GEOnBI**, the collaborative web GIS for creating, styling, exploring and sharing maps in 2D and 3D.

[![Deploy](https://github.com/GEOnBI-Dev/userdocs/actions/workflows/deploy.yml/badge.svg)](https://github.com/GEOnBI-Dev/userdocs/actions/workflows/deploy.yml)
[![Built with Docusaurus](https://img.shields.io/badge/built%20with-Docusaurus-3ECC5F?logo=docusaurus&logoColor=white)](https://docusaurus.io/)

[**📖 Read the guide**](https://geonbi-dev.github.io/userdocs/) ·
[Developer Portal](https://geonbi-dev.github.io/developerdocs/) ·
[Report an issue](https://github.com/GEOnBI-Dev/userdocs/issues)

</div>

---

## What's inside

| Section | Pages |
|---|---|
| 🚀 **Getting started** | [Sign in & account access](docs/getting-started/sign-in.md) · [Accepting an invitation](docs/getting-started/invitations.md) · [Dashboard tour](docs/getting-started/dashboard-tour.md) |
| 🗂️ **Organizing your work** | [Projects](docs/organizing/projects.md) · [Workspaces](docs/organizing/workspaces.md) · [Maps](docs/organizing/maps.md) |
| 🗺️ **Map editor** | [Overview](docs/map-editor/overview.md) · [Uploading data](docs/map-editor/uploading-data.md) · [Georeferencing](docs/map-editor/georeferencing.md) · [External sources](docs/map-editor/external-sources.md) · [Styling & legend](docs/map-editor/styling-and-legend.md) · [Annotations](docs/map-editor/annotations.md) · [Measuring & comments](docs/map-editor/measure-and-comments.md) · [Attribute data](docs/map-editor/attribute-data.md) · [Undo, redo & history](docs/map-editor/undo-redo.md) · [Basemaps](docs/map-editor/basemaps.md) · [3D & point clouds](docs/map-editor/3d-and-point-clouds.md) · [360° panoramas](docs/map-editor/panoramas-360.md) |
| 👥 **Collaboration & sharing** | [Real-time collaboration](docs/sharing/collaboration.md) · [Map access & roles](docs/sharing/map-access.md) · [Share links](docs/sharing/share-links.md) · [Embedding](docs/sharing/embedding.md) |
| 👤 **Your account** | [Profile](docs/account/profile.md) · [Notifications](docs/account/notifications.md) |
| 🏢 **Administration** | [Organization settings](docs/admin/tenant-settings.md) · [Members & invitations](docs/admin/members-and-invitations.md) · [Departments](docs/admin/departments.md) · [API keys](docs/admin/api-keys.md) |
| ❓ | [FAQ](docs/faq.md) |

## Project structure

```
docs/                 Markdown pages (one folder per sidebar section)
src/pages/index.tsx   Landing page (hero + feature cards)
src/css/custom.css    Brand colors
static/img/           Logo, favicon and screenshots
sidebars.ts           Sidebar order
docusaurus.config.ts  Site config (URL, navbar, footer, search)
.github/workflows/    ci.yml (PR build check) · deploy.yml (GitHub Pages)
```

## Local development

Requires Node 20+.

```bash
npm ci
npm start        # dev server with hot reload at http://localhost:3000/userdocs/
npm run build    # production build into build/ (fails on broken links)
npm run serve    # serve the production build locally
```

Search (`@easyops-cn/docusaurus-search-local`) only indexes the production build, so use `build` + `serve` to try it.

## Writing docs

- Pages live in `docs/` as Markdown/MDX. The sidebar order is set in `sidebars.ts`.
- To add a page, create `docs/<section>/<page>.md` with `title` front matter and add its id (`<section>/<page>`) to `sidebars.ts`.
- Link to other pages with relative `.md` paths (`../map-editor/annotations.md`) so the build can check them.
- Use admonitions (`:::tip`, `:::warning`, …) for callouts.

## Deploying (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. You can also run it manually from the Actions tab.

One-time setup after creating the GitHub repo:

1. Push this repo to `GEOnBI-Dev/userdocs`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow). The site URL appears in the workflow summary.

PRs run `.github/workflows/ci.yml` (build + typecheck).

**Changing the org, repo name, or using a custom domain:** edit `organizationName` / `projectName` at the top of `docusaurus.config.ts`. For a custom domain, set `url` to the domain, set `baseUrl` to `/`, and add `static/CNAME` containing the domain.

**Private repos:** GitHub Pages on a private repo needs a paid plan (Team/Enterprise). The published site is still **public** unless the org is on Enterprise Cloud with private Pages enabled.

## Content conventions

- Write for end users: describe what to click, using the exact UI labels in **bold**.
- Screenshots go in `static/img/<section>/` and are referenced as `![alt](/img/<section>/file.png)`. Pages mark missing screenshots with `{/* TODO: screenshot … */}`. Find them with `grep -rn "TODO" docs`.
- MDX does not allow HTML comments (`<!-- -->`). Use `{/* … */}` instead.
- Developer topics (API keys, SDK, embed internals) belong in the [Developer Portal](https://github.com/GEOnBI-Dev/developerdocs). Link to it rather than duplicating content.
# userdocs
# userdocs
