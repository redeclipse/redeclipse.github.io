---
title: Editing - Physics
layout: docs
origfile: editing/Physics.md
origtitle: Physics
permalink: /docs/editing/Physics
redirect_from:
  - /wiki/editing/Physics/
---
* TOC
{:toc}
The Map physics Tool panel adjusts map-wide movement physics and the deathplane height for each map variant. Press `Shift+F7` (or the toolbar's **Map physics** button) to open it in its dock (see [Tool panels](Interface#tool-panels)).

Press `Ctrl+P` to toggle the physical layer display (`showphyslayers`), or click **Physics layers** under the selection box. Right click any value to copy, paste or reset it.

## Movement

These settings apply across both map variants:

- **Gravity**: downward acceleration (`gravity`).
- **Floor coast**: inverse of friction on floors (`floorcoast`).
- **Slide coast**: inverse of friction while sliding (`slidecoast`).
- **Air coast**: inverse of air drag (`aircoast`).

Expand **Advanced** for stair smoothing and collision surface normal thresholds:

- **Stair smoothing height**: maximum step height smoothed when ascending or descending (`stairheight`).
- **Stair smoothing speed**: speed of stair smoothing (`stepspeed`).
- **Floor threshold**: normal threshold for floor collision (`floorz`).
- **Slope threshold**: normal threshold for slope collision (`slopez`).
- **Wall threshold**: normal threshold for wall collision (`wallz`).

## Deathplane

Shown in a table with **Default** and **Alternate** columns for map variants ([`forcemapvariant`](../variables/General#maps)):

- **Height**: fraction of the world height (`0` to `1` of `worldsize`) below which players die and shots are removed (`deathplane` / `deathplanealt`).

## Keys

| Key | Action |
| :--- | :--- |
| `Shift+F7` | Open or close the Map physics Tool panel |
| `Ctrl+P` | Toggle physical layer display |
