---
sidebar_position: 11
title: 3D & point clouds
---

# 3D, floor plans & point clouds

These features are available on **3D** maps. Switch a map to 3D in **Map settings → Map Configuration**. A 3D map can only
go back to 2D after its 3D layers are removed.

## Add 3D content

Open **Add layer → 3D** (**Add 3D Layer**):

| Source | What you provide |
|---|---|
| **LiDAR point cloud**: upload | A `.las`, `.laz`, `.copc.laz` or `.e57` file |
| **LiDAR point cloud**: link | A **Point Cloud URL**, with an optional username and password |
| **Floor Plan** | GeoJSON walls per floor (see below) |
| **I3S SceneServer** / **3D Tiles** | Connected as [external sources](./external-sources.md) |
| **CMS 3D** | A CMS Publisher URL and credentials, if your organization uses one |

3D sources can be shared at the organization, project, workspace or map level and reused across maps.

## Point clouds

1. Choose the file (or URL) and give the layer a name.
2. Confirm the **Coordinate system**. It is auto-detected from the file when possible. If you choose one yourself, your
   choice wins.
3. Large files are prepared on the server: **Analyzing data → Processing data → Ready**. The upload page shows progress and
   an estimated time. Very large scans are fine, because they are processed in pieces.

:::tip Already-optimized clouds
A link to a cloud-optimized point cloud (`.copc.laz`) is streamed straight from where it is hosted, with no processing and no
copy. The server must allow cross-origin range requests (CORS).
:::

### The point cloud viewer

Open a point-cloud layer in the full 3D viewer to:

- **color** points by RGB, elevation, intensity or classification,
- change point size, the **Point budget** (detail vs. speed), **Field of view**, **Background** and Eye-Dome Lighting,
- **filter** and **clip** the cloud by classification, elevation or area,
- **measure**: point, distance, area, angle, circle, height and azimuth,
- keep the 3D camera and the 2D map in sync with the coverage widget.

Viewer settings are remembered per layer and stay in sync between the docked and full-screen views.

{/* TODO: screenshot of the point cloud viewer */}

## Floor plans

Build simple indoor 3D models with **Add Floor**:

| Field | Meaning |
|---|---|
| **Floor Name** / **Floor Number** | How the floor is labelled and ordered |
| **Walls GeoJSON** (required) | Wall lines for this floor |
| **Text Labels GeoJSON** (optional) | Room names and other labels |
| **Base Height (m)** | Height of the floor above the ground |
| **Wall Height (m)**, **Wall Thickness (m)**, **Wall Color** | How the walls are drawn |

Stack several floors to model a building.

## CMS 3D views

With a CMS 3D source, the 3D pane can show a **camera** view and a **3D** view side by side, measure, and pop out into its
own window.

## Sun shadows

For floor plans and extruded shapes, turn on **Enable shadows** and drag **Time of day** to see how the sun's shadows move.
Shadows apply to extruded shapes, not to Esri scene meshes.
