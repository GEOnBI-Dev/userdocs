---
sidebar_position: 5
title: Annotations
---

# Annotations

Annotations are drawings you add on top of the map, such as markers, lines, polygons, circles and freehand sketches. Use them to mark up a
site, sketch a plan, or point something out to your team. You need the **Annotations** permission to create them.

## Draw

Pick a tool from the drawing toolbar:

| Tool | How to draw |
|---|---|
| **Marker** | Click once to place an icon |
| **Circle marker** | Click once to place a fixed-size dot |
| **Line** | Click to add vertices. Click the last point again to finish. |
| **Polygon** | Click to add vertices. Click the first point to close the shape. |
| **Rectangle** | Click and drag |
| **Circle** | Click the center, then drag out the radius |
| **Freehand** | Hold and drag to sketch |

Then set its name, description, color and icon in the annotation panel.

{/* TODO: screenshot of the drawing toolbar and annotation panel */}

## Select and edit

- Click an annotation on the map **or** in the annotation panel. The selection stays in sync between the two.
- Use the edit tools:

| Tool | What it does |
|---|---|
| **Select** / **Lasso** | Select one annotation, or draw a lasso around several |
| **Drag** | Move a shape |
| **Change** | Move, add or remove vertices |
| **Rotate** / **Scale** | Turn or resize a shape |
| **Copy** | Duplicate a shape |
| **Split** / **Union** | Cut a shape in two, or merge shapes into one |
| **Simplify** | Reduce the number of vertices |
| **Delete** | Remove a shape |

- Select several annotations to style them all at once.
- On 3D maps, select mode offers **move / scale / rotate**, plus **Scale, Copy, Split, Simplify** in the toolbar. Annotations
  can also be extruded. See [3D extrusion](./styling-and-legend.md#3d-extrusion-3d-maps).

Every edit can be [undone](./undo-redo.md).

## Organize

- **Groups**: bundle related annotations so you can show, hide and style them together.
- **Categories**: classify annotations and color them by category.
- **Filter** the annotation list by type with the filter pills.
- **Custom columns**: add your own fields (**Text**, **Integer**, **Float**, **Boolean**) to the annotation table.

## Turn annotations into data

- **Promote to layer**: turn annotations into a real data layer once they outgrow being sketches. You can then style it and
  reuse it on other maps.
- **Add to layer**: copy an annotation into an existing layer.

Changes are saved automatically and appear live for everyone viewing the map.
