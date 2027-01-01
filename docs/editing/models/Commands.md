---
title: Editing - Models - Commands
layout: docs
origfile: editing/models/Commands.md
origtitle: models/Commands
permalink: /docs/editing/models/Commands
redirect_from:
  - /wiki/editing/models/Commands/
  - /docs/editing/Model-Commands/
  - /docs/editing/Model_Commands/
  - /wiki/editing/Model_Commands/
---
* TOC
{:toc}
Complete reference for every command available in Red Eclipse model configs (`iqm.cfg`, `obj.cfg`, `md5.cfg`, `smd.cfg`, `md3.cfg`, `md2.cfg`, `ragdoll.cfg`), LOD helpers, external mapmodel/vanity registration commands, and valid animation names.

For how model configs are discovered, mask/mixer channel packing, worked examples and troubleshooting, see [Model Configs](Configs).

## Notation

- `<arg>` — required argument.
- `[arg]` — optional argument (may be omitted).
- `<fmt>` — format prefix (`iqm`, `md5`, `smd`, `obj`, `md3` or `md2`).
- `<mesh>` — mesh name or wildcard pattern (`*`, `?`) matching meshes on the most recently loaded part.

## Model-wide commands (`mdl*`)

These work in any model format's config and apply to the whole model.

### Transforms and tags

| Command | Syntax | Description |
| --- | --- | --- |
| `mdlscale` | `mdlscale <percent>` | Scales the model as a percentage of its exported size (e.g. `100` = 1.0×, `25` = 0.25×). Values `<= 0` reset to `1.0`. |
| `mdlscalef` | `mdlscalef <factor>` | Scales the model by a raw floating-point factor (e.g. `1.0`, `0.25`). |
| `mdltrans` | `mdltrans <x> <y> <z>` | Translates the model's origin by `(x, y, z)` in model units. |
| `mdlyaw` | `mdlyaw <degrees>` | Offsets the model's yaw (rotation around the up/Z axis) in degrees. |
| `mdlpitch` | `mdlpitch <degrees>` | Offsets the model's pitch (tilt forward/back) in degrees. |
| `mdlroll` | `mdlroll <degrees>` | Offsets the model's roll (tilt sideways) in degrees. |
| `mdlspin` | `mdlspin <yaw> [pitch] [roll]` | Continuously spins the model in degrees per second around yaw, pitch and roll. |
| `mdlparenttag` | `mdlparenttag <name> [tx] [ty] [tz] [rx] [ry] [rz]` | Defines a named transform offset (translation `tx, ty, tz` and Euler rotation `rx, ry, rz` in degrees) applied when this model attaches to a parent tag. |

### Rendering, shading and transparency

| Command | Syntax | Description |
| --- | --- | --- |
| `mdlspec` | `mdlspec <percent>` | Sets specular reflection strength as a percentage (`100` = 1.0). Values `<= 0` disable specular (`0.0`). |
| `mdlgloss` | `mdlgloss <level>` | Sets specular glossiness mode (`0`, `1` or `2`; clamped to `[0, 2]`). |
| `mdlglow` | `mdlglow <percent> [delta] [pulse]` | Sets glow intensity (`percent / 100`). Optional `delta` sets the peak glow percentage (`delta / 100`) and `pulse` sets the pulse period in milliseconds. |
| `mdlenvmap` | `mdlenvmap <max> <min> [cubemap]` | Sets Fresnel environment map reflection range (`max`, `min`) and optional cubemap texture path. **Note:** argument order `(max, min, cubemap)` is reversed compared to `<fmt>envmap`. |
| `mdlfullbright` | `mdlfullbright <amount>` | Makes the model ignore world lighting at the given brightness (`> 0`). |
| `mdlcolor` | `mdlcolor <r> [g] [b]` | Multiplies the model's colour by `(r, g, b)`. A negative `r` (conventionally `-1`) enables entity/palette colour tinting. |
| `mdlshader` | `mdlshader <shadername>` | Overrides the model's shader with the named shader. |
| `mdlalphatest` | `mdlalphatest <cutoff>` | Sets the alpha-test discard threshold in `[0.0, 1.0]`. Pixels with `diffuse.a <= cutoff` are discarded. |
| `mdldither` | `mdldither <0\|1>` | Enables (`1`) or disables (`0`) screen-door dithering on the alpha-test cutoff. |
| `mdlblend` | `mdlblend <alpha>` | Sets overall opacity multiplier in `[0.0, 1.0]`. |
| `mdlblendmode` | `mdlblendmode <0\|1>` | Sets transparency mode: `0` = alpha test (cutout), `1` = alpha blend (translucent). |
| `mdlcullface` | `mdlcullface <-1\|0\|1>` | Sets face culling: `> 0` = back-face culling, `0` = double-sided (flips normals on back faces), `< 0` = no culling and normals not flipped. |
| `mdlcullaura` | `mdlcullaura <0\|1>` | Controls whether the model is culled from aura/outline passes (`1` = cull, `0` = render). |
| `mdlshadow` | `mdlshadow <0\|1>` | Enables (`1`, default) or disables (`0`) shadow casting for the model. |
| `mdlalphashadow` | `mdlalphashadow <0\|1>` | Enables (`1`, default) or disables (`0`) alpha-tested shadow casting for transparent skins. |

