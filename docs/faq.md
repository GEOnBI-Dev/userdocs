---
sidebar_position: 99
title: FAQ
---

# Frequently asked questions

### Why can't I turn on link sharing?
The map is private. Set it to **Public** in **Edit map**, then [create the link](./sharing/share-links.md).

### My upload is stuck or failed.
Large files can take several minutes to process, and you get a [notification](./account/notifications.md) when processing finishes. If the upload itself was interrupted, use **Resume**. If processing fails, check that the file opens in another GIS tool and that it includes a coordinate system. You can also pick one by hand.

### My CSV points appear in the wrong place.
Check that you chose the right **X (longitude)** and **Y (latitude)** columns and the correct EPSG code. Swapped X/Y is the most common cause.

### Why can't I undo further back?
Each map remembers a limited number of steps (default 10). A map admin can raise it to 100 in **Map settings → Undo/Redo History**.

### Someone can see a map I didn't share with them.
They probably have access through the map's workspace, project, or organization. See [Inherited access](./sharing/map-access.md#inherited-access).

### The embedded map says "This map needs an API key".
Replace `YOUR_API_KEY` in the embed code with an API key that includes the map. See [Embed on a website](./sharing/embedding.md).

### The embedded map is blank, or says the key is not allowed on this domain.
The website's address must be in the allowed domains of **both** the embed and the API key, matching exactly (including `www.`). The key must also include the map, or be an All-maps key.

### My data appears near latitude 0, longitude 0 (off the coast of Africa).
The coordinate system was wrong or missing, so projected coordinates were read as degrees. Re-upload the file and pick the
correct EPSG code. See [Confirming geometry and coordinates](./map-editor/uploading-data.md#confirming-geometry-and-coordinates).

### My Shapefile upload failed.
Upload all the parts together in one `.zip`: `.shp`, `.shx`, `.dbf`, and ideally `.prj`.

### The upload says "Security threat detected".
Every file is scanned before it is processed, and this one was rejected. Check where the file came from, and contact your
administrator.

### Why can't I switch my map from 3D back to 2D?
Point clouds, 3D scenes and other 3D layers can't be shown in 2D. Remove them first, then change **Map type**.

### Why can't I edit anything on a map?
You may be a **Viewer**, or your role may be missing a specific permission such as **Upload data layers**. Ask a map Admin or
Owner. See [Fine-grained permissions](./sharing/map-access.md#fine-grained-permissions).

### Undo didn't revert my colleague's change.
That's by design. Undo only reverses your own actions. Use the [audit trail](./map-editor/undo-redo.md#audit-trail) to see
what others changed.
