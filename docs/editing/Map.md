---
title: Editing - Map
layout: docs
origfile: editing/Map.md
origtitle: Map
permalink: /docs/editing/Map
redirect_from:
  - /wiki/editing/Map/
---
* TOC
{:toc}
The Map settings Tool panel configures map metadata, player count, team swapping, the shown map variant, asset packs, advanced lighting/geometry settings and map file actions. Press `Shift+F5` (or click the map button in the centre of the toolbar) to open it in the centre (see [Tool panels](Interface#tool-panels)).

Saving, **Save as** and **New map** are also in the toolbar and the **File** menu bar menu.

## Map details

Below the map preview thumbnail:

- **Map path**: path to the map file ([`mapname`](../variables/Editing#map-settings)).
- **Title**: map title shown in menus and loading screens ([`maptitle`](../variables/Editing#map-settings)).
- **Authors**: map author credits ([`mapauthor`](../variables/Editing#map-settings)).
- **Description**: short map description ([`mapdesc`](../variables/Editing#map-settings)).
- **Music**: soundtrack file from `sounds/music/`, or **Random** ([`mapmusic`](../variables/Editing)).
- **North direction**: compass bearing in degrees for North (`mapnorth`).

## Gameplay

- **Number of players**: recommended player count (`numplayers`).
- **Maximum players**: most players the map is meant for, `0` for three times the number of players ([`maxplayers`](../variables/Gameplay)).
- **Team auto-swap**: swap teams at half time — **Don't swap** (`0`), **Swap on CTF/DAC/BB** (`1`, affinity modes) or **Swap on all team modes** (`2`, modes with team spawns; `3` forces swapping in the console) (`mapbalance`).
- **Route names**, **Route colours**: a name and a hex colour for each speedrun route, in order ([`routenames`, `routecolours`](../variables/Editing#map-settings)).

## Obituaries

Death messages, each empty for the usual one. Those of materials are in [Material volumes](Materials), and all of them are under [Map obituaries](../variables/Editing#map-obituaries).

- **Fell or lost**: falling out of the map, or a lost bot giving up (`obitfall`).
- **Wrong checkpoint**: reaching a checkpoint out of turn (`obitcheckpoint`).
- **Deadly object**: touching a model set to kill (`obittouch`).
- **Crushed**: being crushed by a moving object (`obitcrush`).

## Minimap

Click **Redraw minimap** to see changes to these.

- **Height**: height the minimap is seen from, hiding what is above it, `0` for above everything (`minimapheight`).
- **Colour**: colour of the empty parts of the minimap (`minimapcolour`).
- **Leave out clipped edges**: leave out edges of the map that are solid or filled with clip material (`minimapclip`).

## Map variant

- **Shown map variant**: switch between **Default** and **Alternate** ([`forcemapvariant`](../variables/General#maps)).

Many environment, material and deathplane variables have a matching `alt` variant, and entities can filter by variant. See [World settings](../variables/Editing#world-settings) for copying values between variants with `copyvariantvars`.

## Asset pack

- **Load asset pack**: choose an asset pack config to load its packages, sounds, textures, decals and models into the map.

## Advanced

Expand **Advanced** for these. Changes to **Normal smoothing**, **Environment maps**, **Max. grid merge size** and **Min. face clip size** show once the map is recalculated (`F8`, legacy `F4`):

- **Normal smoothing**: **Angle** (`lerpangle`), **Subdivision** (`lerpsubdiv`) and **Min. grid** (`lerpsubdivsize`).
- **Environment maps**: **Radius** of `envmap` entities that don't set their own (`envmapradius`) and **Shape** of the area each covers, **Sphere** or **Box** (`envmapbb`).
- **Other**: **Water LOD** (`waterlod`), **Max. grid merge size** (`maxmerge`), **Min. face clip size** (smallest cube whose faces are cut away where other cubes cover them, `minface`), **View distance scale** (how far can be seen as a multiple of the size of the map, `farplanescale`), **Sky texture on geometry** (**Transparent** or **Sky**, `skytexture`) and **Sky-textured geometry shadow** (`skyshadow`), the last two with an **(Alternate)** control for that map variant.

## Map actions

- **Download map** (online only): retrieve the map again from another player ([`getmap`](../variables/Editing#map-settings)).
- **Enlarge map**: double the map's side length (8× volume), asking first ([`mapenlarge`](../variables/Editing#map-settings)). Can't be undone.
- **Shrink map**: halve the map's side length when geometry fits inside one octant, asking first ([`shrinkmap`](../variables/Editing#map-settings)). Can't be undone and clears undo history.
- **Start a new map**: open [New map](#new-map).
- **Reload map**: discard unsaved changes and reload from disk, asking first.

## Save as

Open **Save as** from the toolbar, **File** menu, or `Ctrl+Shift+S` (legacy `Shift+F8`).

- **File name**: name to save the map under (`savemap`).
- **Save**: save the map under that name (disabled while empty).

## New map

Open **New map** from **Start a new map** in Map settings or the **File** menu.

- **Size**: dropdown for the new map size (`gridpower` 10–14).
- **Create**: create the empty map ([`newmap`](../variables/Editing#map-settings)) and close the Tool panel.

## Saving and revisions

- `Ctrl+S` (legacy `F8`): save the map ([`savemap`](../variables/Editing#map-settings)) and increment [`maprevision`](../variables/Editing#map-values), shown on the toolbar's map button (`r<N>`).
- Saving writes geometry, entities, blendmap and world settings to the `.mpz` file, and slots (textures, decals, mapmodels, map sounds, sound environments) to the map's `.cfg` file.
- For limits and behaviour when editing together on a server, see [Editing online](Geometry#editing-online).

## Keys

| Key | Action |
| :--- | :--- |
| `Shift+F5` | Open or close Map settings |
| `Ctrl+S` | Save map (legacy `F8`; `Ctrl+S` still works) |
| `Ctrl+Shift+S` | Save as (legacy `Shift+F8`; `Ctrl+Shift+S` still works) |

The keys of map actions can be changed in the [Editor bindings](Interface#editor-bindings) Tool panel.