### Materials, mixers and wind

| Command | Syntax | Description |
| --- | --- | --- |
| `mdlmaterial` | `mdlmaterial <mat1> [mat2] [mat3] [split]` | Maps dynamic material colour slots (`0` = none, `1`–`4` = material slot) onto the mask alpha channel across all meshes. `split` (clamped `[0.0, 1.0]`) adds `mat3` as a middle band when `> 0`. |
| `mdlmixer` | `mdlmixer <0\|1\|2>` | Controls 4-channel RGBA mixer textures across all meshes: `0` = off, `1` = allow mixer, `> 1` = allow and inherit. |
| `mdlwind` | `mdlwind <strength>` | Sets how strongly map wind sways the model (`>= 0`). |
| `mdlwindback` | `mdlwindback <x> <y> <z>` | Sets a unit vector (auto-normalized) blocking wind sway in that direction—useful for banners or foliage hanging against a wall. |

### Collision and bounding boxes

| Command | Syntax | Description |
| --- | --- | --- |
| `mdlcollide` | `mdlcollide <0\|1>` | `0` disables collision (`COLLIDE_NONE`); non-zero enables oriented bounding box collision (`COLLIDE_OBB`) unless another collision mode is already active. |
| `mdlellipsecollide` | `mdlellipsecollide <0\|1>` | `0` disables collision; non-zero enables elliptical cylinder collision (`COLLIDE_ELLIPSE`), ideal for tree trunks and columns. |
| `mdltricollide` | `mdltricollide <0\|1\|modelpath>` | `"0"` disables collision; any non-zero integer enables per-triangle collision (`COLLIDE_TRI`) using this model's geometry. Passing another model's path uses that model's geometry as the triangle collider instead. |
| `mdlbb` | `mdlbb <radius> [height] [eyeheight]` | Overrides the collision bounding box XY radius, collision height, and visual height. |
| `mdlextendbb` | `mdlextendbb <x> <y> <z>` | Extends the model's visibility/culling bounding box by `(x, y, z)`—useful when shaders or wind move vertices outside the static mesh bounds. |

### Query

| Command | Syntax | Description |
| --- | --- | --- |
| `mdlname` | `mdlname` | Returns the path/name of the model currently being loaded (useful inside shared configs loaded via `exec`). |

## LOD commands

LOD config commands register simpler sub-models stored in subdirectories of the model (e.g. `lod1/`, `lod2/`).

| Command | Syntax | Description |
| --- | --- | --- |
| `mdllod` | `mdllod <subfolder> <dist>` | Switches to `<model>/<subfolder>` beyond `dist` world units (converted to a screen-pixel threshold at load). |
| `mdllodpixels` | `mdllodpixels <subfolder> <pixels>` | Switches to `<model>/<subfolder>` when the model's projected screen size falls below `pixels`. |
| `mdlloderror` | `mdlloderror <subfolder> <error> [checksum]` | Switches to `<model>/<subfolder>` when projected pixels fall below `lodmodelerror / error`. Normally generated and maintained by `modellodwrite`. |

### In-game LOD console commands

These are run from the console (not inside model configs) to generate and verify `mdlloderror` entries:

