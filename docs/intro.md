---
slug: /intro
sidebar_position: 1
title: Welcome
---

# GEOnBI User Guide

GEOnBI is a collaborative web GIS. Upload your spatial data, connect to existing map services, style and annotate layers, view them in 2D and 3D, and share the result with your team, the public, or another website.

## How GEOnBI is organized

```text
Organization (tenant)
└── Project
    └── Workspace
        └── Map ── layers, annotations, legend, 3D views
```

- An **organization** (tenant) is your company or team's space. It has its own members, branding, and settings.
- A **project** groups related work, for example a client or a programme.
- A **workspace** sits inside a project and holds maps and their data sources.
- A **map** is what you edit and share.

People get access at any of these levels, and access is **inherited downward**. For example, someone added to a project can see that project's workspaces and maps. See [Map access](./sharing/map-access.md).

## Where to start

1. [Sign in](./getting-started/sign-in.md), or [accept an invitation](./getting-started/invitations.md).
2. Take the [dashboard tour](./getting-started/dashboard-tour.md).
3. [Create a map](./organizing/maps.md) and [upload data](./map-editor/uploading-data.md).
4. [Share it](./sharing/map-access.md).

:::tip Looking for developer docs?
To embed maps in your own site with code, see the [GEOnBI Developer Portal](https://geonbi-dev.github.io/developerdocs/).
:::
