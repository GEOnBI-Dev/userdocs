---
sidebar_position: 3
title: Georeferencing images
---

# Georeferencing images

Turn a scanned map, drawing, site plan or PDF into a map layer that sits in the right place.

## Start

1. Upload a `.png`, `.jpg`/`.jpeg`, `.webp` or `.pdf` from **Add layer → Upload**. The new layer stays hidden until it is placed.
2. **PDF only:** choose the **Page** and **Resolution** to render. Optionally turn off the white page fill, which is ideal for
   drawings that you want to lay over a basemap.
3. The georeferencer opens with your image on one side and the map on the other.

{/* TODO: screenshot of the georeferencer with control points */}

## Place control points

1. Click **Add point**, then click a recognizable feature on the image, such as a road junction or a building corner.
2. Click the same feature on the map.
3. Repeat for several points spread across the image. Points bunched in one corner give poor results elsewhere.

Drag any marker to refine it. The overlay and the statistics update live. To enter coordinates in another coordinate
system, choose **Other EPSG…**.

## Choose a transform

| Transform | Minimum points | Use it when |
|---|---|---|
| **Similarity** (4-param) | 2 | The image only needs moving, rotating and uniform scaling |
| **Affine** (6-param) | 3 | The image is also stretched or skewed |
| **Projective** (8-param) | 4 | The image is a photo taken at an angle |
| **Auto** | — | Similarity with 2 points, Affine with 3 or more |

## Check the fit

Open **Fit quality** to see:

- the **residual** error of each point, with residual vectors drawn on the map,
- cross-validation and **coordinate checks**,
- the **transform parameters**: rotation, X/Y scale, shear and whether the image is mirrored.

Set a **target accuracy** in meters to color the results green, amber or red. The dashed area shows where your control
points give good coverage, and accuracy is best inside it.

## Finishing touches

- **Crop** away margins, legends or title blocks.
- **Transparency**: remove a background color so the basemap shows through. Use **Tolerance** to catch near-matching
  colors and **Soft edge** for smooth line edges.
- **Opacity**: compare the image against the basemap while you work.

When you apply, GEOnBI warps the image into a tiled raster layer and shows it on the map.