| Command | Syntax | Description |
| --- | --- | --- |
| `modellodwrite` | `modellodwrite [model]` | Measures each LOD subfolder's shape error against the base model, computes checksums, and writes/updates `mdlloderror` lines in the model's config. Omit `model` to process all loaded models. |
| `modellodcheck` | `modellodcheck [model]` | Checks whether existing `mdlloderror` checksums match the current meshes and skins, returning the count of out-of-date LODs (or `-1` on failure). |
| `modellodreport` | `modellodreport [model]` | Prints a CSV-style report of triangle counts, shape errors, measured/used pixel thresholds and coverage for each LOD. |

See [Editing variables](../../variables/Editing) for the runtime LOD variables (`lodmodels`, `lodmodelshadow`, `lodmodelscale`, `lodmodelmargin` and `lodmodelerror`).

## Common format commands (`<fmt>*`)

### Directory (all 6 formats)

| Command | Syntax | Description |
| --- | --- | --- |
| `<fmt>dir` | `<fmt>dir <path>` | Sets the directory used to resolve relative mesh, animation and texture paths for subsequent `<fmt>*` commands. |

### Per-mesh commands (`md3`, `md5`, `obj`, `smd`, `iqm` — not `md2`)

Every command below matches meshes on the **most recently loaded part** using wildcard pattern `<mesh>` (for example `*` for all meshes, or `leaves` for one mesh).

| Command | Syntax | Description |
| --- | --- | --- |
| `<fmt>skin` | `<fmt>skin <mesh> <diffuse> [masks] [envmapmax] [envmapmin]` | Assigns diffuse texture and optional RGBA masks texture to `<mesh>`. When `masks` is provided, optional `envmapmax` and `envmapmin` set the reflection range. |
| `<fmt>bumpmap` | `<fmt>bumpmap <mesh> <normalmap>` | Assigns a tangent-space normal map to `<mesh>`. |
| `<fmt>decal` | `<fmt>decal <mesh> <decaltex>` | Assigns a decal overlay texture to `<mesh>` (alpha-blended if it has an alpha channel, additive otherwise). |
| `<fmt>envmap` | `<fmt>envmap <mesh> <cubemap> [min] [max]` | Assigns a cubemap reflection texture to `<mesh>`, with optional reflection `min` and `max` (applied when `>= 0`). **Note:** argument order `(cubemap, min, max)` differs from `mdlenvmap`. |
| `<fmt>spec` | `<fmt>spec <mesh> <percent>` | Per-mesh specular strength (`percent / 100`, `<= 0` disables). |
| `<fmt>gloss` | `<fmt>gloss <mesh> <level>` | Per-mesh specular glossiness (`0`, `1` or `2`). |
| `<fmt>glow` | `<fmt>glow <mesh> <percent> [delta] [pulse]` | Per-mesh glow intensity (`percent / 100`), optional peak percentage `delta`, and pulse period `pulse` in milliseconds. |
| `<fmt>fullbright` | `<fmt>fullbright <mesh> <amount>` | Per-mesh fullbright override. |
| `<fmt>color` | `<fmt>color <mesh> <r> [g] [b]` | Per-mesh colour multiplier (`-1` enables entity/palette colour tinting). |
| `<fmt>shader` | `<fmt>shader <mesh> <shadername>` | Per-mesh shader override. |
| `<fmt>scroll` | `<fmt>scroll <mesh> <u_speed> [v_speed] [uv_spin]` | Scrolls `<mesh>` UV coordinates (`u_speed`, `v_speed` per second) and optionally spins UVs (`uv_spin`). |
| `<fmt>alphatest` | `<fmt>alphatest <mesh> <cutoff>` | Per-mesh alpha-test discard threshold in `[0.0, 1.0]`. |
| `<fmt>dither` | `<fmt>dither <mesh> <0\|1>` | Per-mesh screen-door dithering on alpha-test cutoff. |
| `<fmt>blend` | `<fmt>blend <mesh> <alpha>` | Per-mesh opacity multiplier in `[0.0, 1.0]`. |
| `<fmt>blendmode` | `<fmt>blendmode <mesh> <0\|1>` | Per-mesh transparency mode: `0` = alpha test, `1` = alpha blend. |
| `<fmt>cullface` | `<fmt>cullface <mesh> <-1\|0\|1>` | Per-mesh face culling (`> 0` = back-face cull, `0` = double-sided, `< 0` = no cull). |
| `<fmt>cullaura` | `<fmt>cullaura <mesh> <0\|1>` | Per-mesh aura/outline pass culling. |
| `<fmt>wind` | `<fmt>wind <mesh> <strength> [bend] [lean]` | Per-mesh wind sway `strength` (`>= 0`), optional height `bend` factor, and directional `lean` factor. |
| `<fmt>material` | `<fmt>material <mesh> <mat1> [mat2] [mat3] [split]` | Per-mesh dynamic material colour slots (`0`–`4`) and optional middle-band `split` (clamped `[0.0, 0.5]`). |
| `<fmt>mixer` | `<fmt>mixer <mesh> <0\|1\|2>` | Per-mesh RGBA mixer enable (`0` = off, `1` = allow, `> 1` = allow and inherit). |
| `<fmt>mixertex` | `<fmt>mixertex <mesh> <mixerfile>` | Assigns a 4-channel RGBA material mixer texture to `<mesh>` and enables mixer shading on it. |
| `<fmt>noclip` | `<fmt>noclip <mesh> <0\|1>` | Excludes (`1`) or includes (`0`) `<mesh>` from triangle collision (e.g. leaves on a tree). |
| `<fmt>tricollide` | `<fmt>tricollide <mesh>` | Marks `<mesh>` as collision-only (hidden from rendering, used for `COLLIDE_TRI`) and disables collision on all other meshes of the part. |

