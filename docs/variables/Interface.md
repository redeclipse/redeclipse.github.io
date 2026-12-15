---
title: Variables - Interface
layout: docs
origfile: variables/Interface.md
origtitle: Interface
permalink: /docs/variables/Interface
redirect_from:
  - /wiki/variables/Interface/
---
* TOC
{:toc}
Menus, the HUD and the field of view.

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `firstpersonbob` | toggles first-person camera bob effect | `boolean` |
| `firstpersonsway` | toggles first-person camera sway effect | `boolean` |
| `showcrosshair` | 0 = off, 1 = on, 2 = blend depending on current accuracy level | `value` |
| `crosshairweapons` | determines weapon-specific crosshair use (bitwise OR) | `[weapon-specific crosshairs] [weapon colours]` |
| `crosshairtone` | colour of crosshair (when weapon specific colours are not enabled) | `colour` |
| `hitcrosshairtone` | colour of the crosshair as it shows a hit | `colour` |
| `crosshairsize` | size of crosshair (in terms of screen size) | `value` |
| `crosshairscale` | scale of crosshair | `value` |
| `crosshairhitspeed` | how long the crosshair shows a hit on an opponent (milliseconds) | `value` |
| `crosshairblend` | determines crosshair opacity (0 = transparent 1 = opaque) | `value` |
| `crosshairaccamt` | determines blend by accuracy level intensity (when blend by accuracy is enabled) | `value` |
| `crosshairflash` | determines how the crosshair shows your health;<br>0 = off<br>&1 = flash red when below spawn health<br>&2 = colour from red to yellow as health rises, the usual colour at spawn health, and green when above it | `value` |
| `crosshairthrob` | determines scale of crosshair throb (size change) effect (like while gaining health) | `value` |
| `crosshair` | name of the crosshair shape, from config/ui/pointers/crosshairs | `string` |
| `crosshairhitthick` | how much the crosshair thickens as a hit effect, in terms of the crosshair's size | `value` |
| `showhitmarker` | shows ticks bursting out from the crosshair as your damage lands | `boolean` |
| `hitmarkertime` | how long the hit marker lasts | `milliseconds` |
| `hitmarkersize` | size of the hit marker (in terms of screen size) | `value` |
| `hitmarkercolour` | colour of the hit marker's ticks | `colour` |
| `hitmarkercore` | colour of the core of the hit marker's ticks | `colour` |
| `crosshairdemo` | cycles through every crosshair shape, one a second | `boolean` |
| `pointeroutline` | width of the dark outline around crosshairs, cursors and ammo clip rounds, in percent of their size | `value` |
| `pointeroutlinefade` | how far the dark outline fades out, in percent of the size | `value` |
| `pointeroutlineblend` | opacity of the dark outline | `value` |
| `pointergap` | space left between the crosshair, the indicator, the circle bar and the ammo clip (in terms of screen size) | `value` |
| `pointermorphtime` | how long a crosshair or cursor takes to change smoothly into another, except when switching weapons, which takes as long as the switch | `milliseconds` |
| `cursorpointer` | name of the cursor shape, from config/ui/pointers/cursors | `string` |
| `cursoraccent` | colour of the cursor's arrow | `colour` |
| `cursorhoveraccent` | colour of the cursor's arrow while over something that can be clicked | `colour` |
| `cursorhoverscale` | size of the cursor while over something that can be clicked, relative to its usual size | `value` |
| `clipgroupscale` | smallest size of ammo clip rounds, relative to their full size, before large clips gain rings or are grouped | `value` |
| `clipgroup` | how large ammo clips stay legible;<br>0 = more rings, up to clipmaxrings<br>1 = each round shown stands for several | `value` |
| `clipmaxrings` | most rings a large ammo clip may use before its rounds shrink | `value` |
| `showfps` | display the frames per second counter on the hud;<br>0 = no display<br>1 = display average fps<br>2 = display average fps and best and worst difference<br>3 = display average fps and fps range<br>4 = display average fps and average/worst frametimes | `value` |
| `showloadinglogos` | display logos while not in game | `boolean` |
| `showconsole` | display console messages in the hud without opening the console, will prevent lines from fading;<br>0 = off, 1 = only while editing, 2 = always | `value` |
| `clearconsole` | clears the selected console output;<br>-1: all<br>0: debug<br>1: event<br>2: frag<br>3: chat | `console-index` |
| `showminimap` | toggle minimap visibility | `boolean` |
| `hudblend` | how solid the hud's information is: text, icons and bars, multiplied into their pulses and fades | `value` |
| `hudbackblend` | how solid the dark backings behind the hud's information are | `value` |
| `worlduibackblend` | how solid the dark backings behind the labels over players, items and objectives are | `value` |
| `hudoutline` | width of the dark edge around icons that have outline copies, on the hud and over players, items and objectives, in the pie menu and on the scoreboard, 0 = none, drawn as they are | `value` |
| `hudstreak` | sweep a line of light across your icon, objective icons and a weapon you pick up, as it sweeps across what they stand for | `boolean` |
| `radarblipsize` | size player blips are drawn on the radar, in terms of screen size, their shapes about two thirds of it, leaving room for the outline | `value` |
| `radarblipsizelarge` | size objective and weapon blips are drawn on the radar, in terms of screen size, their shapes about two thirds of it, leaving room for the outline | `value` |
| `radaroutline` | width of the dark outline around blips on the radar, which a player's low health, burning, bleeding or other status effect tints, 0 = no outline | `value` |
| `radarallyblend` | opacity of teammates on the radar, which are drawn beneath enemies | `value` |
| `radarfalloff` | how much smaller and fainter blips get towards the edge of the radar's range | `value` |
| `radarweapons` | which weapons lying at their spawns or dropped show on the radar;<br>1 = super weapons<br>2 = grenades and mines<br>4 = other weapons you could pick up now<br>8 = the other weapons<br>16 = other weapons you could pick up now and are out of or low on ammo for, see weaponlowammo | `bitfield` |
| `radarplayersmax` | how far away players show on the radar, 0 = as far as it goes | `distance` |
| `radaraffinitiesmax` | how far away objectives show on the radar, 0 = any distance | `distance` |
| `radarweaponsmax` | how far away weapons show on the radar, 0 = as far as it goes | `distance` |
| `radarbandweapons` | which weapons go in the band around the edge of the radar, as radarweapons, the rest placed by distance inside it | `bitfield` |
| `radarbandunlimited` | which weapons in the band around the edge of the radar show however far away they are, beyond radarweaponsmax and radarmaxdist, as radarweapons | `bitfield` |
| `weaponlowammo` | how little ammo you hold for a weapon, as a share of a full load, before the radar, minimap and bearing count you as low on ammo for it | `value` |
| `radarnames` | which blips on the radar are labelled;<br>1 = objectives<br>2 = players<br>4 = weapons | `bitfield` |
| `radarweaponnames` | which weapons on the radar are labelled, when radarnames has 4, as radarweapons | `bitfield` |
| `radarstreak` | sweep a line of light across blips on the radar as it sweeps across their players, objectives and weapons | `boolean` |
| `radarband` | what sits in a band around the edge of the radar by its direction alone, however far away, with the compass when either does, and leaves it once close enough to take;<br>1 = objectives<br>2 = weapons | `bitfield` |
| `radarchevrons` | when objectives and weapons on the radar get a white chevron pointing the way they lie;<br>0 = never<br>1 = in the band<br>2 = out of the band<br>3 = always | `value` |
| `radarchevronscale` | how much bigger than an objective or weapon blip on the radar its chevron is drawn, so it sits clear of it | `value` |
| `radarweaponchevrons` | which weapons on the radar get chevrons, as radarweapons | `bitfield` |
| `radarelevation` | how far above or below you a player must be for their blip on the radar to get a tick pointing up or down, 0 = never | `distance` |
| `radarplayerdot` | size of the dot in each player's blip on the radar, in their body colour, as a share of the blip, 0 = none | `value` |
| `radarplayerdotoutline` | width of the ring around the dot in each player's blip on the radar, in their accent colour | `value` |
| `minimapblipsize` | size player blips are drawn on the minimap, in terms of screen size, their shapes about two thirds of it, leaving room for the outline | `value` |
| `minimapblipsizelarge` | size objective and weapon blips are drawn on the minimap, in terms of screen size, their shapes about two thirds of it, leaving room for the outline | `value` |
| `minimapoutline` | width of the dark outline around blips on the minimap, which a player's low health, burning, bleeding or other status effect tints, 0 = no outline | `value` |
| `minimapallyblend` | opacity of teammates on the minimap, which are drawn beneath enemies | `value` |
| `minimapfalloff` | how much smaller and fainter blips get towards the edge of the minimap's range | `value` |
| `minimapweapons` | which weapons lying at their spawns or dropped show on the minimap;<br>1 = super weapons<br>2 = grenades and mines<br>4 = other weapons you could pick up now<br>8 = the other weapons<br>16 = other weapons you could pick up now and are out of or low on ammo for, see weaponlowammo | `bitfield` |
| `minimapplayersmax` | how far away players show on the minimap, 0 = as far as it goes | `distance` |
| `minimapaffinitiesmax` | how far away objectives show on the minimap, 0 = any distance | `distance` |
| `minimapweaponsmax` | how far away weapons show on the minimap, 0 = as far as it goes | `distance` |
| `minimapnames` | which blips on the minimap are labelled;<br>1 = objectives<br>2 = players<br>4 = weapons | `bitfield` |
| `minimapweaponnames` | which weapons on the minimap are labelled, when minimapnames has 4, as minimapweapons | `bitfield` |
| `minimapstreak` | sweep a line of light across blips on the minimap as it sweeps across their players, objectives and weapons | `boolean` |
| `minimapelevation` | how far above or below you a player must be for their blip on the minimap to get a tick pointing up or down, 0 = never | `distance` |
| `minimapplayerdot` | size of the dot in each player's blip on the minimap, in their body colour, as a share of the blip, 0 = none | `value` |
| `minimapplayerdotoutline` | width of the ring around the dot in each player's blip on the minimap, in their accent colour | `value` |
| `bearingblipsize` | size player blips are drawn on the bearing bar, in terms of screen size, their shapes about two thirds of it, leaving room for the outline | `value` |
| `bearingblipsizelarge` | size objective and weapon blips are drawn on the bearing bar, in terms of screen size, their shapes about two thirds of it, leaving room for the outline | `value` |
| `bearingoutline` | width of the dark outline around blips on the bearing bar, which a player's low health, burning, bleeding or other status effect tints, 0 = no outline | `value` |
| `bearingallyblend` | opacity of teammates on the bearing bar, which are drawn beneath enemies | `value` |
| `bearingfalloff` | how much smaller and fainter blips get towards the edge of the bearing bar's range | `value` |
| `bearingweapons` | which weapons lying at their spawns or dropped show on the bearing bar;<br>1 = super weapons<br>2 = grenades and mines<br>4 = other weapons you could pick up now<br>8 = the other weapons<br>16 = other weapons you could pick up now and are out of or low on ammo for, see weaponlowammo | `bitfield` |
| `bearingplayersmax` | how far away players show on the bearing bar, 0 = as far as it goes | `distance` |
| `bearingaffinitiesmax` | how far away objectives show on the bearing bar, 0 = any distance | `distance` |
| `bearingweaponsmax` | how far away weapons show on the bearing bar, 0 = as far as it goes | `distance` |
| `bearingnames` | which blips on the bearing bar are labelled;<br>1 = objectives<br>2 = players<br>4 = weapons | `bitfield` |
| `bearingweaponnames` | which weapons on the bearing bar are labelled, when bearingnames has 4, as bearingweapons | `bitfield` |
| `bearingstreak` | sweep a line of light across blips on the bearing bar as it sweeps across their players, objectives and weapons | `boolean` |
| `bearingelevation` | how far above or below you a player must be for their blip on the bearing bar to get a tick pointing up or down, 0 = never | `distance` |
| `bearingplayerdot` | size of the dot in each player's blip on the bearing bar, in their body colour, as a share of the blip, 0 = none | `value` |
| `bearingplayerdotoutline` | width of the ring around the dot in each player's blip on the bearing bar, in their accent colour | `value` |
| `showhud` | toggle heads up display visibility | `boolean` |
| `spectvpace` | how quickly SpecTV cuts between shots and changes who it watches;<br>1 = calm, 2 = normal, 3 = busy | `value` |
| `spectvhud` | what SpecTV shows over the view;<br>0 = the followed player's own HUD, 1 = a broadcast HUD of a score bug, name straps and a ticker of frags and events | `value` |
| `spectvsmooth` | how gently SpecTV turns, moves and zooms, as a multiple of its usual settling times; higher is gentler but slower to keep up | `value` |
| `spectvfollowself` | while you wait to respawn, SpecTV shows your killer, then your team;<br>0 = off, 1 = not in duel or survivor, 2 = always | `value` |
| `spectvfollow` | keeps this player as the one SpecTV watches, or lets SpecTV choose again when given none | `cn` |
| `spectvfollowing` | the player SpecTV keeps watching, -1 when SpecTV chooses | `cn` |
| `spectvaimpointtime` | seconds the point SpecTV aims at takes to settle on a Subject that moved, before spectvsmooth | `seconds` |
| `spectvaimturntime` | seconds SpecTV's view takes to settle on the point it aims at, before spectvsmooth | `seconds` |
| `spectvaimturnmax` | fastest SpecTV's view turns, in degrees a second | `value` |
| `spectvaimdeadzone` | how many degrees the point SpecTV aims at can drift from the middle of the view before the view turns | `degrees` |
| `spectvaimopponent` | how far towards the opponent SpecTV aims, so the Subject and opponent are both framed; 0 = at the Subject, 1 = at the opponent | `value` |
| `spectvaimlead` | seconds of movement SpecTV aims ahead of a Subject with no opponent | `seconds` |
| `spectvshotmin` | shortest SpecTV holds a Shot whose Subject is in frame but hidden, at normal spectvpace | `milliseconds` |
| `spectvshotmax` | longest SpecTV holds one Shot before cutting, at normal spectvpace | `milliseconds` |
| `spectvhold` | shortest SpecTV keeps watching one Subject before changing to a more interesting one, at normal spectvpace | `milliseconds` |
| `spectvsubjectaftermath` | how long SpecTV holds on a Subject's death, framing the killer | `milliseconds` |
| `spectvintermwinner` | how long SpecTV shows the winner at intermission, each time it returns to them | `milliseconds` |
| `spectvintermrunnerup` | how long SpecTV shows each runner-up at intermission, between returns to the winner | `milliseconds` |
| `spectvintermpodium` | how many players from the top SpecTV shows at intermission, winner included | `value` |
| `spectvfadetime` | how long SpecTV fades in from black on a change of context, such as starting to watch or the match ending | `milliseconds` |
| `spectvtourdelay` | how long SpecTV waits with nobody to watch, such as on an empty server, before touring the map | `milliseconds` |
| `spectvgentime` | seconds a Generated shot's camera takes to catch up with the action, before spectvsmooth | `seconds` |
| `spectvshotchaseturn` | seconds a chase takes to swing round behind the Subject's change of direction, before spectvsmooth | `seconds` |
| `spectvshotchasedist` | how far a chase trails behind the Subject | `distance` |
| `spectvshotchasepitch` | how many degrees above the Subject a chase looks down from | `degrees` |
| `spectvgenshoulderrange` | an opponent nearer than this can be shown over the Subject's shoulder, 0 = never | `distance` |
| `spectvgenshoulderback` | how far behind the Subject a shoulder shot sits | `distance` |
| `spectvgenshoulderside` | how far to the side of the Subject a shoulder shot sits | `distance` |
| `spectvgenshoulderup` | how far above the Subject a shoulder shot sits | `distance` |
| `spectvgenwidedist` | how far from the action a wide shot is placed | `distance` |
| `spectvgenorbitmin` | an orbit nearer the action than this has no room | `distance` |
| `spectvgenorbitspeed` | how fast an orbit circles the action, in degrees a second | `value` |
| `spectvshotidealdist` | the distance that frames a player best | `distance` |
| `spectvzoommin` | how many degrees a Map camera can narrow its view to, to frame a distant Subject | `degrees` |
| `spectvzoomtime` | seconds a Map camera's zoom takes to settle, before spectvsmooth | `seconds` |
| `spectvzoomlost` | seconds a Map camera's zoom takes to widen back out from a Subject hidden behind something, before spectvsmooth | `seconds` |
| `spectvzoomopponent` | how many times wider than the gap between the Subject and opponent a Map camera keeps its view, 0 = frame the Subject alone | `value` |
| `spectvshotmapcambias` | a Generated shot's score is multiplied by this when weighed against Map cameras; below 1 favours Map cameras | `value` |
| `spectvshotfloor` | no Shot is cut sooner than this, and only then when the Subject is out of frame | `milliseconds` |
| `spectvshotlost` | SpecTV cuts once the Subject has been out of frame this long, longer when spectvsmooth is above 1 | `milliseconds` |
| `spectvshothidden` | SpecTV cuts once the Subject has been in frame but behind something this long, once the Shot is past spectvshotmin | `milliseconds` |
| `autoscores` | 1 = when dead, 2 = also in spectv, 3 = and in waittv too | `value` |
| `scoresdelay` | otherwise use respawn delay | `milliseconds` |
| `showlaptimes` | 0 = off, 1 = only player, 2 = +humans, 3 = +bots | `value` |
| `muzzleflash` | 0 = off, 1 = only other players, 2 = only thirdperson, 3 = all | `value` |
| `radarhardaffinity` | 0 = no radar in hard, 1 = affinity only radar in hard | `value` |
| `animationinterpolationtime` | sets the duration in milliseconds of animation blending | `value` |
| `addpostfx` | adds this effect to the post-processing stack | `value` |
| `setpostfx` | replaces all the current post-processing effects with this one | `value` |
| `clearpostfx` | clears all post-processing effects | - |
| `followdead` | 0 = never, 1 = in all but duel/survivor, 2 = always | `value` |
| `specmode` | 0 = float, 1 = tv | `value` |
| `waitmode` | camera while waiting to respawn;<br>0 = float, 1 = tv | `value` |
| `deathcamstyle` | 0 = no follow, 1 = follow attacker, 2 = follow self | `value` |
| `zoomdefault` | -1 = last used, else defines default level | `value` |
| `zoomscroll` | 0 = stop at min/max, 1 = go to opposite end | `value` |
| `showpresence` | 0 = never show join/leave, 1 = show only during game, 2 = show when connecting/disconnecting | `value` |
| `showpresencehostinfo` | 0 = do not show host info in join/leave messages, 1 = show host info in join/leave messages when at an appropriate privilege level | `value` |
| `showteamchange` | 0 = never show, 1 = show only when switching between, 2 = show when entering match too | `value` |
| `showtimestyle` | determines display style of remaining game time; 0 = seconds only, 1 = (minutes):(seconds to the thousandths place), 2 = (minutes):(seconds to the tenths place), 3 = (minutes):(seconds), no decimals, 4 = (minutes)m(seconds)s | `value` |
| `showrealtime` | toggles display of local real time beneath gameplay time | `boolean` |
| `deathanim` | 0 = hide player when dead, 1 = old death animation, 2 = ragdolls, 3 = ragdolls, but hide in duel/survivor | `value` |
| `deathfade` | 0 = don't fade out dead players, 1 = fade them out | `value` |
| `bloodsize` | sets the size of blood splatter | `value` |
| `bloodfade` | determines the time (in milliseconds) for blood stains to disappear | `value` |
| `bloodscale` | determines the multiplier for blood droplets shed when taking damage | `value` |
| `bloodsparks` | adds bubble like blood droplets, use with nogore = 1 | `value` |
| `nogore` | 0 = gore is present, 1 = no blood | `value` |
| `gibfade` | determines the time (in milliseconds) for giblets (body parts) to disappear | `value` |
| `gibelasticity` | determines the coefficient of restituition for giblets (body parts) hitting walls or other surfaces | `value` |
| `gibrelativity` | determines the factor by which player velocity is transfered to giblets (body parts) upon death | `value` |
| `gibliquidcoast` | determines the speed at which giblets (body parts) can coast through liquids | `value` |
| `damagedivisor` | damage and health values are displayed divided by this value | `value` |
| `damageinteger` | determines if health and damage values are displayed as integers;<br>0 = display as floats, 1 = display rounded to next integer | `value` |
| `hudsize` | sets the size of the entire hud as a whole, this includes both consoles, menus, inventory, etc | `value` |
| `zoomsensitivity` | determines aiming/look sensitivity while zoomed in with the rifle | `value` |
| `sensitivity` | determines scale by which to multiply mouse input for camera orientation ingame | `value` |
| `yawsensitivity` | determines scale factor for yaw (left/right pan) movement | `value` |
| `pitchsensitivity` | determines scale factor for pitch (up/down tilt) movement | `value` |
| `sensitivityscale` | determines scale factor for all types of mouse sensitivity | `value` |
| `mousesensitivity` | determines scale by which to multiply mouse input for cursor position in menus | `value` |
| `mouseaccel` | determines how much mouse look speeds up with faster mouse movement, 0 disables acceleration; uses the same values as cl_mouseAccel in Quake Live | `value` |
| `mouseaccelexp` | determines the acceleration curve; 2 is linear, above 2 accelerates more at higher speeds, between 1 and 2 gives logarithmic curves, 1 adds a constant boost once past the offset; uses the same values as cl_mouseAccelPower in Quake Live | `value` |
| `mouseacceloffset` | determines the mouse speed (counts per millisecond) that must be exceeded before acceleration starts, negative values accelerate more at lower speeds; uses the same values as cl_mouseAccelOffset in Quake Live | `value` |
| `mouseaccelsenscap` | determines the maximum sensitivity acceleration can reach, keeping fast flicks under control, 0 disables the cap; like sensitivity, this is the Quake Live cl_mouseSensCap multiplied by 2.2 at the default sensitivityscale | `value` |
| `entityedituiselmaxdist` | maximum distance at which the entityedit world interface is drawn for selected entities, 0 = no limit | `distance` |

