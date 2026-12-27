---
title: Editing - Basics
layout: docs
origfile: editing/Basics.md
origtitle: Basics
permalink: /docs/editing/Basics
redirect_from:
  - /wiki/editing/Basics/
---
* TOC
{:toc}
Red Eclipse's map editor runs right inside the game: enter the **editing** mode, press `F2` to switch between walking around and editing, and see every change live. You can also join a server to edit maps together with other players.

This page walks through making and saving your first room. For every Tool panel, key and command, see the [Editing Index](./).

## Start an empty map

1. Open the console (`` ` `` or `/`) and run `edit mymap` (or pick **Editing** from the map menu).
2. Run `newmap 10` to create an empty world (gridpower 10; or use **File** → **Start a new map** in the menu bar).
3. Press `F2` to enter edit mode. It starts in cursor mode; press `Tab` anytime to switch between cursor mode and mouse look.

As you type a command or variable name in the console, a usage box underneath shows its type, range, default value and description. See [Console](Interface#console).

## Build your first room

1. Left click and drag across an area on the floor to select cubes.
2. Turn the mouse wheel **down** to extrude a layer of cubes up, or **up** to carve back down.
3. Hold `G` and turn the wheel to change the grid size ([`gridpower`](../variables/Editing)).
4. Select the walls, pull up a ceiling, and carve out a doorway. See [Geometry](Geometry) for pushing slopes (`F` / `Q` + wheel), rotating (`R` + wheel), flipping (`Ctrl+X`), copy/paste and shapes.

## Texture it

1. Press `F4` (legacy `Shift+F1`) to open the **Textures** Tool panel.
2. Click a texture to pick it and press `T` (legacy `Y`) to apply it to the selected side, or hold `I` and turn the wheel to cycle through the map's textures directly.
3. Press `-` to toggle **All cube faces** (`allfaces`).

See [Textures](Textures) for variants, grass, decal slots and editing slots, and [Blendmap](Blendmap) for painting blend layers.

## Light it

1. Press `F6` to open the **Entities** Tool panel, click **New** (or press `Ctrl+N`), and choose **Environment entities** → **light**.
2. Adjust its radius and RGB colour in the Tool panel, or hold `1`–`4` + wheel over the selected light.
3. For outdoor sunlight, skyboxes and fog, press `F5` to open the **Environment** Tool panel (try **Templates** for a quick start).
4. Press `F8` (legacy `F4`) to recalculate geometry, normals, cubemaps and blending (`recalc` + `calclight`).

## Save and play

1. Press `Ctrl+S` (legacy `F8`) to save the map, or `Ctrl+Shift+S` (legacy `Shift+F8`) for **Save as**.
2. Press `F2` to drop out of edit mode and run around your room.
3. Press `F1` while hovering any Tool panel (or click **?** on a section header) to jump straight to its documentation.

## Next steps

See the [Editing Index](./) for every editing guide, including materials, entities, models, effects, physics, waypoints and map settings.
