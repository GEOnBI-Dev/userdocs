---
sidebar_position: 2
title: Map access & roles
---

# Map access & roles

Open **Share** on a map to see who has access and to add people.

## Roles

| Role | Can |
|---|---|
| **Viewer** | Open the map, toggle layers, and view data |
| **Editor** | Everything a viewer can do, plus add and edit layers, styles, and annotations |
| **Admin** | Everything an editor can do, plus manage who has access, share links, and embeds |
| **Owner** | The map's creator. Full control. |

### Fine-grained permissions

Editors and Admins start with a default set of permissions, and each one can be switched on or off per person:

| Permission | Allows | Available to |
|---|---|---|
| **Annotations** | Create, edit and delete annotations | Editor, Admin |
| **Edit features** | Edit feature geometries and attributes | Editor, Admin |
| **Upload data layers** | Upload new data layers to the map | Editor, Admin |
| **Manage layers** | Add, remove, reorder and style displayed layers | Editor, Admin |
| **Manage external layers** | Add and remove external layer sources | Editor, Admin |
| **Manage basemaps** | Change basemap settings | Editor, Admin |
| **Manage members** | Invite, remove and change member roles | Admin |
| **Map settings** | Edit map name, description and privacy | Admin |

Viewers have none of these. They can open the map, toggle layers, read the legend, view data and measure.

## Inherited access

Access flows down from the **organization → project → workspace → map**. People who have access at a higher level appear in the map's member list as inherited. Change their role at the level where it was granted.

## Add people

1. Click **Share → Add people**.
2. Search organization members by name or email.
3. Choose a role and click **Add member**.

To give access to someone outside your organization, an administrator must first [invite them](../admin/members-and-invitations.md).
