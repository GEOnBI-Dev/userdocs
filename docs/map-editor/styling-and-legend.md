---
sidebar_position: 4
title: Styling & legend
---

# Styling layers & the legend

Click a layer in the layers panel to open its **Layer Properties**. Changes apply right away and everyone viewing the map
sees them.

{/* TODO: screenshot of Layer Properties with category styling */}

## Simple styles

| Geometry | Options |
|---|---|
| **Points** | Simple circle, or a **marker icon** with size, rotation, **anchor position** and an optional **background shape** |
| **Lines** | Stroke color, width, opacity and **line style** (solid, dashed, …) |
| **Polygons** | **Fill color** and **fill opacity**, **fill mode**, outline color and width |

Every layer also has an overall **opacity** and a **zoom range**: the zoom levels at which it is visible.

### Marker icons

Pick icons from:

- the built-in symbol libraries, including a **Military** symbol set,
- your organization's own **marker library**, which administrators manage in **Tenant management → Markers**.

## Styling by attribute

Color or size features by a value in their data:

- **Categories** (**Color by Property**): one color per value, for example land-use type. Palettes such as *Tableau10* are
  built in, and every color can be changed.
- **Ranges**: graduated colors or sizes for numbers, for example population.
- **Multiple rules**: combine rules on several attributes. Each rule picks an **Attribute** and the visual channel it
  **drives**, for example color by type and size by area. Features that no rule matches use the **Fallback** style.

### Zoom-based styling

Make a property change with zoom level. For example, points can grow as you zoom in, or lines can get thicker. Toggle the
zoom control next to a property and add stops.

## Labels

Turn on **Show Labels** to write attribute values on the map:

- **Label Fields**: one or more attributes, joined by a **Separator**,
- **Font Family**, **Font Weight** and **Font Color**,
- a live **Preview**.

## 3D extrusion (3D maps)

On a 3D map, every geometry type can be extruded:

| Geometry | Becomes | Settings |
|---|---|---|
| Polygons | Blocks and buildings | **Total height** as a **Fixed value** or **From property**, **Base offset**, **Floors** with floor height (m) |
| Lines | Walls | Height and **Wall width** |
| Points | 3D shapes: **Cube**, **Cylinder** or **Prism** | Height and **Diameter (3D)** |

:::tip Instant 3D city
Extrude a building-footprint layer **From property** using a `height` column (or `levels` × floor height) to turn it into
3D buildings in seconds.
:::

## Fields

The **Fields** section controls which attributes appear in popups and the data table, and in what order. You can also add
**Custom Fields**.

## Legend

The legend is built automatically from your layer styles. It also includes connected Esri and WMS layers, when the service
provides a legend.

- Turn it on or off, choose its position, and choose whether it starts expanded, in **Map settings → Legend**.
- Choose which layers appear in it.
- The legend also appears on shared links and embedded maps.
