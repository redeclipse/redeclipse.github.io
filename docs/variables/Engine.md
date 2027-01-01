---
title: Variables - Engine
layout: docs
origfile: variables/Engine.md
origtitle: Engine
permalink: /docs/variables/Engine
redirect_from:
  - /wiki/variables/Engine/
---
* TOC
{:toc}
The engine's own settings, and the values it reports.

## Engine settings

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `maxfps` | caps the maximum framerate at the given value; note that vsync will cap at monitor refresh if enabled | `value` |
| `assetstats` | shows what the game's assets take in GPU and system memory, how long the map took to load, and the most loading has held up a frame since; also prints how each load spent its time as it ends; not saved | `boolean` |
| `assetthreads` | how many worker threads load assets in the background, during play and on loading screens alike;<br>0 = automatic: every core on loading screens, and all but two during play, at least one | `value` |
| `assetsync` | loads everything on the main thread as it is needed instead of on workers in the background, which is slower and only useful for troubleshooting | `boolean` |
| `parallelshaders` | has the driver compile several shaders at once in the background, where it can, instead of one at a time; only useful for troubleshooting | `boolean` |
| `assetuploadtime` | time each frame of play may spend finishing assets loaded in the background; higher shows them sooner, lower keeps the framerate steadier | `milliseconds` |
| `materialise` | how players, items and objectives dissolve as they appear and go away;<br>0 = evenly, as other models do, 1 = in patches with a glowing edge | `value` |
| `materialisesize` | how big the patches are that players, items and objectives dissolve in | `distance` |
| `materialiseedge` | how wide the glowing edge is on players, items and objectives as they dissolve; 0 turns it off | `value` |
| `materialiseglow` | how much the edge glows on players, items and objectives as they dissolve; too much and it blooms to white | `value` |
| `assetbudget` | how much memory the game may take before it lowers the detail of textures, starting with those out of view, then detail in view that is too fine for the screen to show, then the rest of what's in view a step at a time; it is loaded again when there is room or it is needed; covers the graphics card's memory, or the whole game where the graphics chip shares system memory;<br>0 = automatic: 75% of the card's memory, or 35% of system memory | `MiB` |
| `assetreport` | prints everything `assetstats` knows to the console: memory by what it's for and by when it was loaded, what is loading in the background, the time each step of the last load took, what the last map change freed and which of it was needed again, how much of the memory budget is used, what has been evicted for it, in all and lately, and how much of what's in view has lost detail, how many shader programs there are, and the loading and frame times since, before and after spawning, with the longest call to the driver or the disk; 1 then starts those counts again, to measure one part of play | `restart` |
| `assetslowframe` | time spent loading in one frame past which assetstats counts it as slow | `milliseconds` |
| `assetstatinterval` | how often the assetstats readout is updated | `milliseconds` |
| `assetbudgetownshare` | percent of a GPU's own memory that an automatic assetbudget takes | `value` |
| `assetbudgetsystemshare` | percent of system memory that an automatic assetbudget takes when the GPU shares it | `value` |
| `assetbudgetownmin` | a GPU with less memory of its own than this is taken to share system memory, as those that do only have a small part set aside | `MiB` |
| `assetbudgetunknown` | the most GPU memory the game takes when nothing says how much there is | `MiB` |
| `assetbudgetcounted` | percent of the GPU memory the driver gives the game that the game's own count comes to | `value` |
| `assetbudgetsharedcounted` | percent of the memory the driver gives the game that its own count comes to when the GPU shares system memory, on top of assetbudgetshareddriver | `value` |
| `assetbudgetshareddriver` | memory the driver takes for itself, whatever is loaded, when the GPU shares system memory | `MiB` |
| `assetbudgetroom` | percent of the assetbudget that what's in view has to stay under for its detail to come back | `value` |
| `assetbudgettime` | how often memory is checked against the assetbudget | `milliseconds` |
| `assetbudgetstall` | a gap between frames longer than this counts as nothing having been drawn | `milliseconds` |
| `assetbudgetresume` | how long the game draws after a stall before any memory is freed, so what's in view is known again | `milliseconds` |
| `assetjobbytes` | memory each loading thread allows for work running or waiting to be applied | `MiB` |
| `assetjobminbytes` | the least memory allowed for loading work, whatever assetjobbytes comes to | `MiB` |
| `assetjobmaxbytes` | the most memory allowed for loading work, whatever assetjobbytes comes to | `MiB` |
| `assetburstuploadtime` | time each frame may spend finishing assets while a map is still loading behind the menus, if more than assetuploadtime | `milliseconds` |
| `assetbursttime` | how long the pace of assetburstuploadtime lasts at least, for what's asked for once the game has begun | `milliseconds` |
| `loadwaittime` | how often the loading screen is updated while waiting for assets | `milliseconds` |
| `loadmodeltime` | how often the loading screen is updated while loading models | `milliseconds` |
| `progressapplytime` | time given to finished textures each time the loading screen is drawn, so they don't pile up | `milliseconds` |
| `compositesize` | how large composites are drawn, the textures the game draws itself such as fire, scoreboards and signs; those with a size of their own stay at it | `pixels` |
| `compositemindelay` | the shortest time between updates of an animated composite; higher costs less but moves less smoothly, and those with a fixed rate ignore it | `milliseconds` |
| `compositemaxtime` | time each frame may spend drawing composites, though at least one that is due is always drawn; 0 = no limit | `milliseconds` |
| `compositepause` | how long an animated composite can go without being shown before it stops updating; 0 = never stops | `milliseconds` |
| `compositedebug` | prints composites to the console as they are made, and why any fail; only useful for troubleshooting, and not saved | `boolean` |
| `texturerequesttime` | time each frame may spend finding the files of textures that aren't on screen yet | `milliseconds` |
| `assetrequesttime` | how often the game looks at what's likely to be drawn soon, to load it ahead | `milliseconds` |
| `texturefadetime` | how long textures that arrive during play take to fade in | `milliseconds` |
| `textureevictsize` | the size textures are lowered to when they haven't been drawn for a while and memory is short | `pixels` |
| `textureevictmatchsize` | the size textures of bodies, weapons and whatever else the match can show at any moment are lowered to when memory is short | `pixels` |
| `textureevictidle` | how long a texture must go without being drawn before it can be lowered, doubling each time it is | `milliseconds` |
| `textureevictimageidle` | how long an image of the UI or HUD must go without being drawn before it can be freed, doubling each time it is | `milliseconds` |
| `textureevicttime` | time each frame may spend lowering textures | `milliseconds` |
| `texturedetailscenerysize` | the least the textures of scenery in view are lowered to when memory is short; what the match needs uses textureevictmatchsize | `pixels` |
| `texturedetailspare` | pixels of a texture kept for each it needs on screen when memory is short | `value` |
| `texturedetailmargin` | how many times more than texturedetailspare a texture can have before it's lowered, so it doesn't go back and forth | `value` |
| `texturedetailneedtime` | how long the most detail a texture needed counts for | `milliseconds` |
| `texturedetailseen` | how long after it was last drawn a texture still counts as in view | `milliseconds` |
| `texturedetailwait` | time between each stage of lowering textures in view, so what they need and take is known | `milliseconds` |
| `texturedetailhold` | how long after a stage of lowering textures was needed before any is undone, as what's in view keeps changing | `milliseconds` |
| `envmapviewframes` | frames of play for each side of an environment map drawn again; higher costs less | `value` |
| `texturepriorityinterval` | how often a loading map's textures are put in order by what's on screen | `milliseconds` |
| `shaderthreads` | the most threads the driver compiles shaders on, where it can; each holds on to memory, and more than 4 were no faster | `value` |
| `shadersahead` | the most shaders the driver is given to compile at a time during play | `value` |
| `largeviewsize` | most pixels along a side for views larger than the screen, such as screenshots of the map; halved for each step of MSAA past 2 | `pixels` |
| `largeviewtime` | how long the buffers for views larger than the screen are kept without being used | `milliseconds` |
| `touchtexrate` | how often actors and things lying about are checked for the textures they touch | `milliseconds` |
| `vsync` | toggles vertical synchronization (frame pacing to monitor refresh rate) | `boolean` |
| `screenres` | sets the gameplay render resolution | `x y` |
| `screenh` | sets the number of vertical pixels onscreen | `value` |
| `screenw` | sets the number of horizontal pixels onscreen | `value` |
| `fullscreen` | toggles fullscreen or windowed mode | `boolean` |
| `volumetric` | toggles rendering volumetric-tagged lights with volumetrics | `boolean` |
| `volsteps` | sets the number of intensity subdivisions for volumetric lights | `value` |
| `gi` | toggles use of global illumination for maps | `boolean` |
| `ao` | toggles use of ambient occlusion (obscurance) for maps; note that this is called "ambient obscurance" in the code but referred to by its common name of "ambient occlusion" in the UI | `boolean` |
| `fxaa` | toggles fast approximate antialiasing (grease filter) | `boolean` |
| `fxaaquality` | sets quality level of FXAA filter | `value` |
| `msaa` | sets level of multisampling antialiasing (usually in powers of 2) | `value` |
| `tqaa` | toggles temporal antialiasing | `boolean` |
| `smaa` | toggles morphological antialiasing | `boolean` |
| `smaaquality` | sets quality level of morphological AA | `value` |
| `bilinear` | toggles bilinear texture filtering | `boolean` |
| `trilinear` | toggles trilinear texture filtering | `boolean` |
| `aniso` | sets level of anisotropic filtering (usually in powers of 2) | `value` |
| `gscale` | sets engine render scale (percent of native resolution) | `value` |
| `texreduce` | factor by which to reduce the resolution of level textures by | `value` |
| `texcompress` | how large a texture must be, in pixels along its longer side, before it is compressed to save video memory; 0 keeps every texture uncompressed, and applies when textures are next loaded | `value` |
| `maxtexsize` | the largest resolution, in pixels, that map textures, model skins and environment maps are loaded at, with larger ones scaled down; 0 is no limit, and images of the menus and HUD keep their own size | `value` |
| `envmapsize` | resolution (as a power of 2) for the environment maps on a level | `value` |
| `softparticles` | toggles smoothing of particle effects and weapon glows | `boolean` |
| `hazereduce` | how many times to halve the resolution of the buffers haze and haze particles bend the view with: 0 full, 1 half, 2 quarter | `value` |
| `caustics` | toggles light caustic rendering for water volumes | `boolean` |
| `waterreflect` | toggles screenspace surface reflection for water volumes | `boolean` |
| `vertwater` | toggles surface height animation for water volumes | `boolean` |
| `watersubdiv` | size of the grid water waves are drawn on near the camera, as a power of two;<br>lower is finer and slower | `value` |
| `causticscale` | size of the ripples of light under water, 0 = none | `value` |
| `causticcontrast` | strength of the ripples of light under water | `value` |
| `causticoffset` | how much the ripples of light under water darken what is between them | `value` |
| `filltjoints` | toggles whether to fix geometry t-joints (often visible as 'sparklies' in geometry); this should almost always be enabled | - |
| `stains` | toggles bloodstains on map geometry | `boolean` |
| `maxstaintris` | maximum amount of geometry devoted to blood stains | `value` |
| `smfilter` | shadow filtering level | `value` |
| `smsize` | resolution of shadow rendering | `value` |
| `smstaticdist` | distance from the camera beyond which pickups stop animating in cached light shadows | `value` |
| `smalpha` | enables shadows cast by alpha geometry (1 - sunlight, 2 - pointlights) | `value` |
| `rhtaps` | radiance hint taps; sets global illumination resolution | `value` |
| `aotaps` | number of ambient obscurance taps; sets ambient obscurance resolution | `value` |
| `aoiter` | iterations to smooth ambient obscurance over | `value` |
| `gamma` | sets the screen gamma (luminance curve) | `value` |
| `mapeffects` | sets the visibility of level-defined optional mapmodels, lights, particles, and other entities, from 1 (minimal) to 3 (show all) | `value` |
| `winddebug` | shows debug information for wind emitters | `boolean` |
| `windanimdist` | sets the maximum distance for drawing wind animations | `value` |
| `windanimfalloff` | sets the falloff distance for drawing wind animations | `value` |
| `windmaxemitters` | sets the maximum amount of active wind emitters | `value` |
| `windcostdiv` | how often things sample the wind, divided into the cost of the active wind emitters; higher samples more often | `value` |
| `particlewind` | toggles allowing particles to move with the wind (including map wind and explosions) | `boolean` |
| `fileredirect` | reads replacement in place of removed once removed can't be found anywhere; removed can use * and ? wildcards and \| between alternatives, and replacement fills in what they matched as $1 to $9 ($$ is a $);<br>a texture, sky box, model, sound or music a map names that's removed is ported to replacement when the map loads, so saving the map saves it, and colour (0xRRGGBB) tints a diffuse texture's slot;<br>an empty replacement drops removed, so a map slot loses that texture and its shader the part that used it;<br>example: fileredirect "textures/old/*" "textures/new/$1" | `removed replacement [colour]` |
| `fileredirectclear` | removes every redirect made with fileredirect | - |
| `fileredirectlist` | returns every redirect as a list of removed, replacement and colour triples | - |
| `fileredirectmatch` | returns what path is redirected to, one step on and whether or not it exists, or nothing | `path` |
| `fileredirectverbose` | logs each removed file the first time it's redirected | `boolean` |
| `fileredirectmissing` | logs each texture, composite, sound or required model that can't be found and has no redirect, once, to list what needs one | `boolean` |
| `imagecolour` | lists the average colour (0xRRGGBB) of an image, for showing in its place while it loads, with a checksum of its file to tell when it has changed since; alpha is the average, and only given for an image with any transparency; each content pack lists its own in `colours.cfg` | `file colour checksum [alpha]` |
| `findimagecolour` | returns the average colour listed for an image, as changed by any commands in front of its name, or -1 if it isn't listed | `image` |
| `imagecolourline` | prints and copies to the clipboard the `imagecolour` line for an image as it is now, for the `colours.cfg` of its content pack | `file` |
| `imagecolourcheck` | prints which images of a content pack, or all of them, aren't listed with `imagecolour`, have changed since or are gone, returning how many, or -1 if there are no images there | `[pack]` |
| `imagecolourwrite` | writes the `colours.cfg` of a content pack, or of each that is out of date, to the colours folder in your home folder, to copy over the pack's own, returning 1 if every image could be listed; maps/ never has one | `[pack]` |
| `imagecolourwarn` | prints the `imagecolour` line for each image loaded that isn't listed or has changed since | `boolean` |