### Part linking (`md3`, `md5`, `obj`, `smd`, `iqm` — not `md2`)

| Command | Syntax | Description |
| --- | --- | --- |
| `<fmt>link` | `<fmt>link <parent> <child> <tagname> [x] [y] [z] [yaw] [pitch] [roll]` | Attaches part index `child` to `tagname` on part index `parent` (0-based load order), with optional translation and rotation offset in degrees. |

## Vertex-model commands (`md2`, `md3`, `obj`)

| Command | Syntax | Formats | Description |
| --- | --- | --- | --- |
| `<fmt>load` | `<fmt>load <file> [smooth]` | `md3`, `obj` | Loads a mesh file as a new model part. Optional `smooth` is a normal-smoothing crease angle in degrees (`0`–`180`; `<= 0` disables smoothing). |
| `<fmt>tag` | `<fmt>tag <tagname> [tx] [ty] [tz] [rx] [ry] [rz]` | `md2`, `md3`, `obj` | Defines a static attachment tag on the most recently loaded part with optional translation and Euler rotation in degrees. |
| `<fmt>pitch` | `<fmt>pitch <scale> [offset] [min] [max]` | `md2`, `md3`, `obj` | Controls how the most recently loaded part pitches with entity pitch: `pitch * scale + offset`, clamped to `[min, max]` (defaults to `±360 * |scale| + offset` when both `min` and `max` are `0`). |
| `<fmt>anim` | `<fmt>anim <anim> <frame> [range] [speed] [priority]` | `md2`, `md3` | Maps animation name/pattern `<anim>` to starting `frame`, frame count `range`, playback `speed` (FPS) and `priority` (integer). |

## Skeletal-model commands (`md5`, `smd`, `iqm`)

