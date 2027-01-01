---
title: Editing - Entities
layout: docs
origfile: editing/Entities.md
origtitle: Entities
permalink: /docs/editing/Entities
redirect_from:
  - /wiki/editing/Entities/
---
* TOC
{:toc}
## Placing and Editing Entities

Click **Entities** on the toolbar or open **Tools** → **Entities panel** (`F6`) to place, select, search, unify, link, snap and edit entities, or manage templates and map model slots; see [Entity Tools](Entity-Tools) for the UI and keys. To place an entity, click **New** in the **Entities** Tool panel or open **Edit** → **Add entity** (`Ctrl+N`) and choose its category and type below.

## Actor

**New** → **Game entities** → **actor**

Actor entities are used to spawn additional enemies in the *onslaught* mutator. If no actor entities are present within a map, they will default to use the `playerstart` entities instead.

An actor entity, can allow you to select specific weapons / personality of the actor that spawns in this location.

## Affinity

**New** → **Game entities** → **affinity**

Affinities are entities that set the positional location of flags, capture points, bomber-balls, etc.
These are usually placed with `modes` and `muts` set to the corresponding bitwise value for specific game modes / mutators.

- **id**: the layout the affinity belongs to, like the id of a player start, weapon or actor. A map can hold up to 16 layouts, numbered 1 to 16, and each match plays one of them, picked at random from those the map uses. Entities with an id of 0 are in every layout.
- **name**: the number of the `point_N` alias that names a [Defend and Control](../gameplay/modes/Defend-Control) point, so `mapalias point_2 [Lab]` in the map's cfg names every affinity whose name is 2 "Lab".

## Camera

**New** → **Environment entities** → **camera**

Cameras are the views SpecTV, the broadcast view for spectators and players waiting to respawn, cuts between. A `normal` camera is one SpecTV can use; a `mapshot` camera only sets the view for the map's preview shot.

SpecTV follows one player at a time and uses whichever camera best frames them and the player they are fighting, so place cameras with a clear, fairly distant view over the places fights happen. A map's own cameras are preferred when they frame the action nearly as well as the shots SpecTV places itself, which it relies on in maps without cameras.

- **yaw** and **pitch**: the way a camera with the `static-view` flag looks; it never turns from it. Without the flag, the camera turns to follow the action, and only looks this way on a tour when it sees nothing to look at.
- **maxdist** and **mindist**: the furthest and nearest a player can be for SpecTV to use the camera; by default 1024 and 16, and never further than two thirds of the fog distance.
- **fov**: the camera's widest field of view, or the viewer's `specfov` when 0. SpecTV narrows it smoothly, down to 35 degrees, to frame a distant player.
- **delay**: unused.

