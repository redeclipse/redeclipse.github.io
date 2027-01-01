---
title: Editing - Geometry
layout: docs
origfile: editing/Geometry.md
origtitle: Geometry
permalink: /docs/editing/Geometry
redirect_from:
  - /wiki/editing/Geometry/
---
* TOC
{:toc}
A map's geometry is cubes on a grid: select some, then extrude, carve, push, rotate, flip, move, copy and paste them. Press `F2` to enter or leave edit mode, and use **File** → **Start a new map** in the menu bar for an empty world to try things on.

Keys here are the default bind preset's; see [Bind presets](Interface#bind-presets) for legacy keys. Most edits act on the selection and work only while it is in view; otherwise the editor reports "Selection not in view".

## Selecting

Edit mode starts in cursor mode, so the editor works on whatever the mouse cursor points at; switch to mouse look via **View** → **Toggle cursor mode** (`Tab`) to edit at the centre of the screen. With nothing selected, the cube under the cursor is outlined: that cube, at the current grid size, is what the actions below act on.

- Left click: select the cube under the cursor. Drag to select an area of cubes on the face you started on.
- `Shift` + left click, or `Shift` + right click: extend the selection to take in the cube clicked, turning it to the side clicked. In mouse look a right click does this without `Shift`; in cursor mode a right click opens the context menu of an entity under the cursor and, held, looks around.
- Middle click and drag: select corners instead of whole cubes, down to half a cube, for [pushing](#pushing-faces-and-corners).
- `Space` or `Esc`: cancel the selection, and stop moving entities.
- Hold left `Ctrl`: select through the selection and entities, to reach the cubes behind them. It also shows the [paste preview](#copy-and-paste).

The selection always has one side, the face the edits push from: the side you started on, shown as **Side** in the selection box (see [Selection and status](Interface#selection-and-status)).

- Open **Select** → **Focus axis: X** / **Y** / **Z** (or press `X`, `Y`, `Z`) to turn the selection to its side on that axis, and repeat for the opposite side. While moving the selection or entities, they keep the move to that axis instead, and a second press frees it.
- `;` + wheel: step the selection through its six sides.

## The grid

Every cube is a power of two in size. The grid size is the size of cube you select and edit, from 1 unit (gridpower 0) to 4096 (gridpower 12); 16 units is one metre.

- `G` + wheel: grid size ([`gridpower`](../variables/Editing)), shown as **Grid** in the bottom-left **Selection** box. Changing it drops the selection, as a selection is made of cubes of one size.
- Open **View** → **Cycle grid view** (`Alt+G`) to cycle the grid drawn over surfaces: the paste grid with the paste preview, a grid around the cursor, a grid around the selection box, or none.

## Extruding and carving

The mouse wheel, with no key held, adds or removes a layer of cubes on the selected side.

- Wheel down: extrude, adding a layer of cubes out from the selected side. The selection moves out with the new face.
- Wheel up: carve, removing the layer of cubes behind the selected side. The selection moves in with it.
- `Shift` + wheel: the same, but the selection grows over the new cubes, or shrinks as they go, rather than moving. This is the quick way to select a block: extrude it with `Shift` held.
- Next to the cursor, **Edit cubes** counts the layers added (negative) or removed since the selection was made.

## Pushing faces and corners

A cube's faces can be pushed in, in eighths of the cube, to make slopes, ramps and wedges. These keys are held while turning the wheel; wheel up pushes in and wheel down pulls back out.

- `F` + wheel: push the selected side of every cube in the selection. With corners selected (middle drag), only those corners move.
- `Q` + wheel: push one corner, the corner of the cube nearest the cursor, on every cube in the selection.
- Next to the cursor, **Cut face** shows how far, in eighths, the face has been pushed.

A push that would bend a cube out of shape is left out, or only the part that keeps it whole is made.

## Moving

- `C`: grab. Point at the selection and press it, and the selection box follows the mouse along the surface it lies on until you left click. The cubes stay where they are: grabbing moves the box, ready to select somewhere else of the same size. With entities selected it moves them instead.
- `Alt+C`: grab as `C` does, adding every entity under the cursor to the entities moved, not only the first.
- `U` (hold): cut. Point at the selection and hold it, and the selected cubes and entities move with the mouse, landing where the selection is when you let go.
- While moving, the wheel moves the selection or entities out and in along its side, and `X`, `Y` or `Z` keeps the move to that axis.
- Grab and cut need the cursor on the selection when you press the key.

## Rotating and flipping

Both turn the contents of the selection around the axis of its selected side, and turn and flip the selected entities with them, so you can copy part of a map and flip or rotate the copy.

- Click **Rotate 90°** on the toolbar or open **Edit** → **Rotate selection 90°** for a single quarter turn, or hold `R` and turn the mouse wheel to rotate a quarter turn per notch. A selection that isn't square is made square first, taking in more cubes on its shorter side.
- Click **Flip** on the toolbar or open **Edit** → **Flip selection** (`Ctrl+X`) to mirror the selection across its selected side.

What happens to the entities:

- Flipping mirrors [mapmodels](Entities#mapmodel), using their **Flip horizontally** and **Flip vertically** switches. If the writing on one has to stay readable, turn its switch off again afterwards.
- Flipping turns everything else that faces a direction, such as decals, player starts, pushers, teleports and rails, to face the mirrored way. The picture on a decal isn't mirrored. Particles only move.
- Rotating turns the same entities when the selected side is the top or bottom. On any other side they move with the selection but keep facing as they were. The boxes of [physics](Entities#physics) and [sound environment](Entities#sound-env) entities turn on every side.
- With entities selected and no cubes, they flip or rotate about their own middle and the cubes stay as they are, so a single mapmodel is mirrored or turned where it stands. With a key, the side you point at sets the direction. The toolbar and menu flip across the side you're facing, and rotate about the vertical axis.
- A mapmodel on a [rail](Entities#rail) that changes its pitch won't follow the mirrored path exactly after a flip across the top or bottom.

## Copy and paste

A copy fills the paste buffer, which keeps it across maps until the next copy.

- Click **Copy** on the toolbar or open **Edit** → **Copy** (`Ctrl+C`) to copy the selected cubes and entities.
- Click **Paste** on the toolbar or open **Edit** → **Paste** (`Ctrl+V`) to paste at the selection. Holding `Ctrl+V` shows where the paste will go and pastes when you let go.

Holding `Ctrl`, or the paste key, shows the paste preview: the copy drawn see-through at the spot it would land, with a box around it.

- With no selection, the preview follows the cursor, and the paste lands with its corner on the cube under the cursor.
- With a selection, the paste lands with its corner on the selection's.
- Pasting at another grid size scales the copy to it, so a copy made at gridpower 4 and pasted at gridpower 3 comes out half the size.
- A paste replaces whatever was in its box, empty cubes included.
- With only entities selected and no cubes, copy takes the selected entity, and paste sets the selected entities to it, or adds it at the selection when none are selected.
- To show only the box without the see-through preview, turn off **Show paste preview** in **Editor settings** (click **Editor settings** on the toolbar or open **Tools** → **Editor settings**).

Selections can also be saved to file and loaded back into the paste buffer as prefabs via **Edit** → **Save prefab** and **Edit** → **Load prefab** in the menu bar.

## Undo and redo

- Click **Undo** on the toolbar or open **Edit** → **Undo** (`Ctrl+Z`).
- Click **Redo** on the toolbar or open **Edit** → **Redo** (`Ctrl+Shift+Z`).
- The info bar at the bottom right says what was undone, a map edit or an entity edit.

An undo step covers every change made to the same selection in a row. Each notch of extruding moves the selection, so each is its own step, but a run of pushes, rotations and flips on one selection undoes all at once. Undo selects the area it changed. How much is kept is set by **Undo size (MB)** in [Editor settings](Interface#editor-settings) ([`undomegs`](../variables/Editing)).

## Deleting

- Click **Delete** on the toolbar or open **Edit** → **Delete selection** (`Backspace`) to delete the selected entities, or with none selected, empty the selected cubes.
- `Delete`: delete the selected entities.

## Heightmaps

Heightmap mode shapes terrain with a brush, pushing the corners of the cubes under it rather than whole faces.

- `H`: heightmap mode, on or off. `P` and left `Alt` also turn it off.
- Wheel: raise (down) or lower (up) the surface under the brush.
- `K` + wheel: choose the brush; its name is shown in the console.
- Middle click a surface: add its texture to the textures the brush changes, or take it away again. With none chosen, or with a selection, the brush changes any surface.

## Shapes

A shape is geometry worked out from a formula, such as a sphere, a cone or terrain from a heightmap image, and built over the selection in one go. Click **Shapes** on the toolbar or open **Tools** → **Shapes panel** (`Shift+F4`), choose a shape and its size, and press **Build**.

- The shape starts at the selection's corner, the one nearest the world's origin, and sizes are in cubes of the current grid size. The selection grows to the box the shape is built in, which the panel shows under **Detail**.
- **Add** joins the shape to the geometry already there, which is kept, and **Carve** cuts the shape out of it, like a carving wheel turn in that shape: build a box, then carve a cylinder through it for a doorway.
- **Detail** halves the cubes the surface passes through that many times, so the surface is smoother without filling the inside with small cubes. Big shapes are cheapest built at a large grid size with some detail.
- **Offset** moves the shape inside its box, so it can sit part way into the selection, and a sphere's **Stretch** makes it longer along an axis, an ellipsoid.
- New faces take the texture last applied, as extruding does.
- One undo takes the whole shape back. A shape whose box is too big for **Undo size (MB)** in [Editor settings](Interface#editor-settings) isn't built: raise it, or use a larger grid size.
- A box holds at most 2048 cubes on a side and 1048576 in all. Its **Build** button is grey while a shape can't be built, and its tip says why.

Available shapes in the **Shapes** Tool panel:

- **Sphere**: radius and stretch (ellipsoid).
- **Cylinder**: radius and height, standing upright.
- **Tunnel**: a block with an arched passage through it along Y, by radius and length.
- **Pipe bend** and **Torus**: the radius of the bend or ring, and of the pipe.
- **Paraboloid**: a dome as wide as its box at the bottom.
- **Octahedron**: an eight-sided diamond.
- **Helix**: a coil around Z, by the radius of its tube and of its coil.
- **Box**: three sizes and a rounding of its edges and corners.
- **Cone**: radius and height, standing on its base.

### Terrain from a heightmap

Under **Terrain** in the **Shapes** Tool panel, pick a greyscale **Heightmap** image, set **Height**, and click **Build terrain**: each pixel is the height of a corner of a column of cubes, brighter being higher, up to **Height** cubes for white. The terrain is one cube smaller than the image on each side, so an image of 65 by 65 pixels makes terrain 64 cubes across.

### Importing cubes

Under **Import** in the **Shapes** Tool panel, choose an **SMC file** and click **Import** to read a list of cubes made by a marching cubes tool outside the game. Each line is a cube, `x y z size` from the selection's corner followed by the densities of its eight corners, negative inside. **Solid cubes** makes each listed cube solid instead. Lines that aren't cubes inside the world are skipped.

### Editing online

Shapes, terrain, imports and heightmap strokes reach the other players in the session. A very large one is sent a part at a time, so they may see it arrive over a few moments, and one too big to send at all is taken back, saying so in the console.

The server limits how fast each player's edits may arrive ([`editcost`](../variables/Server)), so the game sends large edits and many quick ones a little at a time to stay within it. An edit over a selection holding more cubes than that allows at once (1048576 at the server's defaults, counted at the selection's grid size) is refused online, saying so in the console: select a larger grid size, or edit it in parts. A copy too big to send, such as a large prefab, can't be pasted online either.

Commands that change the whole map, such as shrinking it or culling texture slots, reach everyone in the order the server gets them. An edit another player made just before, still on its way, lands where the map was, so run them while nobody else is in the middle of an edit.

Two players placing new entities at the same moment can each take the same slot, and each ends up with the other's entity in place of their own. Check entities placed together with someone else, and place again any that went missing.

## Keys

| Key | Action |
| :--- | :--- |
| Left click | Select a cube; drag to select an area |
| `Shift` + left or right click | Extend the selection to the cube clicked |
| Right click (mouse look) | Extend the selection to the cube clicked |
| Middle click | Select corners; in heightmap mode, choose brush textures |
| `Space` | Cancel the selection |
| Left `Ctrl` (hold) | Select through the selection and entities; show the paste preview |
| Wheel | Carve (up) or extrude (down) on the selected side |
| `Shift` + wheel | Carve or extrude, keeping the selection over the cubes |
| `G` + wheel | Grid size |
| `Alt+G` | Cycle the grid drawn over surfaces |
| `F` + wheel | Push the selected side, or the selected corners |
| `Q` + wheel | Push the corner nearest the cursor on every selected cube |
| `R` + wheel | Rotate the selection |
| `;` + wheel | Step through the selection's sides |
| `X`, `Y`, `Z` | Turn the selection to that axis's side; keep a move to that axis |
| `Ctrl+X` | Flip the selection |
| `C` | Grab: move the selection box, or the selected entities |
| `Alt+C` | Grab, with every entity under the cursor |
| `U` (hold) | Cut: move the selected cubes and entities |
| `Ctrl+C` | Copy |
| `Ctrl+V` | Paste; hold for the preview |
| `Ctrl+Z` | Undo |
| `Ctrl+Shift+Z` | Redo |
| `Backspace` | Delete the selected entities, else empty the selected cubes |
| `Delete` | Delete the selected entities |
| `H` | Heightmap mode |
| `K` + wheel | Heightmap brush |
| `Shift+F4` | Shapes Tool panel |
| `-` | Texture every face of the selected cubes, or only the selected side |
| `B` | Fullbright |
| `F9` | Cycle the outline mode |

The keys of editor actions, such as grab, flip and the wheel keys `G`, `F`, `Q`, `R` and `;`, can be changed in the [Editor bindings](Interface#editor-bindings) Tool panel.