| Command | Syntax | Description |
| --- | --- | --- |
| `<fmt>load` | `<fmt>load <file> [skelname] [smooth]` | Loads a skeletal mesh as a new part. Optional `skelname` shares a skeleton (and its animations, tags and ragdoll) across multiple models; when omitted, the mesh filename is used. Optional `smooth` is a crease angle in degrees (`0`–`180`). |
| `<fmt>tag` | `<fmt>tag <bone> <tagname> [tx] [ty] [tz] [rx] [ry] [rz]` | Attaches `tagname` to `<bone>` with optional local translation `(tx, ty, tz)` and Euler rotation `(rx, ry, rz)` in degrees. |
| `<fmt>pitch` | `<fmt>pitch <bone> <scale> [offset] [min] [max]` | Pitches bones matching `<bone>` (wildcard pattern; pass `""` to pitch the whole part) by `pitch * scale + offset`, clamped to `[min, max]`. |
| `<fmt>pitchtarget` | `<fmt>pitchtarget <bone> <animfile> [frame] [min] [max]` | Defines a pitch target on `<bone>` using `frame` from `animfile` as the reference pose, clamped to `[min, max]`. |
| `<fmt>pitchcorrect` | `<fmt>pitchcorrect <bone> <target> <scale> [min] [max]` | Corrects `<bone>`'s orientation relative to an existing pitch target `<target>`, scaled by `scale` and clamped to `[min, max]`. |
| `<fmt>hitzone` | `<fmt>hitzone <id> <bones>` | Assigns hitzone `id` (`0` = head, `1` = torso, `2` = limbs; `< 0` clears) to a space-separated list of bone names (`!bone` excludes a bone and its children). |
| `<fmt>anim` | `<fmt>anim <anim> <animfile> [speed] [priority] [start] [end]` | Binds animation name/pattern `<anim>` to `animfile` on the current animation part. `speed` is FPS, `priority` sets blend priority, and `start`/`end` trim frames (negative values count from the end). |
| `<fmt>animpart` | `<fmt>animpart <bones>` | Starts a new animation part (e.g. upper body vs lower body) driven by a space-separated bone mask (`!bone` excludes). Subsequent `<fmt>anim` calls apply to this part. |
| `<fmt>adjust` | `<fmt>adjust <bone> <yaw> <pitch> <roll> [tx] [ty] [tz]` | Applies a corrective rotation (degrees) and optional translation to `<bone>` for all animations loaded *after* this command. |

## Ragdoll commands (`rd*`)

Ragdoll commands apply to skeletal models (`iqm`, `md5`, `smd`) after `<fmt>load` and are stored on the skeleton (loaded once per shared skeleton).

| Command | Syntax | Description |
| --- | --- | --- |
| `rdvert` | `rdvert <x> <y> <z> [radius]` | Adds a physics vertex at `(x, y, z)` with collision `radius` (defaults to `1.0` when `<= 0`). Vertices are indexed from `0` in definition order. |
| `rdeye` | `rdeye <vert>` | Marks vertex index `vert` as the eye/camera tracking point on the ragdoll. |
| `rdtri` | `rdtri <v1> <v2> <v3>` | Defines a triangle from three vertex indices (`0`-based). Triangles are indexed from `0` in definition order. |
| `rdjoint` | `rdjoint <bone> <tri> [v1] [v2] [v3]` | Binds skeleton bone index `bone` to triangle index `tri`, optionally pinned to 1–3 vertex indices. |
| `rdlimitdist` | `rdlimitdist <v1> <v2> <mindist> [maxdist]` | Constrains the distance between vertices `v1` and `v2` to `[mindist, maxdist]` (`maxdist` defaults to `mindist` if omitted or smaller). |
| `rdlimitrot` | `rdlimitrot <t1> <t2> <maxangle> <qx> <qy> <qz> <qw>` | Limits the relative rotation between triangles `t1` and `t2` to `maxangle` degrees around the middle orientation quaternion `(qx, qy, qz, qw)`. |
| `rdanimjoints` | `rdanimjoints <0\|1>` | Enables (`1`) or disables (`0`) blending animated joint orientations into the ragdoll. |

## External registration commands

These commands are **not** placed inside a model's own `<fmt>.cfg`; they register models from map configs, package configs or the console.

### Mapmodels

Used in map configs and edit mode:

| Command | Syntax | Description |
| --- | --- | --- |
| `mmodel` / `mapmodel` | `mmodel <path>` | Appends the model folder `<path>` to the current map's mapmodel slot list (`mmodel` is a shorthand alias for `mapmodel`). |
| `mapmodelreset` | `mapmodelreset [n]` | Truncates the mapmodel list back to `n` entries (`0` clears all). In edit mode, refuses to remove slots still used by entities. |
| `remmapmodel` | `remmapmodel <index>` | Removes an unused mapmodel slot at `index` and remaps higher entity indices. Returns `1` on success, `0` if in use or invalid. |
| `clearmapmodels` | `clearmapmodels` | Removes all mapmodel slots when no mapmodel entities exist in the map. |
| `mapmodelcull` | `mapmodelcull [from] [to]` | Removes all unused mapmodel slots (or only those in `[from, to]`). |
| `mapmodelindex` | `mapmodelindex [index]` | With no argument, returns the total number of mapmodel slots; with an index, returns that slot's model path. |

