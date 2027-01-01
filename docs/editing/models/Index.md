---
title: Editing - Models
layout: docs
origfile: editing/models/Index.md
origtitle: models/Index
permalink: /docs/editing/models/
redirect_from:
  - /docs/editing/models/Index/
  - /wiki/editing/models/Index/
  - /docs/editing/Models/
  - /wiki/editing/Models/
---
* TOC
{:toc}
## Models
## Importing Models
### Supported Formats
Redeclipse supports several model formats;
* OBJ (object wavefront)
* IQM (inter-quake model format)

Models that require a bone for positioning, or contain animations will need to be exported as IQM. We reccomend using Blender for 3D modelling, due to the IQM exporter.

An IQM exporter can be obtained here: [https://github.com/lsalzman/iqm](https://github.com/lsalzman/iqm)
Pick the lastest version of the plugin if using blender 3.0+.

### Configuration
Exported models are loaded using a config file. If using the obj format, you will need an obj.cfg file. When using IQM, you will need an iqm.cfg file. For how to write model configs and worked examples, see [Model Configs](Configs); for the full list of model, LOD and ragdoll commands, see [Model Commands](Commands).

An example obj.cfg:
```
// obj.cfg
objload path/to/mesh.obj
objskin * path/to/diffuse.png
objbumpmap * path/to/normal.png
mdlscale 1000
```
and similarly iqm.cfg:
```
// iqm.cfg
iqmload path/to/mesh.iqm
iqmskin * path/to/diffuse.png
iqmbumpmap * path/to/normal.png
mdlscale 250
```

### Examples
#### obj
This example uses a mesh exported for use as an obj model.

Within blender:
* Add a new mesh to the scene
* Export as obj

save your mesh.obj file to the same folder as your obj.cfg

A correctly configured example of a model can be found here: download this [map](https://github.com/redeclipse/docs/raw/master/editing/monkey-map.rar) and [model](https://github.com/redeclipse/docs/raw/master/editing/monkey-model.rar). Extract the two folders to the root directory of your [local data folder](../../FAQ#where-do-i-find-screenshots-logs-and-other-user-data), then open **Dev Tools** → **Map Editor** from the main menu and double-click **monkey** under **Other maps**. You should see Blender's default monkey mesh present within the map.

#### iqm
This example uses a mesh exported for use as an iqm model.

An IQM model requires at least one bone present.

Within blender:
* Add a new mesh to the scene
* Create an armature
* Select the mesh, then the armature together
* Pair with Ctrl + P, and select automatic weights

You can now export your model to iqm, make sure the mesh and the armature is selected. For now you can use the default settings within the exporter, save your mesh.iqm file to the same folder as your iqm.cfg

## Loading models
Models can be loaded into the game in various ways.

### Mapmodels
To add a mapmodel to a map during an editing session, click **New** above the map model list in the **Entities** Tool panel (or open **Tools** → **Add a new map model** in the menu bar) and enter the model's path under `models/`. It appears at the end of the map model list on `mapmodel` entities, and saving the map writes its `mmodel` entry to the map's `.cfg` file automatically. You can also register mapmodels directly in the map's `.cfg` file. See [Map model slots](../Entity-Tools#map-model-slots) for removing, culling and finding entities using a slot.

### Player Vanities
Vanities are defined in `vanities/package.cfg` (see [Player vanities](Commands#player-vanities) for `vanitytype` and `addvanity`), and need to be exported as IQM as per requiring a bone for positioning.

To line a vanity up on the player, or a weapon in the first person hands, use the [Model Editor](Editor): it shows the change as you make it and saves the `mdl*` lines to paste into the config.

A vanity's `cond` decides whether it comes off when its wearer dies: add 2 for it to fly loose on a decapitation, where a headshot takes the head, and 4 for an obliteration, where the body is blown apart. A death that is both counts as an obliteration.

To watch a vanity come off without dying, run `gibtest <style> [what] [cn]`. It throws a death's pieces from a living player on your screen only, and every vanity that matches the style drops each time, past the usual random chance and limit.
- `style`: 1 decapitation, 2 obliteration, 3 both.
- `what`: add 1 for vanities, 2 for the body's pieces, gibs and debris, and 4 for carried items; 1 when left out. The body and carried items keep their usual random counts.
- `cn`: the client number of the player to use, such as a bot; the player you are watching when left out.

The player stays standing and still wears their vanities, so each one shows twice while the thrown copy is in the air.
