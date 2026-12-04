---
sidebar_position: 8
title: External sources
---

# Connecting external sources

Show data that lives on another server without copying it into GEOnBI. The layer stays live, so changes at the source
appear on your map. You need the **Manage external layers** permission.

## Supported services

| Service | What to paste | Notes |
|---|---|---|
| **WMS** | The service URL | Pick one or more layers from the service's capabilities |
| **WFS** | The service URL | Vector features from an OGC feature service |
| **Esri ArcGIS** | A REST URL: **Service Root**, **Single Layer**, **Tile Service** or **Image Service** | Use **Auto-detect** to work out the type |
| **Esri Scene Service (I3S)** | `…/SceneServer/layers/<n>` | 3D buildings and meshes, shown on 3D maps |
| **3D Tiles** | A `tileset.json` URL | 3D maps |
| **Files** | A URL to a **PMTiles** or **GeoParquet** file | Cloud-hosted files, streamed directly |
| **Remote point clouds** | A URL to a `.laz` / `.las` / COPC / `ept.json` file | See [3D & point clouds](./3d-and-point-clouds.md) |

## Connect a service

1. In the map editor, open **Add layer → Connect source** and choose **New Connection**.
2. Choose the **Service type** and paste the **Service URL**, then click **Validate**. GEOnBI reads the service information.
3. If the service is secured, enter a **Username/Password** or an **Access Token**. These are optional.
4. Choose the layers to add (**Select layers**), give each a **Layer name**, then click **Connect Selected**.

{/* TODO: screenshot of Connect External Layer */}

## Reuse a connection

A connection can be saved at the **workspace** level so other maps can reuse it, or for **this map** only. Under
**Existing Sources**, connections are grouped as **This Map**, **Workspace Layers**, **Project Layers** and
**Tenant Layers**. Add one with **Add to Map** without typing the URL again.

External layers have their own properties panel and data table. Vector services can be styled. Image and tile services
are shown as the server delivers them.

## Troubleshooting

- **Nothing loads:** check that the URL opens in your browser and that the service allows access from GEOnBI.
- **Layer list is empty:** the service may need credentials, or the URL may point to the wrong level. Use the service
  root, for example `…/MapServer` or `…/SceneServer/layers/0`.
