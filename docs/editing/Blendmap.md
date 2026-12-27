---
title: Editing - Blendmap
layout: docs
origfile: editing/Blendmap.md
origtitle: Blendmap
permalink: /docs/editing/Blendmap
redirect_from:
  - /wiki/editing/Blendmap/
---
* TOC
{:toc}
A blendmap paints a second texture (each texture's **Layer**, or [`vlayer`](../variables/Editing#texture-slots)) over the base texture with a brush. Blendmaps are stored in 3D inside the map file, so separate floors and walls can be painted independently.

## Setting a blend layer

Before painting, give the base texture a blend layer:

1. Open the **Textures** Tool panel (`F4`, legacy `Shift+F1`), select the cubes to blend, and click **Variant**.
2. Under **Blending**, pick the texture to paint in for **Layer** (see [Blending](Textures#blending)).
3. Alternatively, run `vlayer <slot>` in the console, or add `texlayer <slot>` to the map's `.cfg` file.

## Painting

Click the toolbar's **Blendmap paint** button to open the **Blendmap paint** Tool panel, or press `P` to cycle **Paint mode** directly.

- Left click (or hold and drag): paint with the selected brush onto the aimed surface.
- `Shift` + wheel: step **Scale** by 0.125 while painting.
- `Shift` + left click (or **Rotate brush**): turn the brush a quarter turn. In cursor mode, `Shift` + right click also rotates it; in mouse look, right click rotates it on its own.
- Press `P` until **Off** (or close the Tool panel when **Turn painting off when this panel closes** is enabled) to stop painting.

## The Blendmap paint Tool panel

- **Paint mode** ([`blendpaintmode`](../variables/Editing)): **Off**, **Merge**, **Erase**, **Overwrite**, **Inverted merge**, **Inverted erase** or **Inverted overwrite**.
- **Reach** ([`blendbrushreach`](../variables/Editing)): how far in front of and behind the aimed surface the brush paints (prevents paint falling past ledges).
- **Scale** ([`blendbrushscale`](../variables/Editing)): world units per brush pixel, relative to 2.
- **Snap brush to grid** (`blendselsnap`): align the brush to the selection grid instead of centring it on the aimed point.
- Brush list: filter with **Search:** and choose a brush image from `data/blendbrush/` (or `blendbrush/` in your [user data](../FAQ#where-do-i-find-screenshots-logs-and-other-user-data) folder). Darker pixels paint more densely.
- **Rotate brush** (`rotateblendbrush 1`): turn the brush a quarter turn (disabled while **Paint mode** is **Off**).

### Selection

- **Clear paint**: clear blendmap paint on surfaces inside the selection (`clearblendmapsel`).
- **Invert paint**: invert blendmap paint on surfaces inside the selection (`invertblendmapsel`).

### Whole map

- **Prepare geometry**: prepare map geometry to show blendmap paint (`showblendmap`), useful after editing geometry with auto-prepare off.
- **Prune unused paint**: remove paint no surface shows (`pruneblendmap`), as saving the map does.
- **Clear all paint**: ask for confirmation and clear all paint on the map (`clearblendmap`).
- **Invert all paint**: ask for confirmation and invert all paint on the map (`invertblendmap`).
- **Move paint** (**X**, **Y**, **Z**, **Move**): shift all paint on the map by multiples of 32 (`moveblendmap`).

### Settings

- **Auto-prepare when painting starts** (`autoshowblendmap`): run `showblendmap` automatically when turning a paint mode on.
- **Turn painting off when this panel closes** (`disableblendpaintonuiclose`): reset **Paint mode** to **Off** when closing the Blendmap paint Tool panel.

## Custom brushes and exporting

- Place greyscale images in `blendbrush/` inside your [user data](../FAQ#where-do-i-find-screenshots-logs-and-other-user-data) directory to use them as custom brushes. The resulting blendmap is packed into the map file, so other players do not need your custom brush images.
- Run `dumpblendtexs` to export greyscale images of the map's blendmap into your user data directory.

## Keys

| Key | Action |
| :--- | :--- |
| `P` | Cycle **Paint mode** |
| `Shift` + left click | Rotate brush a quarter turn (also `Shift` + right click in cursor mode, or right click in mouse look) |
| `Shift` + wheel | Step brush scale by 0.125 |
| `F8` | Recalculate geometry, normals, cubemaps and blending (legacy `F4`) |
