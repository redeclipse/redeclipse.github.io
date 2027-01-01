---
title: Editing - Waypoints
layout: docs
origfile: editing/Waypoints.md
origtitle: Waypoints
permalink: /docs/editing/Waypoints
redirect_from:
  - /wiki/editing/Waypoints/
---
* TOC
{:toc}
Waypoints let bots navigate a map. They are purple nodes linked together, hidden by default until you click **AI** on the toolbar or open **Tools** → **AI panel** (`Shift+F6`). The **AI** Tool panel isn't available online.

## How waypoints work

- Walk the map with **Drop waypoints** turned on in the **AI** Tool panel (or open **Tools** → **Toggle waypoint drop**, `Alt+W`) to place and link nodes automatically as you move.
- Place the **AI-Clip** [material volume](Materials) over hazards or unreachable gaps so the waypoint dropper skips them.
- Click **Save waypoints** in the **AI** Tool panel or open **Tools** → **Save waypoints** to write the map's `.wpt` file (saving the map also saves waypoints automatically by default).
- During a match on a map without waypoints, players automatically drop waypoints over time so bots follow paths real players take.

## Waypoints

Opening the **AI** Tool panel shows waypoints; closing it hides them again unless **Always show waypoints** is enabled.

- **Drop waypoints**: toggle automatic waypoint dropping as you move (`Alt+W`).
- **Always show waypoints**: keep waypoints visible even after closing the AI Tool panel (`alwaysshowwaypoints`).
- **Save waypoints**: save the map's waypoints to its `.wpt` file.

## Remove waypoints

Removing waypoints can't be undone.

- **In selection**: remove waypoints inside the current selection box (also **Tools** → **Delete waypoints in selection**, `Alt+Shift+Delete`).
- **Nearest**: remove the waypoint nearest to the camera (also **Tools** → **Delete nearest waypoint**, `Alt+Delete`).
- **All**: ask for confirmation and remove every waypoint on the map (also **Tools** → **Delete all waypoints**).

## Move waypoints in selection

- **Move step**: X, Y, Z offset vector (positive or negative).
- **Move**: move all waypoints inside the current selection box by **Move step**.

## Keys

| Key | Action |
| :--- | :--- |
| `Shift+F6` | Open or close the AI Tool panel |
| `Alt+W` | Toggle waypoint drop |
| `Alt+Delete` | Delete nearest waypoint |
| `Alt+Shift+Delete` | Delete waypoints in selection |

These keys work the same in both bind presets and can be changed in the [Editor bindings](Interface#editor-bindings) Tool panel.
