---
sidebar_position: 10
title: Basemaps
---

# Basemaps

The basemap is the background under your layers.

- Switch basemaps from the basemap control on the map.
- GEOnBI includes standard raster basemaps and vector basemaps (OpenFreeMap styles). Your organization may add its own.
- You can attach basemaps to a map so collaborators see the same choice.

Changing a map's basemap needs the **Manage basemaps** permission.

## Basemap types

| Type | Source | Good for |
|---|---|---|
| **Raster tiles** | A tile URL template, for example `https://…/{z}/{x}/{y}.png` | Satellite imagery, scanned maps, any XYZ/TMS service |
| **Vector style** | A style JSON URL | Crisp, fast vector basemaps such as OpenFreeMap styles |

## Add a custom basemap

Administrators create basemaps with **Add New Basemap**:

| Section | Fields |
|---|---|
| **Basemap Information** | Name and description |
| **Basemap Type** / **Tile Source** | Tile URL or style JSON URL, plus an access token if the provider needs one |
| **Default Opacity** | How transparent the basemap is by default |
| **Constraints** | **Max Native Zoom**: the highest zoom the provider serves. GEOnBI enlarges tiles beyond it instead of showing blanks. |
| **Boundary Constraints** | The area the basemap covers |

A live preview shows the basemap before you save. Organization-wide basemaps are listed under **Organization Basemaps** in
the tenant settings.