### Player vanities

Defined in `data/vanities/package.cfg`:

| Command | Syntax | Description |
| --- | --- | --- |
| `resetvanity` | `resetvanity` | Clears all registered vanity types and vanity items. |
| `vanitytype` | `vanitytype <defaulttag>` | Declares a new vanity slot/zone (0-based index in declaration order) and its default attachment tag (e.g. `"tag_head"`). |
| `vanitytypetag` | `vanitytypetag <index>` | Returns the default tag name for vanity type `index` (or the number of vanity types when `< 0`). |
| `addvanity` | `addvanity <type> <ref> <name> <tag> <cond> <style>` | Registers a vanity item and returns its ID: `type` = vanity zone index, `ref` = model folder under `vanities/`, `name` = display name, `tag` = player attachment tag, `cond` = visibility/gib bitmask, `style` = subfolder/mirroring bitmask. |

**`addvanity` bitmasks:**

- **`cond` (bitwise sum):**
  - `1` — Hide on the first-person body.
  - `2` — Hide when headless / drop as a flying piece on decapitation.
  - `4` — Drop as a flying piece on obliteration.
- **`style` (bitwise sum; subfolder suffixes are appended in ascending bit order):**
  - `1` — Append player privilege level subfolder.
  - `2` — Append player model subfolder (e.g. `male`, `female`, `janitor`).
  - `4` — Append player head subfolder.
  - `8` — Do not mirror on left-handed players (for asymmetric text or centred emblems).

In `data/vanities/package.cfg`, the helper `mkvanity` wraps `addvanity` and also registers the UI preview camera offset, orientation and light pitch.

## Valid animation names

The `<anim>` argument in `<fmt>anim` matches against the list below using wildcards (`*` and `?`). For example, `iqmanim "*" "idle.iqm" 24` binds every animation as a fallback, and `iqmanim "pistol*" "pistol.iqm" 24` matches all six pistol animations.

| Category | Animation names |
| --- | --- |
| **Mapmodels & triggers** | `mapmodel`, `trigger on`, `trigger off` |
| **Idle, death & state** | `idle`, `dead`, `dying`, `pain`, `swim`, `sink`, `edit`, `win`, `lose`, `switch`, `use`, `sprint`, `get up` |
| **Walking & running** | `walk forward`, `walk backward`, `walk left`, `walk right`, `run forward`, `run backward`, `run left`, `run right` |
| **Crouching & crawling** | `crouch`, `crawl forward`, `crawl backward`, `crawl left`, `crawl right`, `crouch jump`, `crouch jump forward`, `crouch jump backward`, `crouch jump left`, `crouch jump right` |
| **Jumping & boosting** | `jump`, `jump forward`, `jump backward`, `jump left`, `jump right`, `boost up`, `boost forward`, `boost backward`, `boost left`, `boost right` |
| **Parkour & melee moves** | `parkour left`, `parkour right`, `parkour up`, `parkour jump`, `vault`, `power slide`, `fly kick`, `drop kick` |
| **Weapons** *(each has base + `primary`, `secondary`, `reload`, `power`, `zoom` — except `sword`, which has no `reload`)* | `claw`, `pistol`, `sword`, `shotgun`, `smg`, `flamer`, `plasma`, `zapper`, `rifle`, `corroder`, `trident`, `grenade`, `mine`, `rocket`, `minigun`, `jetsaw`, `eclipse` |
| **Emotes** | `emote wave`, `emote shrug`, `emote neko`, `emote point`, `emote wag`, `emote headbang`, `emote jump`, `emote guitar`, `emote clap`, `emote punch`, `emote stomp`, `emote hands`, `emote spin`, `emote drum`, `emote march`, `emote twist`, `emote tap`, `emote snap`, `emote lighter`, `emote nod`, `emote look` |

## See also

- [Model Configs](Configs) - How model configs work, worked examples and troubleshooting.
- [Models](./) - Exporting OBJ and IQM models from Blender, mapmodels and player vanities.
- [Model Editor](Editor) - Interactive tool for tuning placement and tags in-game.
- [Entity Tools](../Entity-Tools#map-model-slots) - Managing map model slots in edit mode.
- [Editing variables](../../variables/Editing) - Runtime LOD and model rendering variables.
