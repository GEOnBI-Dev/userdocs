---
sidebar_position: 9
title: Undo, redo & history
---

# Undo, redo & history

## Undo and redo

Use the undo/redo buttons on the map, or the keyboard:

| Action | Windows / Linux | macOS |
|---|---|---|
| Undo | **Ctrl + Z** | **⌘ + Z** |
| Redo | **Ctrl + Y** or **Ctrl + Shift + Z** | **⌘ + Y** or **⌘ + Shift + Z** |

- Undo is **personal**: it reverses *your* changes, not your collaborators'.
- One gesture is one step. For example, dragging a shape is undone in one go, even if it changed several things.
- The **Undo/Redo History** panel shows a label for each step, for example "Move annotation" or "Change style".
- The number of remembered steps is set per map in **Map settings → Undo/Redo History**. The default is **10**, and the
  maximum is **100**. The same limit applies to redo.
- If a collaborator has deleted an element, earlier steps on that element can no longer be undone, and GEOnBI tells you so.

## Audit trail

The **audit trail** records every change made to the map: who did what, and when. Filter it by **user** (*All users*),
**action type** (*All actions*, *All types*) and date (**Before** / **After**) to find out how the map reached its current state.
