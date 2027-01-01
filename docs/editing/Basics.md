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
Red Eclipse's map editor runs right inside the game: enter **Editing** mode, press `F2` to switch between walking around and editing, and see every change live. You can also join a server to edit maps together with other players.

This page walks through opening the editor, getting around its interface, and building, texturing, lighting and saving your first room. For every Tool panel, menu and key, see the [Editing Index](./).

## Start a map

- **New map**: from the main menu, open **Dev Tools** → **Map Editor**, click **New map**, enter a name and click **Create**. To start over with a specific map size later, open **File** → **Start a new map** in the editor's menu bar.
- **Existing map**: open **Dev Tools** → **Map Editor**, use **Search** or scroll through **Other maps** and **Maps in the rotation**, and double-click a map to load it.
- **Editing online**: choose **Play Online** in the main menu to join a server running Editing mode, or use **Vote Map/Mode** while connected to vote for **Editing**.

Once the map loads, press `F2` to enter edit mode.

## Getting around the editor

- **Cursor mode and looking around**: edit mode starts in cursor mode, where the mouse moves a cursor to click buttons and edit whatever it points at. Hold the right mouse button to look around, or switch between cursor mode and mouse look via **View** → **Toggle cursor mode** (`Tab`).
- **Flying**: move with your usual movement keys (`W`, `A`, `S`, `D`), and hold `Shift` to fly faster. You can tune flying speed and field of view in **Editor settings** (click **Editor settings** on the toolbar or open **Tools** → **Editor settings**).
- **Toolbar**: runs across the top of the screen. The left side holds common actions (**Main menu**, **Save**, **Save as**, **Undo**, **Redo**, **Copy**, **Paste**, **Delete**, **Flip**, **Rotate 90°**, **Recalculate map**, **Search action** and **Help**); the centre button shows the map name and opens **Map settings**; the right side opens and closes the docked Tool panels. Hover any button to see its name and shortcut.
- **Menu bar**: rest the cursor on the top edge of the screen in cursor mode (or tap `Alt`) to slide down **File**, **Edit**, **Select**, **View**, **Tools** and **Help**. Every editor action is listed there by name alongside its shortcut.
- **Minimap and view toggles**: at the bottom left, the minimap shows the whole map from above (left-click or drag to move the camera there, right-drag to pan, scroll to zoom). Beside it sit five view toggle buttons — **Outline**, **Fullbright**, **No textures**, **Physics layers** and **Materials** — also available in the **View** menu.
- **Undo and redo**: click **Undo** or **Redo** on the toolbar, or open **Edit** → **Undo** / **Edit** → **Redo** (`Ctrl+Z` / `Ctrl+Shift+Z`).

See [Interface](Interface) for the full layout, docks, action search and key bindings.

## Build your first room

1. Left-click and drag across an area on the floor to select cubes.
2. Turn the mouse wheel **down** to extrude a layer of cubes up, or **up** to carve back down.
3. Hold `G` and turn the mouse wheel to change the grid size (shown as **Grid** in the bottom-left **Selection** box).
4. Select the walls, pull up a ceiling, and carve out a doorway.
5. Use **Flip**, **Rotate 90°**, **Copy**, **Paste** and **Delete** on the toolbar or in the **Edit** menu (`Ctrl+X`, `R` + wheel, `Ctrl+C`, `Ctrl+V`, `Backspace`), or click **Shapes** on the toolbar (**Tools** → **Shapes panel**, `Shift+F4`) to build spheres, cylinders, arches and terrain.

See [Geometry](Geometry) for slopes, moving, prefabs, heightmaps and shapes.

## Texture it

1. Click **Textures** on the toolbar or open **Tools** → **Texture panel** (`F4`) to open the **Textures** Tool panel.
2. Click a texture in the list to pick it, then click **Apply** (or double-click the texture, or press `T`) to apply it to the selected side.
3. Turn on **Auto apply** in the **Textures** Tool panel to apply textures as soon as you click them, or turn on **All cube faces** (`-`) to texture every face of the selected cubes at once.
4. Click **Variant** in the **Textures** Tool panel to adjust scale, offset, rotation, tint, blending or grass on the selected faces.

See [Textures](Textures) for variants, grass, decal slots and replacing textures, and [Blendmap](Blendmap) for painting blend layers.

## Light it

1. Click **Entities** on the toolbar or open **Tools** → **Entities panel** (`F6`).
2. Click **New** in the **Entities** Tool panel (or open **Edit** → **Add entity**, `Ctrl+N`), and choose **Environment entities** → **light**.
3. Adjust its radius and RGB colour in the **Entities** Tool panel (or hold `1`–`4` and turn the mouse wheel over the selected light).
4. For outdoor sunlight, skyboxes and fog, click **Environment** on the toolbar or open **Tools** → **Environment panel** (`F5`) — try **Templates** for a quick start.
5. Click **Recalculate map** on the toolbar or open **Tools** → **Recalculate map** (`F8`) to update geometry, normals, cubemaps and blending.

## Save and play

1. Click **Save** on the toolbar or open **File** → **Save** (`Ctrl+S`) to save the map, or click **Save as** (**File** → **Save as**, `Ctrl+Shift+S`) to save under a new name.
2. Press `F2` to drop out of edit mode and run around your room.
3. Click **Help** on the toolbar, click **?** on any Tool panel or section heading, or press `F1` while hovering a Tool panel to jump straight to its documentation.

## Next steps

See the [Editing Index](./) for every editing guide, including materials, entities, models, effects, physics, waypoints and map settings.
