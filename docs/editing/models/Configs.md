---
title: Editing - Models - Configs
layout: docs
origfile: editing/models/Configs.md
origtitle: models/Configs
permalink: /docs/editing/models/Configs
redirect_from:
  - /wiki/editing/models/Configs/
  - /docs/editing/Model-Configs/
  - /docs/editing/Model_Configs/
  - /wiki/editing/Model_Configs/
---
* TOC
{:toc}
Model configs are CubeScript files that tell Red Eclipse how to load a 3D model's meshes, textures, shaders, animations, tags, collision, LODs and ragdoll. Every model folder can have a config named after its format (such as `iqm.cfg` or `obj.cfg`).

For exporting models from Blender and high-level loading, see [Models](./). For the full list of every command and animation name, see [Model Commands](Commands). For interactively tuning placement and tags in-game, see [Model Editor](Editor).

## How model configs work

### Supported formats

When Red Eclipse loads a model directory, it tries each supported format in the order below and uses the first one that succeeds:

| Order | Format | Config file | Command prefix | Multiple parts | Multiple meshes | Animations | Default fallback files |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | MD2 | `md2.cfg` | `md2` | No | No | Yes | `tris.md2` + `skin.*` / `masks.*` |
| 2 | MD3 | `md3.cfg` | `md3` | Yes | Yes | Yes | `tris.md3` + `skin.*` / `masks.*` |
| 3 | MD5 | `md5.cfg` | `md5` | Yes | Yes | Yes | `<folder>.md5mesh` + `<folder>.md5anim` |
| 4 | OBJ | `obj.cfg` | `obj` | Yes | Yes | No | `tris.obj` + `skin.*` / `masks.*` |
| 5 | SMD | `smd.cfg` | `smd` | Yes | Yes | Yes | `<folder>.smd` |
| 6 | IQM | `iqm.cfg` | `iqm` | Yes | Yes | Yes | `<folder>.iqm` |

- **Recommended formats:** Use **IQM** for anything that needs animations, bones, tags or ragdolls (players, weapons, vanities, animated props), and **OBJ** for static mapmodels. MD2, MD3, MD5 and SMD are supported for legacy and third-party assets.
- **Format-prefixed commands (`<fmt>*`):** No format has commands unique only to itself. Every `<fmt>*` command is either shared across formats (gated by whether the format supports multiple meshes or multiple parts), shared across vertex formats (`md2`, `md3`, `obj`), or shared across skeletal formats (`md5`, `smd`, `iqm`). Replace `<fmt>` with your format's prefix (`iqm`, `md5`, `smd`, `obj`, `md3` or `md2`).

### Config discovery, paths and execution

- **Config lookup:** For a model at `path/to/model`, the engine looks for `path/to/model/<fmt>.cfg`. If the config does not exist or loads no mesh parts, the engine falls back to loading the format's default files shown in the table above.
- **MD2 exception:** `md2` always loads `tris.md2` (from the model folder or its parent folder) and default `skin.*`/`masks.*` first, and only then runs `md2.cfg` (from the model folder or its parent folder) to apply `mdl*`, `md2anim`, `md2tag` and `md2pitch` overrides.
- **Working directory (`<fmt>dir`):** Relative paths in `<fmt>load`, `<fmt>skin`, `<fmt>bumpmap`, `<fmt>anim` and similar commands resolve against the model's folder by default. Calling `<fmt>dir "other/folder"` switches that base directory for all subsequent commands in the config. Relative `../` paths also work.
- **Scope (`mdl*` vs `<fmt>*`):**
  - `mdl*` commands apply to the **entire model** (all parts and all meshes loaded so far; if no part is loaded yet, skin-related `mdl*` commands trigger the default fallback load first).
  - `<fmt>*` per-mesh commands apply to matching meshes on the **most recently loaded part** only. The `mesh` argument accepts wildcard patterns (`*` matches any sequence of characters, `?` matches one character).