A camera linked to a [rail](#rail) moves along it. Rails run on the match clock, so SpecTV knows where each camera will be and prefers the ones that will keep the player in view. A `static-view` camera on a rail turns as the rail turns it.

With nobody to watch, such as on an empty server, SpecTV tours the map with its cameras, holding each for its longest shot and moving between cameras far apart. It prefers cameras on rails and cameras that see an objective, such as a flag or a defend point, and turns a camera without `static-view` towards the objective, or towards the furthest player start it can see. It passes over any camera looking steeply down or into nearby geometry, so give cameras a view out across the map. A camera without `static-view` on a rail is passed over when the rail carries it right over, or close by, what it would turn to, as it would have to whip round, and a `static-view` camera on a rail only counts as showing an objective if it keeps it in view for the whole shot. Maps without cameras are toured with SpecTV's own shots around their objectives and player starts.

## Checkpoint

**New** → **Game entities** → **checkpoint**

The `checkpoint` entity is used to track progress in the [Speedrun](../gameplay/modes/Speedrun) game mode. When a player dies during Speedrun, they respawn at the last checkpoint.

## Decal

**New** → **Environment entities** → **decal**

The `decal` entity is used to project a texture onto cube geometry. This allows you to add extra detail, such as stains, logos, graffiti or even animations such as raindrops.

## Envmap

**New** → **Environment entities** → **envmap**

Creates an environment map reflecting the geometry around the entity. The optional radius overrides the maximum distance within which glass or geometry using the "bumpenv*" shaders will reflect from this environment map. If none is specified, the default is taken from **Environment maps** → **Radius** in [Map settings](Map#advanced) ([`envmapradius`](../variables/Editing#map-settings), default 128 units). Environment maps are generated on map load, or regenerated while editing by clicking **Recalculate map** on the toolbar or opening **Tools** → **Recalculate map** (`F8`).

## Light

**New** → **Environment entities** → **light**

The `light` entity is used to add point lights. They can be configured with the following attributes;

| #  | Name     | Description         |
|----|----------|---------------------|
| 1  | radius   | The maximum radius of light emitted by the entity
| 2  | red      | The red channel (0-255)
| 3  | green    | The green channel (0-255)
| 4  | blue     | The blue channel (0-255)
| 5  | flare    | Lens flare
| 6  | fscale   | The scale of the lens flare
| 7  | flags    | Additional bitwise flags (`1` no-shadow, `2` no-dynamic-shadow, `4` volumetric, `8` no-specular, etc.)
| 8  | palette  | The type of colour palette (`0` pulse, `1` team, `2` weapon, `3` worldcol)
| 9  | palindex | The index of the chosen colour palette
| 10 | modes    | Bitmask of game modes where the light appears
| 11 | muts     | Bitmask of mutators where the light appears
| 12 | variant  | Determines if the entity appears in both map variants (`0`), normal (`1`), or alternate (`2`)
| 13 | fxlevel  | Determines if the entity is rendered based on the user's [map effects](fx/Levels) setting

## Lightfx

**New** → **Environment entities** → **lightfx**

An entity that can linked to `light` entities, to apply additional effects such as a spotlight. When linked to a light entity, the light entity takes on the additional properties of the `lightfx`. See [Linking Entities](#linking-entities) for more information.

## Mapmodel

**New** → **Environment entities** → **mapmodel**

A map model, i.e. a polygon mesh rendered as md3/md5/obj/iqm which you collide against, cast shadows etc. Mapmodels are useful for interactive objects that may require an animation, or for placing detail within a map for things that cannot be made within the octree. See [Map](Map) for map variant details.

Map models can reach past the edges of the map, or sit entirely outside it, which is useful for scenery such as a distant skyline. There they are drawn and cast shadows into the map as usual, but players and shots don't collide with them, and light doesn't bounce off those that are entirely outside.

Two attributes set the timing of a mapmodel linked to a [trigger](#trigger), such as a door, in milliseconds, where `-1` is none:

- `duration`: how long it takes to open or close, where `0` uses the trigger's `duration`, or the map's `triggerduration` if that isn't set either. Its animation speeds up or slows down to fit, unless a [rail](#rail) sets one.
- `wait`: how long after it starts to open or close before its collision goes or comes back, where `0` uses the map's `triggerwait`. Give a slow door a longer `wait`, or players can walk through it while it still looks shut.

The **Transform** group of the entities panel has two switches that mirror a mapmodel, so one model can be used in more places:

- **Flip horizontally**: swaps its left and right.
- **Flip vertically**: swaps its top and bottom, turning it over where it stands so it still fills the same height.

Both work before its yaw, pitch and roll, and its collision, shadow and bullet marks flip with it. Any writing on a flipped model reads backwards. A flipped model still spins the way its spin attributes say.

Its animations are mirrored too. A door that swings on its left side swings on its right when flipped horizontally, still towards the same face. To keep the hinge where it is and have the door open the other way, flip it and add 180 to its yaw. Flipped vertically, a door that slides up to open slides down instead, and so does a lift.

Its other flags are in the **Flags** group:

- **Hide on trigger**: disappears while the [trigger](#trigger) it's linked to is on, instead of only losing its collision.
- **No collision**: players and shots go through it.
- **No shadow**: doesn't cast a shadow.
- **No trigger collision**: keeps its collision whatever the trigger it's linked to does.
- **Fullbright**: draws at full brightness, ignoring the lighting.
- **No LOD**: always draws the full detail model, at any distance.
- **Only shadow**: casts a shadow without drawing the model, which still shows in edit mode.
- **Static shadow**: lights keep a cached shadow of it when it's far from the camera, for a model that never moves.

## Map UI

**New** → **Environment entities** → **mapui**

Renders an in-world UI surface on the map (or proximity/visor display when triggered), with orientation, radius, scale, flags, blend, and mode/mutator/variant filters.

## Particles

**New** → **Environment entities** → **particles**

Particles allow you to add fire, rain, lasers, snow, etc.

The `duration` attribute is how many milliseconds particles linked to something like a [trigger](#trigger) or [pusher](#pusher) carry on for once it has set them off or switched them off. `0` uses the trigger's `duration`, or the map's `triggerduration` if there isn't one, and `-1` is none.

The **Tracer** type (`26`) is a clean glowing bar with round ends, for lasers and beams. The **Tracer** section of its editor sets the colour of its core (black for white), how much of its width the core takes up, how soft and how bright its glow is, and how even its width looks from end to end.

## Physics

**New** → **Game entities** → **physics**

Defines a 3D physics zone controlling movement speed (`0`), gravity (`1`), or coasting (`2`) within its box volume (`width`, `length`, `height`, `falloff`), with optional mode, mutator, and map-variant filtering.

## Playerstart

**New** → **Game entities** → **playerstart**

Players spawn from these entities.

## Pusher

**New** → **Game entities** → **pusher**

A pusher entity gives you a push in the direction specified. These can be used for creating jumppads or boosters. The `type` attribute controls how velocity is applied:

- `0` (conditional): applies force only if velocity along each active axis is below the force threshold.
- `1` (additional): adds the force directly to current velocity.
- `2` (redirectional): redirects current velocity into the pusher direction and applies the force.
- `3` (absolute): replaces current velocity with the pusher direction and force.

Two more attributes set its timing in milliseconds, where `-1` is none:

- `wait`: how long before it pushes the same player again, where `0` uses the map's `triggerwait`. Absolute pushers don't wait.
- `duration`: how long its push lasts, where `0` uses the map's `pusherduration`. If it links to another pusher, that one only takes over during this time, and bots don't jump until it ends.

## Rail

**New** → **Environment entities** → **rail**

Entities can be linked to a rail, enabling them to move around the map along connected nodes. These are used for moving SpecTV [cameras](#camera), mapmodels, lights, particles, sounds, triggers, and other dynamic objects.

## Route

**New** → **Game entities** → **route**

The `route` entities are used to add possible paths that the player can follow to complete a lap in [Speedrun](../gameplay/modes/Speedrun) mode.

These are easier to place by turning on **Drop route nodes** in the **Route** section of the **Entities** Tool panel, similar to how [waypoints](Waypoints) are placed.

## Sound

**New** → **Environment entities** → **sound**

Will play a map-specific sound so long as the player is within the radius. By default (size 0), the sound is a point source. Its volume is maximal at the entity's location, and tapers off to 0 at the radius. Radius is always defined as distance from the entity's location. Sound entities can also be linked to other entities, such as mapmodels (allowing you to play a sound when a door is opened).

Looping map sounds play from the match clock, so every player hears the same part of them at the same time.

A sound linked to a [trigger](#trigger), pusher, teleport or anything else that can set it off stays silent until then, and plays once each time. Give it a `duration` in milliseconds to loop it for that long instead, from its beginning. Setting it off again while it's looping starts the time over, but a trigger switching back off doesn't. A sound that has already finished plays again when its trigger switches back off, as with a door closing.

A map sound fades with distance from full volume at its reference distance, by its attenuation, and is silent from where that falloff reaches the player's `soundmapfloor` (2% of full volume by default): about 800 units away with the default reference distance of 16 and attenuation of 100%, and about 400 at 200%. The **No attenuation** and **No distance** flags turn the falloff off, so those sounds are heard everywhere.

### Songs and other long sounds

A map sound is normally loaded whole into memory when the map loads, which is wasteful for a long file such as a song (about 32 MB for three minutes of stereo). Mark its slot as streamed and the file is read a little at a time as it plays instead. Set it with the **Streamed** button beside the slot in the [Environment Tool panel's Sound tab](Environment#map-sounds), or with the last argument of `mapsound` in the map's config:

`mapsound "mymap/jukebox" 1 1 1 -1 -1 1 1`

A streamed sound is a map sound in every other way: it is placed, attenuated, occluded and given environment effects like any other, follows the player's effects volume, and plays whether or not they have music turned on. Only a few streamed sounds play at once (the player's `soundmaxstreams`, 4 by default), the loudest first, and the rest are silent until one of them drops out, so don't count on more than that being heard from one place.

### Making the music yield

Tick **Music yields** in a sound entity's flags and the map's music grows quieter the louder that sound is heard, down to silence at the sound's full volume (within its reference distance), and returns as the sound fades with distance, behind walls or in another sound environment. The music is back to full where the sound has faded to silence, or by the entity's distance clamp if it has one. This works on any sound entity, streamed or not, and is what lets a song playing from a place in the map take over from the map's music as the player walks up to it. Players can turn the effect down or off with `musicyield`.

## Sound Env

**New** → **Environment entities** → **soundenv**

Defines a box-shaped acoustic/reverb zone (`type` environment preset index from Environment Settings, `width`, `length`, `height`, and fade parameters) that applies OpenAL EAX reverb effects to sounds heard inside the zone.

## Teleport

**New** → **Game entities** → **teleport**

A teleport entity does exactly what you'd expect. Linking two of these together will act as arrival/destination for a teleport mechanism.

The `wait` attribute is how many milliseconds pass before the same player can use the teleport again, including one they just arrived at. `0` uses the map's `triggerwait` and `-1` is no wait, which sends a player back and forth between two teleports linked both ways until they step clear.

## Trigger

**New** → **Game entities** → **trigger**

A trigger is used to create events. For example; A proximity trigger will allow you to open a door automatically when a player enters the radius of the trigger entity. Triggers are mostly useful when linked to other entities.

Times are in milliseconds, where `0` uses the map's setting (see [Map physics](Physics#triggers)) and `-1` is none:

- `duration`: how long the trigger, and whatever it sets off, takes to run. Linked mapmodels and particles use it unless they have a `duration` of their own.
- `wait`: how long before the same player can use the trigger again.
- `resetscale`: how many times the duration before the trigger resets itself, where `0` uses the map's. A trigger with a `duration` of `-1` resets by the map's duration.

The `type` sets what using the trigger does:

- `toggle`: each use switches what's linked to it, on or off, for everyone.
- `linked`: a use switches it, and it stays that way until it resets. Using it again puts the reset off.
- `script`: runs the map's `on_trigger_<id>` alias.
- `once`: can be used only once in a match, and never resets.
- `exit`: does nothing to what's linked to it.

The `state` changes how it does that:

- **Inverted**: what's linked to it starts out on, and using the trigger switches it off, such as a door that starts open. Hazards linked to it fire until it's used, instead of only once it has been.
- **One way**: a `toggle` can't be used again until it has reset.
- **Persist**: it doesn't reset by itself.

## Weapon

**New** → **Game entities** → **weapon**

The `weapon` entity is used to place [weapon](../gameplay/weapons/) spawns within a map.

## Wind

**New** → **Environment entities** → **wind**

A wind entity allows a [mapmodel](#mapmodel) with wind vertex painting (and optional linked sound entities) to sway dynamically with simulated wind.

## World Colour

**New** → **Game entities** → **worldcol**

Modifies or blends active world, palette, and material colour slots (`type` blend operation, `flags`, `value` strength, `select` bitmask, `modes`, `muts`, `variant`), useful for dynamic lighting/colour transitions or per-variant styling.

## Linking Entities

See [Entity Tools](Entity-Tools#linking-entities) for the linking keys and menu controls. Common combinations:

- Sounds, particles, and `lightfx` can link to triggers, pushers, teleports, affinities, playerstarts, checkpoints, and rails (sounds can also link to `wind`).
- Triggers can control linked mapmodels (visibility, collision, door animations) or other triggers; `lightfx` link to `light` entities; `worldcol` can link to `light` entities; `rail` nodes link to each other and to moving entities (`camera`, `mapmodel`, `light`, `particles`, `sound`, etc.); `teleport` pairs link together for one-way or two-way travel.
- Each combination supports link modes that determine direction and behaviour.
