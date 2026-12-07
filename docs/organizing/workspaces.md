---
sidebar_position: 2
title: Workspaces
---

# Workspaces

A workspace lives inside a project and holds maps plus the data sources they use. Data uploaded to a workspace can be reused by every map in it.

## Create a workspace

1. Start the form in one of these ways:
   - open a project and click **Create Workspace** (in the header, or in the *No workspaces yet* panel of an empty project), or
   - go to **Workspaces** and click **New Workspace**. The workspace is created in your current project. The form says *Create a new workspace in &lt;project&gt;*.
2. Fill in the form:

   | Field | Notes |
   |---|---|
   | **Workspace Name \*** | Required. Spaces at the start and end are removed. |
   | **Description** | Optional. |
   | **Folder Name** | Optional. Leave it empty and one is created for you. |

3. Click **Create Workspace**. You see *Workspace created successfully* and the new workspace opens.

**Cancel** takes you back to the project without creating anything. If the name is empty, the browser highlights the field. If it contains only spaces, you see *Workspace name is required*.

## Find and open a workspace

The **Workspaces** page lists workspaces with the usual search, view and category controls. See [Finding things in lists](../getting-started/dashboard-tour.md#finding-things-in-lists).

- Each card shows the owning **Project**, the number of layers (for example *0 layers*) and the description. In list view, the columns are Name, Project, Description, Layers and Updated.
- **Single-click** a card to select it. It becomes your current workspace.
- **Double-click** a card or list row to open the workspace.

A project's page also lists its workspaces.

## The workspace page

The workspace page shows the workspace name, description and its maps (*Create and manage maps in this workspace*). A new workspace shows *No maps yet* and a **Create Map** button. See [Maps](./maps.md).

Use the **Sort** button to order maps by **Last updated (newest)** (the default), **Last updated (oldest)**, **Created (newest)**, **Created (oldest)**, **Name (A-Z)** or **Name (Z-A)**.

## Edit a workspace

**Quick edit (name and description)**

1. Open the workspace's actions menu (**⋯**), either on **Workspaces** (grid or list) or on its project's page, and choose **Edit**.
2. In the **Workspace Settings** dialog, change **Name** and/or **Description**.
3. Click **Save Changes**. You see *Workspace details updated successfully*. Press **Esc** to close the dialog. If you close it without saving, your changes are discarded.

A workspace name cannot be empty or only spaces. If it is, you see *Workspace name is required*.

**Workspace Settings page**

On a workspace's **Workspace Settings** page, edit the **Description** and click **Save Description**. You see *Workspace description updated successfully*. You can also manage the workspace's members there.

## Delete a workspace

1. Open the workspace's actions menu (**⋯**) on **Workspaces** (grid or list) or on its project's page, and choose **Delete**.
2. The **Delete workspace?** dialog warns that *This action cannot be undone.*
3. Click **Delete** to confirm, or **Cancel** to keep the workspace.

You see *Workspace deleted successfully*, and only that workspace is removed. Other workspaces in the project stay. If the workspace cannot be deleted, an error message explains why and it stays in the list.

## Data sources

Uploaded layers, connected external services, and 3D sources can belong to a workspace (shared by its maps) or to a single map. See [Uploading data](../map-editor/uploading-data.md) and [External sources](../map-editor/external-sources.md).
