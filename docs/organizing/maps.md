---
sidebar_position: 3
title: Maps
---

# Maps

## Create a map

1. Open a workspace and click **Create Map**. The **Create New Map** dialog opens. Fields marked with **\*** are required.
2. Fill in the details:

   | Field | Notes |
   |---|---|
   | **Name \*** | Give it a clear, unique name. Cannot be only spaces. |
   | **Description \*** | Required. Cannot be only spaces. |
   | **Access** | **Draft** (the default), **Public** or **Private**. See [Map privacy](#map-privacy). |
   | **Map type** | **2D** or **3D**. If your organization only allows 2D maps, the 3D option says *3D maps are disabled by tenant settings*. Ask your organization admin to turn it on. |

3. Set where the map starts:
   - Type a place in **Search for a location...** and pick a result. Latitude and longitude are filled in for you, or
   - enter **Latitude** (range −90 to 90) and **Longitude** (range −180 to 180) yourself. Only numbers are accepted. Values outside the range are corrected to the nearest limit, so 100 becomes 90.
   - Set the **Default Zoom Level** between 1 and 20.
4. Optional: to limit the area people can pan to, choose **Custom area** and enter **Minimum Latitude (South)**, **Maximum Latitude (North)**, **Minimum Longitude (West)** and **Maximum Longitude (East)**.
5. Click **Create Map**. The button stays disabled until every required field is valid. The map opens in the [map editor](../map-editor/overview.md).

**Cancel** closes the dialog without creating anything and clears the form. If the map cannot be created, an error message appears and the dialog stays open so you can try again.

## Map privacy

Each map has one of three access levels:

- **Draft**: the default for new maps, while you are still working on it.
- **Private**: only people with access can open it.
- **Public**.

To change it, use **Edit map**. A map must be **Public** before you can turn on [link sharing](../sharing/share-links.md). [Embeds](../sharing/embedding.md) work on private maps too, because they need an [API key](../admin/api-keys.md).

## Find and open maps

- **Maps**: every map you can access.
- **Recents**: maps you opened recently. Cards show the zoom range (for example *z10-18*) and the description.
- **Workspace page**: the maps in that workspace, with a **Sort** menu.

Each card shows the map type (**2D** or **3D**) and the description. All three pages support search and grid/list view. See [Finding things in lists](../getting-started/dashboard-tour.md#finding-things-in-lists).

To open a map in the editor, click its card, or choose **⋯ → Open**. If a map no longer exists or you have no access, you see a *not found* message.

## Map settings

Open a map's actions menu (**⋯**) on **Maps** or on its workspace page and choose **Edit**. The **Map Settings** dialog is split into sections. **Each section has its own Save Settings button** and saves only that section. If you close the dialog with **Esc**, unsaved changes are discarded.

| Section | What you can change |
|---|---|
| **Map Information** | Name and description. Saving shows *Map information saved successfully!* |
| **Map Type** | Switch between **2D** and **3D**, if your organization allows 3D. Saving shows *Map type changed to 3D.* |
| **Map Configuration** | The map's centre, zoom and boundary constraints |
| **Measurements and Coordinate Systems** | Default measure unit, for example meters or **Feet (ft)**, and reference EPSG |
| **Feature Selection** | **Maximum selected features**, at least 1. Turn on **No limit** to remove the cap. |
| **Undo/Redo History** | **Actions remembered**: a whole number from 1 to 100 (default 10). Other values show *Please enter a number between 1 and 100*. See [Undo & redo](../map-editor/undo-redo.md). |
| **Legend** | Show the legend on the map, its position, and whether it starts expanded. See [Styling & legend](../map-editor/styling-and-legend.md). |
| **Members** | Who has access to this map. See [Map access](../sharing/map-access.md). |

## Delete a map

1. Go to **Maps** (grid or list) or **Recents** and open the map's actions menu (**⋯**, or **Map actions** on Recents). Choose **Delete**.
2. The **Delete map?** dialog names the map and warns that *This action cannot be undone.*
3. Click **Delete** to confirm, or **Cancel** to keep the map.

The map actions menu on a workspace page only offers **Edit**. To delete, use **Maps** or **Recents**.
