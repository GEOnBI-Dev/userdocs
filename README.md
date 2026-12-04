<div align="center">

<img src="static/img/logo.svg" alt="GEOnBI" width="96" />

# GEOnBI User Guide

**End-user documentation for GEOnBI**, the collaborative web GIS for creating, styling, exploring and sharing maps in 2D and 3D.

[**📖 Read the guide**](https://geonbi-dev.github.io/userdocs/) ·
[Developer Portal](https://geonbi-dev.github.io/developerdocs/) ·
[Report an issue](https://github.com/GEOnBI-Dev/userdocs/issues)

</div>

---

## About GEOnBI

GEOnBI lets you upload spatial data, connect to existing map services, style and annotate layers, view them in 2D and 3D, and share the result with your team, the public, or another website.

Work is organized in four levels. Access granted at one level carries down to everything below it.

```text
Organization (tenant)
└── Project
    └── Workspace
        └── Map ── layers, annotations, legend, 3D views
```

- **Organization**: your company or team's space, with its own members, branding and settings.
- **Project**: groups related work, such as a client or a programme.
- **Workspace**: sits inside a project and holds maps and their data sources.
- **Map**: what you edit and share.

## What the guide covers

### 🚀 Getting started
How to [sign in](docs/getting-started/sign-in.md), [accept an invitation](docs/getting-started/invitations.md) to an organization, and find your way around the [dashboard](docs/getting-started/dashboard-tour.md).

### 🗂️ Organizing your work
Creating and managing [projects](docs/organizing/projects.md), [workspaces](docs/organizing/workspaces.md) and [maps](docs/organizing/maps.md).

### 🗺️ Map editor
Everything you do inside a map:
- **Bring in data**: [upload files](docs/map-editor/uploading-data.md), [georeference images](docs/map-editor/georeferencing.md), or connect [external sources](docs/map-editor/external-sources.md) such as WMS and WFS.
- **Make it readable**: [style layers and build the legend](docs/map-editor/styling-and-legend.md), choose a [basemap](docs/map-editor/basemaps.md), and add [annotations](docs/map-editor/annotations.md).
- **Explore and analyze**: [measure distances and areas, and leave comments](docs/map-editor/measure-and-comments.md), browse and edit [attribute data](docs/map-editor/attribute-data.md).
- **Go beyond 2D**: view [3D scenes and point clouds](docs/map-editor/3d-and-point-clouds.md) and [360° panoramas](docs/map-editor/panoramas-360.md).
- **Stay safe**: [undo, redo and version history](docs/map-editor/undo-redo.md).

### 👥 Collaboration & sharing
Editing a map [together in real time](docs/sharing/collaboration.md), controlling who can see or edit it with [roles](docs/sharing/map-access.md), sending [share links](docs/sharing/share-links.md), and [embedding](docs/sharing/embedding.md) a map in another website.

### 👤 Your account
Updating your [profile](docs/account/profile.md) and choosing which [notifications](docs/account/notifications.md) you receive.

### 🏢 Administration
For organization admins: [organization settings and branding](docs/admin/tenant-settings.md), [members and invitations](docs/admin/members-and-invitations.md), [departments](docs/admin/departments.md), and [API keys](docs/admin/api-keys.md).

### ❓ [FAQ](docs/faq.md)
Answers to common questions.

## Where to start

1. [Sign in](docs/getting-started/sign-in.md), or [accept an invitation](docs/getting-started/invitations.md).
2. Take the [dashboard tour](docs/getting-started/dashboard-tour.md).
3. [Create a map](docs/organizing/maps.md) and [upload data](docs/map-editor/uploading-data.md).
4. [Share it](docs/sharing/map-access.md).

> Building with code? Embedding, the SDK and API usage are covered in the [GEOnBI Developer Portal](https://geonbi-dev.github.io/developerdocs/).
# userdocs
