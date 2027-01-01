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
The **Map physics** Tool panel adjusts map-wide movement physics, trigger timing and the deathplane height for each map variant. Click **Map physics** on the toolbar or open **Tools** → **Physics panel** (`Shift+F7`) to open it in its dock (see [Tool panels](Interface#tool-panels)).

Click **Physics layers** among the [view toggles](Interface#view-toggles) at the bottom left or open **View** → **Toggle physical layer display** (`Ctrl+P`) to toggle the physical layer display (`showphyslayers`). Right click any value to copy, paste or reset it.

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

## Triggers

These settings apply to every trigger on the map, across both map variants:

- **Duration (ms)**: how long a trigger, and whatever it sets off, takes to run (`triggerduration`).
- **Wait (ms)**: how long before a trigger, teleport or pusher can be used again (`triggerwait`).
- **Reset scale**: how many times the duration before a trigger resets itself (`triggerresetscale`).
- **Push (ms)**: how long a push lasts, during which the next pusher in a chain takes over and bots don't jump (`pusherduration`).

## Deathplane

Shown in a table with **Default** and **Alternate** columns for map variants ([`forcemapvariant`](../variables/General#maps)):

- **Height**: fraction of the world height (`0` to `1` of `worldsize`) below which players die and shots are removed (`deathplane` / `deathplanealt`).

## Keys

| Key | Action |
| :--- | :--- |
| `Shift+F7` | Open or close the Map physics Tool panel |
| `Ctrl+P` | Toggle physical layer display |
