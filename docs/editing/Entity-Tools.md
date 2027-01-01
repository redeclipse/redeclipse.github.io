---
title: Editing - Entity Tools
layout: docs
origfile: editing/Entity-Tools.md
origtitle: Entity-Tools
permalink: /docs/editing/Entity-Tools
redirect_from:
  - /docs/editing/Entity_Tools/
  - /wiki/editing/Entity_Tools/
---
* TOC
{:toc}
The **Entities** Tool panel selects, places, links, searches, unifies and edits map entities, and manages entity templates and map model slots. Click **Entities** on the toolbar or open **Tools** → **Entities panel** (`F6`) to open it in its dock (see [Tool panels](Interface#tool-panels)). For what each entity type does and its attributes, see [Entities](Entities).

Keys here are the default bind preset's; see [Bind presets](Interface#bind-presets) for legacy keys.

## Options

The **Options** section at the top of the Entities Tool panel controls selection, snapping and drop placement:

- **Snap entities**: toggle entity snapping while dragging ([`entselsnap`](../variables/Editing)).
- Snap mode dropdown: **Snap to grid** or **Snap to ents** ([`entselsnapmode`](../variables/Editing)). You can also open **Edit** → **Cycle snap mode** (`Shift+C`). Holding `Shift` while dragging flips snapping temporarily.
- **Select entities**: allow selecting entities ([`entediting`](../variables/Editing)).
- **Select bounding boxes**: allow selecting entities by their bounding boxes ([`entselmapmodelbox`](../variables/Editing)).
- Entity drop dropdown: **Drop on camera**, **Drop on floor**, **Drop on selection** or **Drop on selection floor** ([`entdrop`](../variables/Editing)).

Expand **More options** for:

- **Selection box size**: size of entity selection boxes ([`entselradius`](../variables/Editing)).
- **Add entities to selection on grab**: add hovered entities when grabbing with entities already selected ([`entmoveselect`](../variables/Editing)).
- **Entity edit only with panel open**: enable entity editing only while the Entities Tool panel is open (`enteditingonpanel`).
- **Cancel entity selection in passthrough**: deselect entities when entering passthrough mode (`passthroughentcancel`).

## Selecting and moving

- Left click an entity to select it; hold `Shift` to add or remove from the selection. Hovering shows its type and attributes next to the cursor.
- When multiple entities overlap under the cursor, right click opens a menu listing each with its differing attributes and **Select all**.
- Open **Select** → **Select entities in selection** (`N`) to select all entities inside the selection box.
- Open **Select** → **Deselect entities** (`End`) to deselect all entities.
- `C`: grab and move selected entities; `Alt+C` adds every entity under the cursor. Drag along an axis arrow to move along that axis; open **Select** → **Focus axis: X** / **Y** / **Z** (`X`, `Y`, `Z`) to lock a move to that axis.
- Open **Select** → **Cycle entity focus** (`,` + wheel) to cycle focus between selected entities.
- Click **Delete** on the toolbar or in the **Entities** Tool panel, open **Edit** → **Delete entities**, or press `Delete` / `Backspace` to delete the selected entities.

The **entities selected** list shows every selected entity by type and index: click to view it, or right click for **Remove from selection** and **Set active**.

## Tool panel controls

Buttons directly below the selected entity list:

- **New**: open the **New entity** menu (**Environment entities** or **Game entities**). `Ctrl+N` adds an entity at the drop position; `Ctrl+Shift+N` adds one on the camera.
- **Delete**: delete selected entities (`Delete`).
- **Linked**: select entities linked to the selected ones (`selentlinks`).
- **Unify**: open [Unify entities](#unify-entities) (requires at least two selected entities).
- **Search**: open [Search entities](#search-entities) (`Ctrl+F`).
- **Templates**: open [Entity templates](#entity-templates) (`Ctrl+E`).
- **Link**: open the link menu with **Chain-link entities** (`L`), **Star-link entities** (`Shift+L`) and **Unlink entities** (`entunlink`).

Mode switches beneath the buttons:

- **Simple view**: show raw numbered attribute fields (`getentattr`) instead of the custom editor UI for the entity type.
- **Active only**: edit only the active entity rather than all selected entities.
- **Incremental**: apply numeric changes as relative deltas across all selected entities (disabled while **Active only** is on).

## Editing attributes

With a compatible entity selection, a live viewport preview of the active entity (`<type> #<index>`) appears above:

- **Position**: X, Y, Z coordinates (or move offset when **Incremental** is on).
- The entity type's dedicated editor (all 23 types have one: `light`, `lightfx`, `mapmodel`, `envmap`, `particles`, `sound`, `soundenv`, `decal`, `wind`, `rail`, `camera`, `mapui`, `playerstart`, `weapon`, `teleport`, `actor`, `trigger`, `pusher`, `physics`, `worldcol`, `affinity`, `checkpoint` and `route`).
- Hold `1`–`9` (or `0` for attribute 10) + wheel to step attributes 1–10 directly, or press `.` to edit via [`entset`](../variables/Editing).
- Common groups shared across types include **Palette** (**Type**, **Id**, **Enforce**), **Variant** (**Map variant** and **FX Level** 1–3; see [Fxlevels](fx/Levels)), **Game mode** / **Game mutators** (with **Normal** / **Inverted**), and **Flags**.

For what each entity type's attributes mean, see [Entities](Entities).

## Unify entities

Click **Unify** with at least two entities selected to copy attributes from the active entity to the others:

- **Select all** / **Deselect all**: toggle every attribute checkbox.
- Attribute checkboxes: choose which attributes to copy.
- **Ent type differences**: **Skip** entities of another type, or **Change** their type to match the active entity.
- **Unify** / **Cancel**: apply and return to edit mode, or cancel.

## Search entities

Click **Search** in the **Entities** Tool panel or open **Select** → **Search entities** (`Ctrl+F`) to select entities matching filter criteria:

- **Limit to selection**: search only inside the current selection box.
- **Selected**: populate filters from the currently selected entity.
- **Clear**: reset all filters.
- **Search**: run the search and select matching entities.
- **Cancel**: return to edit mode.
- **Type**: pick an entity type (arrow button copies from the selected entity).
- **Attribute filters**: one row per attribute with an operator (`*`, `=`, `!=`, `>`, `<`, `>=`, `<=`, `&`), value field, and arrow button to copy from the selected entity.

## Entity templates

Click **Templates** in the **Entities** Tool panel or open **Tools** → **Entity templates** (`Ctrl+E`) to manage reusable entity presets and place them rapidly:

- **Templates:** dropdown picks a template collection; icon buttons beside it **Remove list**, **Duplicate list**, **New list** and **Rename list**.
- Template list: click to select a template, click the cross to remove it, or right click for **Select matching instances**.
- Icon buttons below the list: **New template**, **New template from selected entity** and **Duplicate current template**.
- **Place mode**: **Selected**, **Sequential**, **Random** or **All**.
- **Linking**: **Don't link**, **New to previous**, **Previous to new** or **Both ways**.
- **Name** and **Position offset**: metadata for the selected template, followed by its entity editor. Right click a supported attribute field to open **Template modifiers** (**Variance**, **Add yaw from camera**, **Add pitch from camera**).

## Map model slots

`mapmodel` entities pick from the map model slot list, which includes a **Search:** box, a **New** button (offline only, to register a model path as a new map model slot) and live 3D previews. Right click any map model slot for its menu:

- **Remove slot** (offline only): remove the slot when no entity uses it; if an entity does, a prompt says what uses it with a button to select those entities.
- **Cull from here** (offline only): remove unused map model slots from this one to the end of the list.
- **Select entities using it**: select every `mapmodel` entity using that slot. Also available online.

**Add a new map model**, **Cull map models** (removes all unused map model slots) and **Remove all map models** (removes every slot when none is in use) are in the **Tools** menu bar menu. All three are offline only, and culling or removing can't be undone. See [Models](models/#mapmodels) for loading models into a map.

## Linking entities

Select two or more entities and use **Link** in the **Entities** Tool panel or the **Edit** menu:

- **Chain-link entities** (`L`): link entities in selection order.
- **Star-link entities** (`Shift+L`): link from the active entity to the others.
- **Unlink entities**: remove every link to and from the selected entities, including those with entities that aren't selected.
- Click **Linked** in the **Entities** Tool panel or open **Select** → **Select linked entities** to select entities linked to the current selection.

Each time you link or unlink is an undo step of its own, and undoing a delete brings back the links the entities had, both to and from them. A link to an entity that has since been deleted isn't restored.

See [Linking Entities](Entities#linking-entities) for which entity types can link together and what each link does.

## Keys

| Key | Action |
| :--- | :--- |
| `F6` | Open or close the Entities Tool panel |
| `Ctrl+E` | Entity templates mode |
| `Ctrl+F` | Search entities |
| `Ctrl+N` | Add entity at drop position |
| `Ctrl+Shift+N` | Add entity on camera |
| `N` | Select entities in selection box |
| `End` | Deselect entities |
| `Delete` / `Backspace` | Delete selected entities |
| `Shift+C` | Cycle entity snap mode |
| `L` | Chain-link selected entities |
| `Shift+L` | Star-link selected entities |
| `,` + wheel | Cycle entity focus |
| `1`–`9`, `0` + wheel | Adjust attributes 1–10 |

The keys of entity actions can be changed in the [Editor bindings](Interface#editor-bindings) Tool panel.
