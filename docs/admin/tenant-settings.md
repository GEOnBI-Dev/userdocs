---
sidebar_position: 1
title: Organization settings & branding
---

# Organization settings & branding

Organization (tenant) administrators manage these in **Administration → Tenant settings** and **Tenant management**.

## Branding

- **Tenant Information**: name and logo (with **Adjust Logo** to crop and position it)
- **Brand colors** and **color scheme**
- **Font size** for the whole app
- **Email templates**: the wording of invitation and notification emails, sent in your organization's name
- **Thumbnail** images for projects, workspaces, and maps

## White-label address

Your organization can be served on its own subdomain (for example `yourcompany.<geonbi host>`) with your branding. Contact your GEOnBI provider to set the subdomain up.

## Map options

- Which **map types** (2D / 3D) members can create
- **Organization Basemaps**: basemaps every map in the organization can use, including a custom OpenFreeMap server

## Tenant management tabs

**Tenant management** groups the organization-wide settings into tabs:

| Tab | What it's for |
|---|---|
| **General** | Tenant information and branding |
| **Map** | Defaults for new maps: allowed **Map Engine** (2D / 3D), **Map Configuration** (zoom range), **Boundary Constraints**, **Measurements and Coordinate Systems** |
| **Layer** | Every layer uploaded in the organization, with **Upload Sessions** and their status. Useful for finding datasets and troubleshooting failed imports. |
| **Markers** | The organization's marker icon library, available in every map's icon picker |
| **Members** | Members, roles, invitations and **Bulk Add Members**. See [Members & invitations](./members-and-invitations.md). |
| **Permissions** | **Permission Groups** and **Member Group Access** (see below) |
| **API Keys** | Keys that let websites embed your maps. See [API keys](./api-keys.md). |
| **Email Template** | The wording of emails sent to your members |

## Permission groups

Permission groups control what members may do across the whole organization: viewing, creating, editing and deleting
**projects**, **workspaces**, **maps** and **groups**, inviting and removing members, changing roles, managing workspace members,
and viewing or editing tenant settings and email templates.

1. Under **Permission Groups**, create a group and tick its permissions.
2. Under **Member Group Access**, assign groups to members.

{/* TODO: add screenshots of the tenant management tabs */}