`<hud>` is one of these HUD and world UI elements: `player`, `playeroverlay`, `capture`, `captureflag`, `defend`, `bomber`, `entityedit`, `entityitem`, `entityproj`.

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `<hud>ui` | surface the `<hud>` world interface is drawn on, -1 = off | `value` |
| `<hud>uiyaw` | yaw of the `<hud>` world interface, -1 = face the camera | `degrees` |
| `<hud>uipitch` | pitch of the `<hud>` world interface | `degrees` |
| `<hud>uiscale` | scale of the `<hud>` world interface when not drawn in the world | `value` |
| `<hud>uiworld` | scale of the `<hud>` world interface when drawn in the world | `value` |
| `<hud>uimaxdist` | maximum distance at which the `<hud>` world interface is drawn, 0 = no limit | `distance` |
| `<hud>uidetentyaw` | yaw angle the `<hud>` world interface snaps to | `degrees` |
| `<hud>uidetentpitch` | pitch angle the `<hud>` world interface snaps to | `degrees` |
| `entityedituiselmaxdist` | maximum distance at which the entityedit world interface is drawn for selected entities, 0 = no limit | `distance` |

SpecTV's director weighs who to watch and which Shot to cut to with these. They work together, so changing one shifts the balance against the rest.

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `spectvinterestdecay` | seconds for a player's heat, built from the damage and kills below, to fall to about a third | `seconds` |
| `spectvinterestdealt` | heat a player gains for each 100 damage they deal | `value` |
| `spectvinteresttaken` | heat a player gains for each 100 damage they take | `value` |
| `spectvinterestkill` | heat a player gains for a kill | `value` |
| `spectvinterestmultikill` | more heat for each further kill soon after the last | `value` |
| `spectvinterestspree` | interest for each kill in a player's current spree | `value` |
| `spectvinterestengaged` | interest for a player with an enemy close and in sight | `value` |
| `spectvinterestcarrier` | interest for a player carrying an Objective | `value` |
| `spectvinterestcontest` | interest for a player on a point being fought over | `value` |
| `spectvinterestspeed` | interest for a player moving fast, in full at a fast run | `value` |
| `spectvinterestloose` | interest for an Objective nobody carries, once dropped or thrown | `value` |
| `spectvinterestloosemoving` | more interest for a loose Objective in flight | `value` |
| `spectvinterestconverge` | more interest for a loose Objective for each player near it, up to four | `value` |
| `spectvsubjectmargin` | a player or Objective must be this many times as interesting as the Subject, plus spectvsubjectlead, to take over | `value` |
| `spectvsubjectlead` | how much more interesting than spectvsubjectmargin times the Subject a challenger must be to take over | `value` |
| `spectvsubjectsustain` | how long a challenger must stay more interesting than the Subject to take over | `milliseconds` |
| `spectvsubjectkillerbonus` | interest added to the killer of the Subject when choosing the next one | `value` |
| `spectvshotsize` | score for a Shot framing the Subject at spectvshotidealdist | `value` |
| `spectvshotopponent` | score for a Shot framing the opponent too | `value` |
| `spectvshotahead` | score for each of the Subject's next positions a Shot can see, taken off for each it can't | `value` |
| `spectvshotcover` | score for a Shot seeing all of the open ground around the Subject, where they're likely to go next | `value` |
| `spectvshotcoverdist` | how far around the Subject spectvshotcover looks for open ground | `distance` |
| `spectvshotclutter` | geometry this close across a Shot's view, and well nearer than the Subject, is in the way | `distance` |
| `spectvshotcluttercost` | score taken off a Shot for each of the eight parts of its view that geometry fills | `value` |
| `spectvshotcluttermax` | a Shot with geometry filling this many of the eight parts of its view is ruled out, and cut soon after, 9 = never | `value` |
| `spectvshotjumpangle` | the next Shot must look from at least this many degrees away, or from at least spectvshotjumpdist away | `degrees` |
| `spectvshotjumpdist` | the next Shot must look from at least this far away, or from at least spectvshotjumpangle degrees away | `distance` |
| `spectvshotsides` | score taken off a Shot that crosses the line between the Subject and their opponent | `value` |
| `spectvshotrecent` | score taken off a camera used in the last two Shots | `value` |
| `spectvshotrailsee` | score for each point along its rail a moving Map camera will see the Subject from | `value` |
| `spectvshotrailhide` | score taken off for each point along its rail a moving Map camera won't see the Subject from | `value` |

## Field of view

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `fov` | determines the size of the field of view in first or third person mode, depending on the current camera mode | `angle` |
| `editfov` | determines the size of the edit mode field of view | `angle` |
| `specfov` | determines the size of the spectator field of view | `angle` |
| `firstpersonfov` | determines the size of the first person ingame field of view | `angle` |
| `thirdpersonfov` | determines the size of the third person ingame field of view | `angle` |
| `firstpersondepthfov` | field of view the first person weapon is drawn with, so it looks the same whatever fov is (0 = the same as fov) | `angle` |
| `firstpersonbodydepthfov` | field of view the first person body is drawn with (0 = the same as fov) | `angle` |