- **Standard CubeScript and `exec`:** Model configs are normal CubeScript, so you can share common setup with `exec "path/to/shared.cfg"`, use variables, or write conditionals.
- **Two-pass execution:** When loading a model, the engine runs its config **twice**—first in a pre-scan pass to queue meshes, textures, animations and LODs for background loading, and then in a second pass to build the model. Keep model configs pure and idempotent: avoid commands with external side effects or mutating global state.

### Texture and mask channels

Model materials use up to five textures per mesh:

- **Diffuse (`<fmt>skin` 2nd arg):** RGB albedo colour; Alpha is used for alpha testing (`alphatest`), dithering (`dither`), or alpha blending (`blendmode 1`).
- **Masks (`<fmt>skin` 3rd arg):** Packs up to four grayscale maps into RGBA:
  - **Red (R):** Specular intensity multiplier (scaled by `spec`).
  - **Green (G):** Glow / self-illumination mask (scaled by `glow`).
  - **Blue (B):** Environment map reflection mask (scaled by `envmap` min/max and Fresnel).
  - **Alpha (A):** Material colour blend factor (inverted: `0` selects `mat2`, `1` selects `mat1`, with `mat3` in the middle when `split > 0`; see `mdlmaterial`).
- **Normal map (`<fmt>bumpmap`):** Tangent-space normal map.
- **Decal (`<fmt>decal`):** Overlay texture blended over the diffuse colour (alpha-blended when the texture has an alpha channel, additive otherwise).
- **Mixer (`<fmt>mixertex`):** Four-channel RGBA mask that blends all four dynamic material colour slots at once (R = material 1, G = material 2, B = material 3, A = material 4; `0` applies that slot's colour, `1` leaves the previous colour untouched).

### Dynamic material colour slots

Models worn or carried by players, weapons and mapmodels can tint parts of their surface dynamically using four material slots (numbered `1`–`4` in `mdlmaterial` / `<fmt>material`, where `0` means no tint):

- **Slot 1:** Player body / primary colour (or entity primary colour).
- **Slot 2:** Player accent / secondary colour.
- **Slot 3:** Team colour (or weapon/item colour).
- **Slot 4:** Weapon / item highlight colour (used with `<fmt>mixertex`).

## Worked examples

### Static OBJ mapmodel

A typical prop with a diffuse texture, normal map, separate triangle-collision mesh, entity tinting and LODs (modeled after `data/john/forklift/obj.cfg`):

```
// obj.cfg
objload forklift.obj
objskin * diffuse.png
objbumpmap * normals.png
objtricollide collide

mdlspec 60
mdlscale 25
mdlyaw 90
mdlcolor -1

mdlloderror lod1 0.00357 0xEA99CBCE
mdlloderror lod2 0.02652 0x4A0B1E25
```

- `objtricollide collide` hides the mesh named `collide` from rendering and uses only it for exact triangle collision.
- `mdlcolor -1` lets mapmodel entities tint the model with their entity colour.

### Animated IQM model with shared config

When several character or weapon variants share one skeleton and animation set, give them a shared skeleton name in `iqmload` and `exec` a common config:

```
// actors/player/female/iqm.cfg
iqmload "RE_Player_female.iqm" player
exec "actors/player/player.cfg"

mdllodpixels lod1 191
mdllodpixels lod2 48
```

Inside the shared `actors/player/player.cfg`:

```
iqmdir "actors/player"
exec "actors/player/ragdoll.cfg"

iqmskin * "diffuse.png" "masks.png" 0.5 0.2
iqmbumpmap * "normals.png"

// Tags for weapons, jets and vanities
iqmtag hand.R tag_weapon 0.1 -0.9 0.1 -90 0 -90
iqmtag head tag_head 0 -0.65 0.65

// Hitzones: 0 = head, 1 = torso, 2 = limbs
iqmhitzone 1 "hips shoulder.L shoulder.R"
iqmhitzone 0 "neck"
iqmhitzone 2 "thigh.L.01 thigh.R.01"

// Aim pitching
iqmpitchtarget ribs "idle.iqm" 0
iqmpitchcorrect spine ribs 0.3
iqmpitchcorrect ribs ribs 0.3
iqmpitchcorrect head ribs 0.5 -15 15

// Animations (wildcards match multiple animation names)
iqmanim "idle" "idle.iqm" 24
iqmanim "walk forward" "walk_f.iqm" 30
iqmanim "run*" "run.iqm" 35

// Split upper-body animations onto a second animation part
iqmanimpart "spine"
iqmanim "pistol" "pistol_idle.iqm" 24
iqmanim "pistol primary" "pistol_fire.iqm" 30 1
```

### Multi-part model

Any multiparted format (`iqm`, `md5`, `smd`, `obj`, `md3`) can load multiple meshes and attach one part to a tag on another using `<fmt>link`. Parts are numbered from `0` in the order they are loaded, and `<fmt>*` commands apply to the most recently loaded part:

```
// obj.cfg
// Part 0: base pedestal
objload base.obj
objskin * base_diff.png
objbumpmap * base_norm.png
objtag tag_top 0 0 12 0 0 0

// Part 1: rotating top attached to part 0's tag_top
objload turret.obj
objskin * turret_diff.png
objbumpmap * turret_norm.png
objlink 0 1 tag_top 0 0 0 0 0 0

mdlscale 100
```

### Shading, transparency, material colouring and wind

A foliage prop with alpha-tested leaves, double-sided faces, non-colliding foliage, elliptical trunk collision and wind sway (modeled after `data/vegetation/tree01/obj.cfg`):

```
// obj.cfg
mdlbb 5
mdlscale 20
objload "../tree09/mesh.obj"

objskin bark ../skin_green3.png
objskin leaves ../skin_green3.png
objbumpmap bark ../skin_green3_n.jpg
objbumpmap leaves ../skin_green3_n.jpg

objnoclip leaves 1
objcullface leaves 0
objpitch 1
objcolor * -1

mdlspec -1
mdlalphatest 0.7
mdlellipsecollide 1
mdlwind 0.5
```

For a vanity or weapon with dynamic team/body tinting and subtle wind sway:

```
// iqm.cfg
iqmload mesh.iqm
iqmskin * diff.png mask.png 1.2 0.2
iqmbumpmap * norm.png
iqmmaterial * 1 2

// Or use a 4-channel RGBA mixer texture instead of masks.a:
// iqmmixertex * mixer.png
// iqmmixer * 1

mdlspec 100
mdlgloss 1
mdlwind 0.05
```

For glowing, scrolling or translucent glass/energy surfaces:

```
// md3.cfg
md3load energy.md3
md3skin * energy.png masks.png
md3scroll * 0.2 0 0
md3blend * 0.6
md3blendmode * 1
md3cullface * 0
mdlglow 100 200 1000
mdlfullbright 1
mdlshadow 0
```

### Model LODs

Simpler LOD versions of a model live in subfolders inside the model's directory (for example `lod1/` and `lod2/`), each with its own `<fmt>.cfg`. The parent model's config lists them with `mdllod`, `mdllodpixels` or `mdlloderror`:

```
// Distance-based or explicit pixel-size LODs:
mdllodpixels lod1 192
mdllodpixels lod2 64
```

```
// Shape-error LODs (measured and written automatically by modellodwrite):
mdlloderror lod1 0.00357 0xEA99CBCE
mdlloderror lod2 0.02652 0x4A0B1E25
```

When using `mdlloderror`, run `/modellodwrite path/to/model` in the console after creating or editing `lod1/`, `lod2/`, etc. It measures the visual shape difference against the base model, computes a checksum, and updates the `mdlloderror` lines in the config. Use `/modellodcheck` to verify checksums and `/modellodreport` to inspect triangle counts and switching sizes.

### Ragdoll config

Skeletal models (`iqm`, `md5`, `smd`) can define a ragdoll directly in their config or via `exec "path/to/ragdoll.cfg"`. A ragdoll is built from physics vertices (`rdvert`), triangles (`rdtri`), bone-to-triangle bindings (`rdjoint`), distance constraints (`rdlimitdist`) and hinge/rotation constraints (`rdlimitrot`):

```
// ragdoll.cfg (abbreviated from actors/player/ragdoll.cfg)
rdvert  0.90 -0.62  8.32 1.0   // vertex 0
rdvert -0.86 -0.58  8.34 1.0   // vertex 1
rdvert -0.02 -0.18 10.80 1.0   // vertex 2
rdvert -1.98 -0.81 13.66 1.0   // vertex 3
rdvert  1.98 -0.81 13.66 1.0   // vertex 4
rdvert -0.01  0.04 16.01 1.0   // vertex 5 (head)

rdeye 5

rdtri 3 5 4   // tri 0 (head)
rdtri 3 2 4   // tri 1 (upper torso)
rdtri 2 1 0   // tri 2 (lower torso)

rdjoint 0 2 0 1      // bone 0 bound to tri 2, vertices 0 & 1
rdjoint 1 1 2        // bone 1 bound to tri 1, vertex 2
rdjoint 9 0 3 5 4    // bone 9 (head) bound to tri 0, vertices 3, 5, 4

rdlimitdist 0 1 1.75
rdlimitdist 2 3 3.53
rdlimitrot 1 0 20.0 0.566 0.776 0.011 0.278
```

Ragdoll definitions are shared per skeleton and only loaded once per skeleton.

## Iterating and troubleshooting

- **Reloading without restarting:** Run `/clearmodel path/to/model` (or `/clearmodel` with no arguments to clear all models) in the console, then look at the model again to reload its config and assets.
- **Interactive placement and tags:** Use the [Model Editor](Editor) (`/modeleditor <model>`) to adjust `mdlscale`, `mdltrans`, `mdlyaw`, `mdlpitch`, `mdlroll` and skeletal tags live, then copy the generated config lines into your model config.
- **Testing mapmodels in edit mode:** Run `/mmodel path/to/model` to add it to the current map's mapmodel list.
- **Common pitfalls:**
  - **IQM needs at least one bone:** Static meshes exported to IQM without an armature will fail to load; either add a root bone or export as OBJ.
  - **`mdlenvmap` vs `<fmt>envmap` argument order:** `mdlenvmap` takes `(max, min, cubemap)`, whereas `<fmt>envmap` takes `(mesh, cubemap, min, max)`.
  - **`mdl*` vs `<fmt>*` order:** `<fmt>*` commands only affect the last loaded part. Put `<fmt>skin`, `<fmt>bumpmap`, etc. *after* the `<fmt>load` they belong to.
  - **Paths after `<fmt>dir`:** Changing `<fmt>dir` changes the base path for all later `<fmt>*` file arguments in the same config (including after an `exec`).
  - **Collision modes:** `mdlcollide 1` (OBB), `mdlellipsecollide 1` (cylinder/ellipse), `mdltricollide` (per-triangle BIH) and `<fmt>tricollide` (dedicated collider mesh) replace each other; set only the one you want.
  - **Entity colour tinting:** Pass `mdlcolor -1` (or `<fmt>color * -1`) when you want a mapmodel's entity colour attribute to tint the model.

## See also

- [Model Commands](Commands) - Complete reference of every `mdl*`, `<fmt>*`, LOD, ragdoll and registration command, plus valid animation names.
- [Models](./) - Exporting OBJ and IQM models from Blender, mapmodels and player vanities.
- [Model Editor](Editor) - Interactive tool for tuning placement and tags in-game.
- [Entity Tools](../Entity-Tools#map-model-slots) - Managing map model slots in edit mode.
- [Editing variables](../../variables/Editing) - Runtime LOD and model rendering variables.
