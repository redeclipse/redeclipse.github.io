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
Waypoints let bots navigate a map. They are purple nodes linked together, hidden by default until shown in the **AI** Tool panel (`Shift+F6`) or with `showwaypoints 1`. The AI Tool panel isn't available online.

## How waypoints work

- Walk the map with **Drop waypoints** turned on (`dropwaypoints 1`, or `Alt+W`) to place and link nodes automatically as you move.
- Place the `aiclip` [material volume](Materials) over hazards or unreachable gaps so the waypoint dropper skips them.
- Save the map's waypoints with `savewaypoints` (stored alongside the map as `.wpt`).
- During a match on a map without waypoints, players automatically drop waypoints over time so bots follow paths real players take.

## Waypoints

Opening the **AI** Tool panel turns `showwaypoints` on; closing it turns it back off unless **Always show waypoints** is enabled.

- **Drop waypoints**: toggle automatic waypoint dropping as you move (`dropwaypoints`, `Alt+W`).
- **Always show waypoints**: keep waypoints visible even after closing the AI Tool panel (`alwaysshowwaypoints`).

## Remove waypoints

Removing waypoints can't be undone.

- **In selection**: remove waypoints inside the current selection box (`delselwaypoints`, `Alt+Shift+Delete`).
- **Nearest**: remove the waypoint nearest to the camera (`delwaypoint`, `Alt+Delete`).
- **All**: ask for confirmation and remove every waypoint on the map (`clearwaypoints`, unbound).

## Move waypoints in selection

- **Move step**: X, Y, Z offset vector (positive or negative).
- **Move**: move all waypoints inside the current selection box by **Move step** (`moveselwaypoints`).

## Keys

| Key | Action |
| :--- | :--- |
| `Shift+F6` | Open or close the AI Tool panel |
| `Alt+W` | Toggle waypoint drop |
| `Alt+Delete` | Delete nearest waypoint |
| `Alt+Shift+Delete` | Delete waypoints in selection |

These keys work the same in both bind presets and can be changed in the [Editor bindings](Interface#editor-bindings) Tool panel.
