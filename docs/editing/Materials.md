---
title: Editing - Materials
layout: docs
origfile: editing/Materials.md
origtitle: Materials
permalink: /docs/editing/Materials
redirect_from:
  - /wiki/editing/Materials/
---
* TOC
{:toc}
Material volumes mark regions of a map that behave or render differently from ordinary geometry: liquids, fog, glass, invisible barriers, climbable surfaces, hazards and lighting masks. Press `F2` to enter or leave edit mode.

Keys here are the default bind preset's. Where the legacy preset differs, it is noted as "legacy"; see [Bind presets](Interface#bind-presets). Applying a material acts on the selection (see [Selecting](Geometry#selecting)).

## Applying materials

- `M` (legacy `Ctrl+M`): open the **Set material volume** pie menu under the cursor. Pick a material to apply it to the selection; **Water**, **Lava**, **Fog** and **Glass** open a second pie menu to choose variant `#1` to `#4`.
- `Ctrl+M` (legacy `M`): toggle the material volume overlay ([`showmat`](../variables/Editing#materials)). Click **Materials** among the [view toggles](Interface#view-toggles) to choose whether **Substances**, **Clips** and **Other** are shown.
- `F7`: open the **Material volumes** Tool panel in its dock (see [Tool panels](Interface#tool-panels)).
- Console: [`editmat`](../variables/Editing#materials) `<type> [filtermat] [filterstyle]`, or the shorthand command for each material below.

| Command | Name | Variants | Effect |
| :--- | :--- | :--- | :--- |
| `air` | Air | — | Removes any material from the selected volume |
| `water` | Water | `water`–`water4` | Liquid volume with surface, depth fog, edge foam and waterfall faces |
| `lava` | Lava | `lava`–`lava4` | Glowing liquid volume that burns actors and players |
| `volfog` | Fog | `volfog`–`volfog4` | Volumetric fog region |
| `clip` | Clip | — | Blocks players and actors; projectiles and particles pass through |
| `death` | Death | — | Instantly kills players and projectiles touching it |
| `alpha` | Alpha | — | Makes cube geometry inside translucent (configured per texture variant via [`valpha`](../variables/Editing#texture-slots)) |
| `glass` | Glass | `glass`–`glass4` | Simple refractive glass surface |
| `noclip` | Noclip | — | Removes collision so players and projectiles pass through solid cubes |
| `ladder` | Ladder | — | Allows climbing vertical geometry inside the volume |
| `hurt` | Hurt | — | Periodically damages players touching it, with optional residual effects |
| `aiclip` | AI-Clip | — | Prevents AI players and the waypoint dropper from entering |
| `nogi` | No-GI | — | Excludes geometry inside from global illumination calculations |

## The Material volumes Tool panel

The top of the Tool panel shows:

- **Material volumes in selection**: lists every material present in the selection (or `<No materials>`). Hover one and click **X** to clear it back to `air`.
- **Set material volume**: opens the same material list menu as `M`.

Below the divider, **Material properties** has tabs for the materials with configurable map settings. **Water**, **Lava**, **Fog volume** and **Glass** show variant buttons `1`–`4` (each coloured with that variant's colour) and a table with **Default** and **Alternate** columns for map variants ([`forcemapvariant`](../variables/General#maps)). **Textures** and **Obituary** apply to both map variants.

Each setting below is also a variable under [World settings](../variables/Editing#world-settings), [Materials](../variables/Editing#materials) or [Map obituaries](../variables/Editing#map-obituaries). Right click a value to copy, paste or reset it.

## Water

### Water surface

- **Enabled**: toggle rendering this water variant.
- **Fog distance**: distance at which water fog reaches full density.
- **Colour**: water surface and fog tint.
- **Reflect colour**: tint for surface reflections.
- **Refract**: refraction strength through the surface.
- **Refract colour**: tint for refracted light.
- **Specular**: specular reflection strength on the surface.
- **Reflect ray step**: step distance for screen-space reflection rays.

### Water sides drawn

- **-X**, **+X**, **-Y**, **+Y**, **Top**: which sides of the volumes are drawn (`waterfaces`). The bottom never is.

### Water deep phase

- **Depth**: depth fog distance beneath the surface.
- **Colour**: deep water tint.
- **Deep fade**: colour the deep phase fades into.

### Water edge

- **Colour**: shoreline foam/edge colour.
- **Fade**: edge fade strength.
- **Distance**: distance from geometry where the edge effect appears.
- **Brightness**: overall edge brightness.
- **Refract brightness**: brightness contribution from refraction.
- **Bump brightness**: brightness contribution from surface bumps.
- **Scale**: edge pattern scale.
- **Accumulation**: edge foam accumulation strength.
- **Speed**: animation speed of the edge effect.

### Water waterfall

- **Scroll X**, **Scroll Y**: waterfall texture scroll speed.
- **Colour**: waterfall tint.
- **Refract**: waterfall refraction strength.
- **Refract colour**: waterfall refraction tint.
- **Specular**: waterfall specular highlight strength.

### Water behavior

- **Boost**: upward boost when leaving or jumping in water.
- **Buoyancy**: upward buoyancy force on actors.
- **Speed**: movement speed multiplier in water.
- **Submerge**: submerge physics factor.
- **Coast**: drag/coast factor in water.
- **Extinguish**: how quickly water extinguishes burning actors.
- **Waterfall dist.**: distance at which waterfalls push actors.
- **Waterfall push**: horizontal push strength from waterfalls.
- **Waterfall speed**: downward pull speed in waterfalls.

### Water textures

Not available online; editing calls `editslot` on the material slot.

- **Surface normal**: normal map for horizontal water surfaces.
- **Waterfall normal**: normal map for vertical waterfall faces.
- **Scale**: texture scale for this variant.

### Water obituary

- **Message**: death message shown when a player dies in this water variant.

### Water shared settings

These apply to every water variant, in both map variants:

- **Waves**: move the water's surface up and down (`vertwater`). Recalculate the map (`F8`, legacy `F4`) after changing it.
- **Wave grid**: size of the grid waves are drawn on near the camera, as a power of two; lower is finer and slower (`watersubdiv`).
- **Caustics scale**: size of the ripples of light under water, `0` for none (`causticscale`).
- **Caustics contrast**: strength of the ripples of light (`causticcontrast`).
- **Caustics darkening**: how much the ripples of light darken what is between them (`causticoffset`).

## Lava

### Lava surface

- **Enabled**: toggle rendering this lava variant.
- **Fog distance**: distance at which lava fog reaches full density.
- **Colour**: lava tint.
- **Glow min.**, **Glow max.**: minimum and maximum glow brightness.
- **Scroll X**, **Scroll Y**: surface texture scroll speed.
- **Specular**: surface specular strength.

### Lava sides drawn

- **-X**, **+X**, **-Y**, **+Y**, **Top**: which sides of the volumes are drawn (`lavafaces`). The bottom never is.

### Lava lavafall

- **Scroll X**, **Scroll Y**: vertical lavafall texture scroll speed.

### Lava behavior

- **Boost**, **Buoyancy**, **Speed**, **Submerge**, **Coast**: movement physics as for [Water behavior](#water-behavior).
- **Lavafall dist.**, **Lavafall push**, **Lavafall speed**: push physics as for waterfalls.
- **Burn delay (ms)**: interval between burn damage ticks.
- **Burn time (ms)**: duration of the burn residual effect.

### Lava textures

Not available online.

- **Surface**: diffuse texture for horizontal lava surfaces.
- **Surface normal**: normal map for horizontal lava surfaces.
- **Lavafall**: diffuse texture for vertical lavafall faces.
- **Lavafall normal**: normal map for vertical lavafall faces.
- **Scale**: texture scale for this variant.

### Lava obituary

- **Message**: death message shown when a player dies in this lava variant.

## Fog volume

### Fog volume surface

- **Enabled**: toggle rendering this fog volume variant.
- **Fog distance**: distance at which the fog reaches full density.
- **Colour**: fog colour.
- **Scroll X**, **Scroll Y**: fog surface texture scroll speed.
- **Texture blend**: opacity of the fog surface texture.
- **Texture colour**: tint for the fog surface texture.
- **Texture type**: **None**, **Evolution** or **Simple**.

### Fog volume deep phase

- **Depth**: deep fog distance inside the volume.
- **Colour**: deep fog colour.
- **Fade colour**: colour the deep phase fades into.

### Fog volume textures

Not available online.

- **Surface**: surface texture for the fog volume.
- **Scale**: texture scale for this variant.

### Fog volume obituary

- **Message**: death message shown when a player dies in this fog volume variant.

## Glass

### Glass surface

- **Enabled**: toggle rendering this glass variant.
- **Colour**: glass tint.
- **Refract**: refraction strength.
- **Specular**: specular highlight strength.

### Glass sides drawn

- **-X**, **+X**, **-Y**, **+Y**, **Top**, **Bottom**: which sides of the volumes are drawn (`glassfaces`).

### Glass textures

Not available online.

- **Normal**: normal map for the glass surface.
- **Scale**: texture scale for this variant.

## Death

### Death obituary

- **Message**: death message shown when a player dies in a `death` volume ([`obitdeath`](../variables/Editing#map-obituaries)).

## Hurt

### Hurt behavior

Values are per [`hurtdamage`](../variables/Editing#materials) / [`hurtresidual`](../variables/Editing#materials); player HP is out of 1000.

- **Damage**: direct damage per tick.
- **Damage delay (ms)**: milliseconds between direct damage ticks.
- **Bleed**: toggle bleeding residual (`hurtresidual` bit 2). Enables **Bleed damage**, **Bleed delay (ms)** and **Bleed time (ms)**.
- **Burn**: toggle burning residual (`hurtresidual` bit 1). Enables **Burn damage**, **Burn delay (ms)** and **Burn time (ms)**.
- **Shock**: toggle shock residual (`hurtresidual` bit 4). Enables **Shock damage**, **Shock stun** (bitmask for slow/lower-gravity/slip effects), **Shock stun fall**, **Shock stun scale**, **Shock stun time (ms)**, **Shock delay (ms)** and **Shock time (ms)**.
- **Corrode**: toggle corrode residual (`hurtresidual` bit 8). Enables **Corrode damage**, **Corrode delay (ms)** and **Corrode time (ms)**.

### Hurt obituary

- **Message**: death message shown when a player dies in a `hurt` volume ([`obithurt`](../variables/Editing#map-obituaries)).

## Keys

| Key | Action |
| :--- | :--- |
| `F7` | Open or close the Material volumes Tool panel |
| `M` | Set material volume pie menu (legacy `Ctrl+M`) |
| `Ctrl+M` | Toggle the material volume overlay (legacy `M`) |
| `KP1`–`KP9` | Apply `air`, `alpha`, `water`, `lava`, `clip`, `noclip`, `aiclip`, `death`, `ladder` directly (`config/setup.cfg`) |

The keys of the material actions (`F7`, `M`, `Ctrl+M`) can be changed in the [Editor bindings](Interface#editor-bindings) Tool panel. The keypad shortcuts (`KP1`–`KP9`) are set in the console with `editbind`.
