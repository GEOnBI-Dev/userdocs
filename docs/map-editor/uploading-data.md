---
sidebar_position: 2
title: Uploading data
---

# Uploading data

Add your own files to a map from **Add layer → Upload**. GEOnBI scans each file, reads its coordinate system and
geometry, asks you to confirm anything it isn't sure about, and turns it into a fast, styleable layer.

## Supported formats

| Type | Formats | Notes |
|---|---|---|
| Vector | GeoJSON (`.geojson`, `.json`) | Mixed geometry types can be split into one layer per type |
| | Shapefile (`.zip` or `.shp`) | Zip the `.shp`, `.shx`, `.dbf` and `.prj` together |
| | GeoPackage (`.gpkg`) | Every table in the file is imported as its own layer |
| | KML (`.kml`), GML (`.gml`) | |
| | CSV (`.csv`) | Points from **X/Y** columns, or shapes from a **WKT** column |
| Raster | GeoTIFF (`.tif`, `.tiff`) | |
| Images to georeference | `.png`, `.jpg`/`.jpeg`, `.webp`, `.pdf` | Placed on the map with the [georeferencer](./georeferencing.md) |
| 360° panoramas | `.zip` with a CSV of positions plus the images | See [360° panoramas](./panoramas-360.md) |
| Point clouds | `.las`, `.laz`, `.copc.laz`, `.e57` | Added from **Add layer → 3D**. See [3D & point clouds](./3d-and-point-clouds.md). |

## Upload a file

1. In the map editor, open **Add layer → Upload**.
2. Drag files in or browse for them. You can also paste a URL to a file.
3. Give the layer a name and an optional description.
4. Large uploads show progress and can be **paused, resumed, or cancelled**. An interrupted upload resumes where it stopped.
5. GEOnBI analyses the file and may ask you to confirm details (see below).
6. When processing finishes, the layer appears on the map and you get a [notification](../account/notifications.md).

{/* TODO: screenshot of the upload panel with progress */}

### What the progress steps mean

| Step | What is happening |
|---|---|
| **Uploading** | The file is being sent in chunks. You can pause and resume. |
| **Scanning file…** | Every file is checked for security threats before it is processed. |
| **Analyzing data…** | GEOnBI reads the coordinate system, geometry types and columns. |
| **Waiting for coordinate and geometry confirmation…** | Your input is needed (see below). |
| **Processing data… → Saving… → Ready** | The data is imported and the layer is ready. |

You can keep working or close the page while a file is processing.

## Confirming geometry and coordinates

{/* TODO: screenshot of the coordinate & geometry confirmation dialog */}

- **Coordinate system (EPSG).** The detected EPSG code is pre-selected. If the file doesn't say which one it uses, or the
  guess is wrong, search the list by code or name. GEOnBI checks the data against the EPSG code's area of use and warns
  you when the coordinates don't fit.
- **CSV / tables.** Choose how geometry is built:
  - **X / Y columns**: pick the column for **X (longitude or easting)** and **Y (latitude or northing)**.
  - **WKT column**: pick a column that holds Well-Known Text geometry.
- **Mixed geometry types.** If a file contains points, lines and polygons together, choose which of **Points**, **Lines**,
  **Polygons** and **Other geometries** to import. Each type becomes its own layer.
- **Multi-layer files** (for example a GeoPackage with several tables) import each table as a layer.

:::tip Data in the wrong place?
A layer that lands near latitude 0, longitude 0 (off the coast of Africa) almost always has the wrong coordinate system.
Projected coordinates were read as degrees. Re-upload it and pick the correct EPSG code.
:::

## Reusing data you already uploaded

Uploaded data is stored as a **source** that can be shown on many maps, each with its own style. The **Add layer**
panel lists existing sources grouped as **Map Layers**, **Workspace Layers** and **Project Layers**:

- **Search** by name and **sort** by name, feature count or upload date.
- Check the boundary badge: if the map has a boundary, each layer shows whether it is **inside the map area**,
  **extends outside** it, or is **outside** it.
- Click **Add to Map**.

## Georeferencing images

A plain image or PDF, such as a scanned site plan, has no location yet. Upload it, then place it with the
side-by-side georeferencer. See [Georeferencing images](./georeferencing.md).