## Engine values

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `camerapitch` | returns the current camera's pitch as a float precise to seven digits | - |
| `cameraroll` | returns the current camera's roll as a float precise to seven digits | - |
| `camerayaw` | returns the current camera's yaw as a float precise to seven digits | - |
| `cameraposx` | returns the x coordinate of the camera's location as a float precise to seven digits | - |
| `cameraposy` | returns the y coordinate of the camera's location as a float precise to seven digits | - |
| `cameraposz` | returns the z coordinate of the camera's location as a float precise to seven digits | - |
| `getenginestat` | returns an engine value:<br>0:wtr     1:wtr%    2:wvt     3:wvt%    4:evt<br>5:eva     6:ond      7:va       8:gl       9:gb<br>10:oq     11:fps    12:best   13:worst  14:ents<br>15:entsel 16:wp     17:pvs    18:vel     19:m/s<br>20:km/h  21:posx  22:posy   23:posz   24:yaw<br>25:pitch  26:roll    27:selox  28:seloy  29:seloz<br>30:selsx  31:selsy  32:selsz  33:selcx  34:selcxs<br>35:selcy  36:selcys 37:cube   38:mat   39:corner<br>40:orient 41:grid | - |
| `curfps` | the current frame rate, averaged over the last few frames | - |
| `bestfps` | the best frame rate of the last few frames | - |
| `worstfps` | the worst frame rate of the last few frames | - |
| `getfps` | returns the current frame rate, or that of the last frame alone if raw is 1 | `[raw]` |
| `curtime` | milliseconds of game time the last frame took, which is 0 while paused and scaled by timescale | - |
| `lastmillis` | milliseconds of game time since the game started, which stops while paused | - |
| `totalmillis` | milliseconds of real time since the game started | - |
| `elapsedtime` | milliseconds of real time the last frame took | - |
| `paused` | 1 while the game is paused | - |
| `timescale` | the speed game time runs at, as a percentage of real time | - |
| `desktopw` | width of the desktop, in pixels | - |
| `desktoph` | height of the desktop, in pixels | - |
| `refreshrate` | refresh rate of the display the game is on, in hertz | - |
| `renderw` | width the world is rendered at, in pixels | - |
| `renderh` | height the world is rendered at, in pixels | - |
| `hudw` | width the HUD and menus are drawn at, in pixels | - |
| `hudh` | height the HUD and menus are drawn at, in pixels | - |
| `gfxvendor` | the graphics driver's vendor | - |
| `gfxrenderer` | the graphics card, as the driver names it | - |
| `gfxversion` | the graphics driver's OpenGL version string | - |
| `glversion` | the OpenGL version in use, such as 330 for 3.3 | - |
| `glslversion` | the GLSL version in use, such as 330 for 3.30 | - |
| `versionstring` | the game's version, such as 2.1.0 | - |
| `versionmajor` | the major part of the game's version | - |
| `versionminor` | the minor part of the game's version | - |
| `versionpatch` | the patch part of the game's version | - |
| `versionname` | the game's name | - |
| `versionbranch` | the branch the game was built from | - |
| `versionbuild` | the build number of the game, 0 if it was built by hand | - |
| `versionplatname` | the short name of the platform the game is running on | - |
| `versionplatlongname` | the name of the platform the game is running on: windows, macos or linux/bsd | - |
