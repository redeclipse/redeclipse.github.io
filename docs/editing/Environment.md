---
title: Editing - Environment
layout: docs
origfile: editing/Environment.md
origtitle: Environment
permalink: /docs/editing/Environment
redirect_from:
  - /wiki/editing/Environment/
---
* TOC
{:toc}
The **Environment** Tool panel configures the sky, clouds, atmosphere, fog, sunlight, global illumination, heat haze, wind, grass animation, map sounds, sound environments and weather. Click **Environment** on the toolbar or open **Tools** → **Environment panel** (`F5`) to open it in its dock (see [Tool panels](Interface#tool-panels)).

Most tabs display a table with **Default** and **Alternate** columns so both map variants ([`forcemapvariant`](../variables/General#maps)) can have different settings. **Templates** in the top right opens the template wizard (**Temperate**, **Hot**, **Low fog**, **Foggy**, **Overcast**, **Before storm**, **Sandstorm**) with **Mode** (**Day** / **Night**), **Time**, **Clouds**, **Apply as:** **Default** or **Alternate**, and **Close**.

Settings correspond to variables under [World settings](../variables/Editing#world-settings), [Atmosphere](../variables/Editing#atmosphere) and [Wind](../variables/Editing#wind). Right click a value to copy, paste or reset it.

## Skybox

### Skybox

- **Skybox texture**: pick a skybox cubemap from the browser.
- **Blend**: skybox opacity.
- **Overbright**: brightness multiplier for the bright parts of the skybox (`skyoverbright`).
- **Overbright min.**: brightness of the parts darker than the threshold (`skyoverbrightmin`).
- **Overbright threshold**: how bright a part must be before it is brightened towards **Overbright** (`skyoverbrightthreshold`).
- **Yaw**, **Pitch**, **Roll**: static rotation in degrees.
- **Spin yaw**, **Spin pitch**, **Spin roll**: continuous rotation speed.
- **Colour**: skybox colour multiplier.

### Background

- **Colour**: solid background colour drawn behind or without a skybox.

## Cloud layers

Two flat horizontal cloud layers (**Layer 1** uses `cloud*` variables; **Layer 2** uses `env*` variables). Both have the same controls:

### Cloud layer 1

- Cloud layer image picker: pick a cloud layer image.
- **Blend**: layer opacity.
- **Fade**: edge fade strength.
- **Render**: **Worldspace** (rendered as part of the map) or **Skybox** (rendered inside the skybox).
- **Enable shadow**: cast cloud shadows.
- **Shadow strength**: shadow opacity when **Enable shadow** is on.
- **Height**: vertical position (-2 to 2).
- **Scale**: texture scale.
- **Offset X**, **Offset Y**: static texture offset.
- **Scroll X**, **Scroll Y**: scrolling speed.
- **Yaw**: static rotation in degrees.
- **Spin**: continuous rotation speed.
- **Subdivision**: number of polygon edges.
- **Colour**: layer tint.

### Cloud layer 2

Same controls as [Cloud layer 1](#cloud-layer-1) for the second layer.

## Cloud box

### Cloud box

- Cloud box picker: pick a cubemap cloud box.
- **Blend**: opacity.
- **Clip**: vertical cut-off.
- **Yaw**, **Pitch**, **Roll**: static rotation in degrees.
- **Spin yaw**, **Spin pitch**, **Spin roll**: continuous rotation speed.
- **Colour**: tint colour.

## Cloud cylinders

Two cylindrical cloud rings around the horizon (**Layer 1** uses `cloudcylinder*` variables; **Layer 2** uses `envcylinder*` variables):

### Cloud cylinder 1

Same controls as [Cloud layer 1](#cloud-layer-1), plus:

- **Repeats**: number of texture repeats around the ring.
- **Distance**: ring distance (0 to 1).

### Cloud cylinder 2

Same controls as [Cloud cylinder 1](#cloud-cylinder-1) for the second cylinder.

## Atmosphere

### Atmosphere

- **Enable**: turn atmospheric scattering on or off.
- **Order**: draw **Front** or **Back** relative to the skybox.
- **Style**: **Full** scattering or **Sundisk** only.
- **Blend**: opacity.
- **Brightness**: overall brightness multiplier.
- **Density**: air density.
- **Haze**: haze amount in the atmosphere.
- **Height**: how high the atmosphere reaches.
- **Ozone**: ozone absorption amount.
- **Planet size**: curvature scale of the planet.
- **Tint scale**: multiplier for the atmosphere tint.
- **Colour**: atmosphere colour tint.

### Disk

Controls the sun disk drawn by the atmosphere (disabled when **Enable** is off):

- **Size**: disk radius in degrees.
- **Brightness**: disk brightness multiplier.
- **Corona**: halo/corona strength.
- **Colour**: disk tint.

## Fog

### Fog

- **Distance**: distance at which world fog reaches full density.
- **Colour**: world fog colour.

### Dome

- **Cap**: close the top of the fog dome.
- **Block clouds**: hide clouds behind the fog dome.
- **Square opacity**: square the opacity, so the dome thins out faster where it is not fully opaque (`fogdomesquare`).
- **Height**: dome height (-1 to 1).
- **Min opacity**, **Max opacity**: minimum and maximum fog dome opacity.
- **Cut-off**: horizon cut-off.
- **Colour**: fog dome colour.

## Lighting

### Sunlight

- **Yaw**, **Pitch**: sun direction in degrees.
- **From camera**: copy the current camera yaw and pitch into the sunlight direction.
- **Scale**: sunlight brightness multiplier.
- **Colour**: sunlight tint.

### Ambient

- **Skylight**: sky lighting colour for global illumination and ambient shading.
- **Skylight scale**: brightness of the skylight colour (`skylightscale`).
- **Ambient**: base ambient light colour.
- **Ambient scale**: brightness of the ambient colour (`ambientscale`).

### Shadows

- **Near distance**, **Far distance**: distances from the camera between which the sun casts shadows (`csmnearplane`, `csmfarplane`). A higher far distance reaches further but makes shadows coarser.
- **Colour strength**: how strongly transparent geometry colours the shadows it casts (`alphashadowscale`).
- **Coloured**: which lights cast coloured shadows through transparent geometry: **Off**, **Sun** (and lights set to cast them) or **All lights** (`alphashadow`, shared across map variants).

### Volumetric lights

- **Colour**: tint of volumetric lights (`volcolour`).
- **Scale**: brightness of volumetric lights, `0` for none (`volscale`).

### HDR

- **Brightness**: HDR exposure brightness multiplier.

### Flashlight

- **Colour**: player flashlight colour.
- **Brightness**: flashlight intensity level.
- **Radius**: flashlight reach distance.
- **Spotlight**: cone angle in degrees.

## Global illumination

### Global illumination

- **Scale**: overall GI bounce brightness multiplier.
- **Skylight**: skylight illumination strength inside GI.
- **Distance**: bounce distance.
- **Near range**, **Far range**: distances from the camera between which global illumination is worked out (`rhnearplane`, `rhfarplane`). A higher far range reaches further but makes it coarser.

### Ambient occlusion

- **Strength**: darkening strength.
- **Minimum**: minimum brightness in occluded areas.
- **Min. in sunlight**: minimum brightness when **Sunlight** is enabled.
- **Radius**: sampling radius.
- **Sharpening**: edge sharpening factor.
- **Sunlight**: enable ambient occlusion in sunlit areas.

## Haze

### Haze

- **Enable**: turn screen-space heat haze on or off.
- **Blend**: haze opacity.
- **Colour**: haze tint colour.
- **Colour mix**: how strongly **Colour** tints the scene.
- **Min distance**, **Max distance**: distance range where haze appears.
- **Refract small**, **Refract medium**, **Refract large**: distortion strength at three frequencies.
- **Scale X**, **Scale Y**: haze pattern scale.
- **Scroll X**, **Scroll Y**: haze animation scroll speed.
- Noise image picker: noise image used for distortion.
- **Margin**: edge margin.

## Wind

### Wind

- **Interval**: gust cycle length in seconds.
- **Speed**: wind strength.
- **Direction (yaw)**: wind direction in degrees.
- **Anim. cutoff bias**: distance bias for stopping wind animation (shared across map variants).

### Emitters and movement

- **Impulse decay**: how many times its length an impulse of wind, such as an explosion's, takes to die away (`windimpulsedecay`).
- **Movement stir**: how much moving players and objects stir the wind (`winddynentscale`).
- **Emitter falloff**: how quickly a wind emitter's wind weakens with distance (`windattenscale`).
- **Max. speed**: the fastest a wind emitter or moving object can blow (`windspeedmax`).

## Grass

Shared across map variants. Per-texture grass settings are in [Textures](Textures#grass).

- **Anim. interval**: length of one wind animation cycle in seconds.
- **Anim. scale**: how far the wind bends grass blades.

## Sound

### Map sounds

Lists every map sound slot (`mapsoundinfo`).

- Remove button (trash icon, offline only): remove that sound slot. If any sound entity uses it, a prompt says what uses it with a button to select those entities.
- Select button (magnifying glass): select every `sound` entity playing this slot. Also available online.
- **Streamed** (offline only): toggle streaming the file from disk instead of loading it all into memory (for songs and long sounds).
- Slot file name.

Buttons below the list (all offline only except where noted):

- Add button (`+`): pick a sound file from `sounds/` to add as a new slot.
- Remove all button (trash icon): remove every map sound slot when no sound entity uses any (asks first; if any are in use, says what uses them with a button to select them).
- **Remove unused sounds**: ask and remove every map sound slot nothing uses (`mapsoundcull`).
- **Load default sounds**: replace map sound slots with the defaults from `config/map/sounds.cfg` (`loadmapsounds`), keeping sound entities on their sound file where the defaults include it.

### Sound environments

Reverb zones referenced by `soundenv` entities.

- **Fade time**: fade duration in seconds as the player moves between sound environments, inverted from `mapsoundfadespeed` (`0.001 / mapsoundfadespeed`; default `0.001` = `1.0s`, higher fade time fades more slowly).

List of sound environment definitions:

- Remove button (trash icon, offline only): remove that sound environment. If any `soundenv` entity uses it, a prompt says what uses it with a button to select those entities.
- Select button (magnifying glass): select every `soundenv` entity using this environment. Also available online.
- Environment name (click to select and edit below).

Buttons below the list (offline only):

- **New**: add a new sound environment definition.
- **Duplicate**: copy the selected sound environment under a new name.
- **Rename**: rename the selected sound environment.
- Remove all button (trash icon): remove every sound environment when none is in use (asks first; if any are in use, says what uses them with a button to select them).
- **Remove unused**: ask and remove every sound environment nothing uses (`soundenvcull`).
- **Load default sound environments**: reload defaults from `config/map/soundenvs.cfg`, keeping custom definitions intact.

When a sound environment is selected, its parameters appear below in collapsible groups:

- **Gain**: **Total**, **High frequency**, **Low frequency**, **High freq. air absorb.**, **Room attenuation**.
- **Decay**: **Diffusion**, **Time (s)**, **High frequency ratio**, **Low frequency ratio**.
- **Early reflections**: **Gain**, **Delay (s)**.
- **Late reverb**: **Density**, **Gain**, **Delay (s)**.
- **Echo**: **Time (s)**, **Depth**.
- **Modulation**: **Time (s)**, **Depth**.
- **Filter**: **High frequency (Hz)**, **Low frequency (Hz)**.

## Weather

### Weather

- **Type**: particle type for falling drops or flakes.
- **Drop rate**: rate of spawned drops.
- **Fade time**: drop lifetime in milliseconds.
- **Fall speed**: downward gravity on drops.
- **Fall variance**: wind jitter / randomness.
- **Drop size**: particle scale.
- **Tape length**: streak length for tape particles.
- **Colour**, **Drop opacity**: main drop colour and opacity.
- **Hint colour**, **Hint blend**: colour and blend from radiance hints.
- **Envmap colour**, **Envmap blend**: colour and blend from the envmap.
- **Collide**: behaviour on hitting geometry (**Discard**, **Destroy**, **No Collide**, or a stain type).

## Keys

| Key | Action |
| :--- | :--- |
| `F5` | Open or close the Environment Tool panel |
