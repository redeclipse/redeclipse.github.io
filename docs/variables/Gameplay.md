---
title: Variables - Gameplay
layout: docs
origfile: variables/Gameplay.md
origtitle: Gameplay
permalink: /docs/variables/Gameplay
redirect_from:
  - /wiki/variables/Gameplay/
---
* TOC
{:toc}
The rules of a match: health, damage, spawning, items, teams and scoring.

## Team balance

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `teambalance` | determines the method of team balancing; style is a player ranking (see balancestyle);<br>0 = off, 1 = by number then style, 2 = by style then number,<br>3 = by number, using swap requests, 4 = same as 3, and reassign players if necessary,<br>5 = same as 4, but by style, then number, 6 = by style during waiting, revert to 4 otherwise | - |
| `teambalancestyle` | determines the method of sorting for team balancing;<br>0 = top of list, 1 = time played, 2 = points, 3 = frags, 4 = scoretime, 5 = kdratio, 6 = combined kdratio, 7 = average scoreboard position | `value` |
| `teambalancehighest` | determines if team balancing moves the highest players in the balance sort | `value` |
| `teambalanceduel` | allow reassignments in duel | `bool` |
| `teambalanceplaying` | min players before reassignments occur | `number` |
| `teambalanceamt` | max-min offset for players per team before reassignments occur | `value` |
| `teambalancewait` | how long before reassignment can happen again | `ms` |
| `teambalancedelay` | how long before reassignments start | `ms` |
| `teambalanceswap` | allow swap requests if unable to change team | `bool` |
| `teambalancelock` | level at which one can override swap | `rank` |
| `teampersist` | when a player leaves and rejoins the game, automatically put them on the same team they had before;<br>0 = off, 1 = only attempt, 2 = forced | `value` |

## Gameplay settings

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `instaresizeamt` | each kill adds this much size in insta-resize | `value` |
| `regendelay` | time in milliseconds after being damage before normal regeneration resumes | `milliseconds` |
| `regentime` | regenerate health this often | `milliseconds` |
| `regenhealth` | amount of health regeneration gives | `value` |
| `regendecay` | if over maxhealth, decay this amount each regen | `value` |
| `kamikaze` | determines the level of kamikaze events;<br>0 = never, 1 = holding grenade, 2 = have grenade, 3 = always | `value` |
| `itemspawntime` | time in milliseconds before items (re)spawn | `milliseconds` |
| `itemspawndelay` | time in milliseconds after map start items first spawn | `milliseconds` |
| `itemspawnstyle` | determines the timing of item spawning at map start;<br>0 = all at once, 1 = staggered, 2 = random, 3 = randomise between both | `value` |
| `matchtimelimit` | time in minutes before this match ends, back to -1 when the map changes;<br>0 = off, -1 = the time limit of the mode | `time` |
| `timelimit` | time in minutes before round ends, for modes without an explicit timelimit;<br>0 = off | `time` |
| `timelimitbomber` | time in minutes before a bomber-ball match ends;<br>0 = off | `time` |
| `timelimitbomberhold` | time in minutes before a hold bomber-ball match ends;<br>0 = off | `time` |
| `timelimitcapture` | time in minutes before a capture-the-flag match ends;<br>0 = off | `time` |
| `timelimitdefend` | time in minutes before a defend-and-control match ends;<br>0 = off | `time` |
| `timelimitdefendking` | time in minutes before a king defend-and-control match ends;<br>0 = off | `time` |
| `timelimitduel` | time in minutes before a duel match ends;<br>0 = off | `time` |
| `timelimitgladiator` | time in minutes before a gladiator deathmatch ends;<br>0 = off | `time` |
| `timelimitspeedrun` | time in minutes before a speedrun match ends;<br>0 = off | `time` |
| `timelimitspeedrungauntlet` | time in minutes before a gauntlet speedrun match ends;<br>0 = off | `time` |
| `timelimitsurvivor` | time in minutes before a survivor deathmatch ends;<br>0 = off | `time` |
| `overtimeallow` | if scores are equal, go into overtime | `value` |
| `overtimelimit` | maximum time overtime may last, 0 = forever | `minutes` |
| `intermlimit` | time intermission lasts before the vote menu comes up, 0 = skip | `milliseconds` |
| `votelimit` | time in milliseconds intermission voting lasts | `milliseconds` |
| `damageself` | determines if the player can damage themselves;<br>0 = off, 1 = either hurt self or use damageteam rules | `value` |
| `damageselfscale` | determines how much self-damage is dealt;<br>0 = off, anything else = scale for damage | `value` |
| `damageteamscale` | determines how much team damage is dealt;<br>0 = off, anything else = scale for damage | `value` |
| `enemyspawntime` | determine length of time before enemies respawn | `milliseconds` |
| `enemyspawndelay` | determine length of time after map start enemies first spawn | `milliseconds` |
| `enemyspawnstyle` | determines enemy spawning style, 0 = all at once, 1 = staggered, 2 = random, 3 = randomise between both | `value` |
| `playerscale` | defines the size of players | `value` |
| `botscale` | defines the size of bots | `value` |
| `captureresetdelay` | time in milliseconds before a dropped flag automatically resets | `milliseconds` |
| `healthscalehard` | multiplier of spawn health with the hard mutator | `value` |
| `maxhealth` | spawnhealth * maxhealth defines the maximum amount of health that can be reached (e.g. standing next to a friendly goal) | `value` |
| `maxhealthvampire` | spawnhealth * maxhealthvampire defines the maximum amount of health that can be reached by damaging other players in vampire | `value` |
| `minresizescale` | defines the smallest scaled size a player can become in a match with the resize mutator enabled | `value` |
| `maxresizescale` | defines the largest scaled size a player can become in a match with the resize mutator enabled | `value` |
| `checkpointspawn` | determines if you will respawn at checkpoints after material deaths | `value` |
| `duelmaxqueued` | number of players that can be queued for duel. 0 = any number of players | - |
| `survivormaxqueued` | number of players that can be queued for survivor. 0 = any number of players | - |
| `followaiming` | determines aim direction when following a player | `[aim in thirdperson] [aim in first person]` |
| `previousmaps` | list of previously played maps | - |
| `maphistory` | remember this many maps that can't be voted again if votelock is set | `value` |
| `intermmode` | determines camera style in intermission;<br>0 = float, 1 = tv | `value` |
| `coopbalance` | in coop, number of bots on each enemy team for each human player | `value` |
| `serverclients` | maximum number of allowed clients | `value` |
| `serverdesc` | server description | `text` |
| `servermotd` | server message of the day | `text` |
| `serveropen` | determines which master modes the server allows;<br>0 = all, with privilege claims auto-approved, 1 = open only, with privilege claims auto-approved,<br>2 = open, veto or locked, with privilege claims auto-approved (for public coop-editing), 3 = open or veto, privilege only by moderator or above | `value` |
| `autoadmin` | determines if authorities claim status by default | `value` |
| `aihostnum` | multiply number of bots hosted by this much for the bot hosting decision | `value` |
| `aihostping` | multiply host latency, as the server measures it over the last few AI refreshes, by this much for the bot hosting decision | `value` |
| `aihostshift` | require this difference before shifting bot hosts, never less than aihostnum in effect | `value` |
| `aihostlivewait` | bots change host only while dead or waiting, unless the hosts have been uneven this long; 0 = never move a live bot | `milliseconds` |
| `airefreshdelay` | delay imposed before the AI manager reorganises their setup | `milliseconds` |
| `modelockfilter` | determines the modes which are allowed to be used as dictated by modelock,<br>convenient to set using a sum of bit shifted mode (&lt;&lt; 1 $G_*) vars,<br>example: (\| (&lt;&lt; 1$G_EDITING) (&lt;&lt; 1$G_DEATHMATCH)) | - |
| `mutslockfilter` | determines the mutators which are allowed to be used as dictated by modelock,<br>convenient to set using a sum of $G_M_* vars | - |
| `gamespeed` | percentage of default gameplay speed | `value` |
| `gamepaused` | pauses the game, automatically unset by server | `value` |
| `aiskill` | how capable bots and enemies are, each picking its skill from the range its aiskill variables give the tier, but always 101 for aimbot;<br>0 = dummy, 1 = rookie, 2 = regular, 3 = veteran, 4 = elite, 5 = aimbot | `value` |
| `aibots` | whether ordinary bots play, not counting enemies and janitors, ignored in co-op;<br>0 = no bots, 1 = as many as botlimit, botbalance and botoffset say | `value` |
| `botlimit` | maximum number of bots allowed, regardless of any other variable/setting | `value` |
| `botbalance` | determines bot balancing method;<br>-1 = always use numplayers, 0 = don't balance, 1 or more = fill to at least this many players | `value` |

`<actor>` is one of: `player`, `bot`, `turret`, `grunt`, `drone`, `roller`, `dancer`, `hazard`, `janitor`.

`<ai>` is one of the actors the AI controls: `bot`, `turret`, `grunt`, `drone`, `roller`, `dancer`, `hazard`, `janitor`.

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `<actor>abilities` | allowed actions for `<actor>s`. | `move jump crouch melee primary secondary pushable affinity regen kamikaze living damage ammo float dropkick` |
| `<actor>collide` | determines which targets can be attacked | `players bots enemies` |
| `<actor>teamdamage` | determines which targets can take team damage; shots pass through the others, except to put out a residual effect the shot extinguishes (see residualundo) | `players bots enemies ghosts` |
| `<actor>health` | spawn health | `value` |
| `<actor>scale` | actor model scale, also scales movement speed accordingly | `value` |
| `<actor>speed` | base movement speed | `value` |
| `<actor>impulsespeed` | parkour and boost speed | `value` |
| `<actor>impulse` | allowed impulse types (bitwise OR) | `jump boost dash slide launch melee kick grab wallrun vault pound pusher` |
| `<actor>damage` | multiplier of damage dealt | `value` |
| `<actor>coastscale` | multiplier of the world coast, 0 disables coasting drag | `value` |
| `<actor>weight` | base weight, affects how quickly the actor falls | `value` |
| `<actor>buoyancy` | base buoyancy, affects how the actor floats in liquid | `value` |
| `<actor>speedextra` | base movement speed added in single weapon modes | `value` |
| `<actor>impulsespeedextra` | parkour and boost speed added in single weapon modes | `value` |
| `<actor>weightextra` | weight added in single weapon modes | `value` |
| `<actor>buoyancyextra` | buoyancy added in single weapon modes | `value` |
| `<actor>speedprize` | movement speed multiplier while carrying a prize | `value` |
| `<actor>walkscale` | multiplier of movement speed while walking rather than running | `value` |
| `<actor>sprinttime` | time spent running before the actor starts sprinting | `milliseconds` |
| `<actor>airtolerance` | time after leaving the ground that the actor is still treated as on the floor | `milliseconds` |
| `<actor>liquidboost` | upward velocity given when surfacing from liquid | `value` |
| `<actor>dropkickdelay` | least time a dropkicking actor stays on its feet between dropkicks | `milliseconds` |
| `<actor>dropkickfloor` | time an actor lies on the floor after a dropkick before it gets up, longer if there is no room | `milliseconds` |
| `<actor>dropkicklift` | upward speed an actor leaves the ground with when it dropkicks | `value` |
| `<actor>dropkickrange` | distance within which an actor dropkicks its target | `value` |
| `<actor>dropkickrise` | time an actor takes to get up after a dropkick | `milliseconds` |
| `<actor>dropkickspeed` | forward speed an actor leaves the ground with when it dropkicks | `value` |
| `<actor>dropkickwindup` | time between an actor starting a dropkick and leaving the ground, during which it runs on and turns to its target | `milliseconds` |
| `<actor>evadedelay` | time an actor waits after evading before it can evade again when hit, 0 = never evade | `milliseconds` |
| `<actor>evadespeed` | speed of the sideways burst an actor makes when it evades | `value` |
| `<actor>lockdelay` | time an actor warns its target with a beam and a rising tone before it opens fire, 0 = fire without warning | `milliseconds` |
| `<actor>lockreset` | time an actor can hold fire after its last shot before it has to warn its target again | `milliseconds` |
| `<actor>spotdelay` | time before an actor can spot the same player again | `milliseconds` |
| `<actor>spotradius` | distance within which the enemies of an actor that spots a player go after them, 0 = never spot | `value` |
| `<actor>fuse` | time a kamikaze actor counts down after reaching its target before it explodes, 0 = explode at once | `milliseconds` |
| `<actor>fuseflashbright` | brightness added to an armed kamikaze actor's glow at the height of each flash | `value` |
| `<actor>fuseflashtime` | how long each flash of an armed kamikaze actor lasts | `milliseconds` |
| `<actor>fusepulsefast` | time between an armed kamikaze actor's flashes and beeps as its fuse runs out | `milliseconds` |
| `<actor>fusepulseslow` | time between an armed kamikaze actor's flashes and beeps when its fuse starts | `milliseconds` |
| `<actor>hitpush` | multiplier of how hard the shots and kicks of an actor push others | `value` |
| `<actor>hurtstop` | time an AI actor stops moving after being hurt, 0 = never | `milliseconds` |
| `<actor>maxcarry` | maximum number of weapons carried | `value` |
| `<actor>weapondeploy` | weapon selected on spawn and used by AI when deploying, -1 = none | `value` |
| `<actor>spawndelayedit` | time in milliseconds before respawn in edit mode | `milliseconds` |
| `<actor>aiavoidteam` | AI avoids waypoints in front of friendly actors whose aim is within this dot product, 0 = off | `value` |
| `<ai>aiaggressionmax` | the most aggressive an AI's personality can be, from 0 = cautious to 1 = aggressive | `value` |
| `<ai>aiaggressionmin` | the least aggressive an AI's personality can be, from 0 = cautious to 1 = aggressive | `value` |
| `<ai>aiagilitymax` | the most agile an AI's personality can be, multiplying how often it dodges, uses parkour and throws grenades | `value` |
| `<ai>aiagilitymin` | the least agile an AI's personality can be, multiplying how often it dodges, uses parkour and throws grenades | `value` |
| `<ai>aialerttime` | how long an AI keeps looking towards a noise, a hit or where it last saw an enemy | `milliseconds` |
| `<ai>aichasetime` | how long an AI that has lost track of the enemy it chases searches where it last knew them to be, more for a patient one | `milliseconds` |
| `<ai>aicomposuremax` | the most composed an AI's personality can be, from 0 = missing by up to twice as much and settling slower when hurt or shot at, to 1 = unshaken | `value` |
| `<ai>aicomposuremin` | the least composed an AI's personality can be, from 0 = missing by up to twice as much and settling slower when hurt or shot at, to 1 = unshaken | `value` |
| `<ai>aicorrectfast` | how long, on average, a skill 100 AI goes between corrections of its aim at an enemy | `milliseconds` |
| `<ai>aicorrectslow` | how long, on average, a skill 0 AI goes between corrections of its aim at an enemy | `milliseconds` |
| `<ai>aicoverrange` | how far a retreating AI looks for cover its enemy can't see, 0 = never retreat | `distance` |
| `<ai>aicovertime` | the longest a retreating AI stays in cover waiting to recover | `milliseconds` |
| `<ai>aidisciplinedelay` | time between shots from which an AI fires a weapon only while it believes it is on the target's body, rather than starting a little early and letting go a little late | `milliseconds` |
| `<ai>aidisciplinenarrow` | how many body widths off where it believes its target is a skill 100 AI may still fire | `value` |
| `<ai>aidisciplinequick` | how many times further off its target than aidisciplinewide and aidisciplinenarrow allow an AI may start firing a weapon with less than aidisciplinedelay between shots | `value` |
| `<ai>aidisciplinewide` | how many body widths off where it believes its target is a skill 0 AI may still fire | `value` |
| `<ai>aidodgeangle` | how close to an AI a visible enemy must aim while firing for the AI to count as shot at | `degrees` |
| `<ai>aidodgeblunder` | the chance a skill 0 AI dodges or flees without checking where it lands, such as off a ledge or into lava, scaled down steeply with skill (none at 101) and up to 2.5 times when it is hurt and lacks composure | `value` |
| `<ai>aidodgefast` | the shortest time between a skill 100 AI's dodges when it is shot at, 0 = never dodge | `milliseconds` |
| `<ai>aidodgeslow` | the shortest time between a skill 0 AI's dodges when it is shot at, 0 = never dodge | `milliseconds` |
| `<ai>aierrorfloor` | the share of a skill 0 AI's lead bias that a skill 100 one keeps, none at 101 | `value` |
| `<ai>aifidgettime` | how often, on average, an AI waiting with nothing to do hops (but not while taking or guarding an objective), crouches or looks at a team mate, more often for an agile one, 0 = never | `milliseconds` |
| `<ai>aifleemargin` | time to spare an AI allows itself to get clear of the blast of a grenade or armed roller about to go off | `milliseconds` |
| `<ai>aifleereact` | how long a skill 0 AI takes to notice it must run from the blast of a grenade or armed roller about to go off, down to a hundredth of this at skill 100 and none at 101 | `milliseconds` |
| `<ai>aiflickmax` | the most an AI's personality flicks its aim, from 0 = a smooth tracker to 1 = a fast flicker that overshoots more | `value` |
| `<ai>aiflickmin` | the least an AI's personality flicks its aim, from 0 = a smooth tracker to 1 = a fast flicker that overshoots more | `value` |
| `<ai>aifloatduck` | distance a floating AI drops to get past an obstruction | `distance` |
| `<ai>aifloatheight` | height above its target spot that a floating AI flies at | `distance` |
| `<ai>aifollowfast` | how long a skill 100 AI keeps following an enemy's last seen movement with its aim after losing sight of it | `milliseconds` |
| `<ai>aifollowslow` | how long a skill 0 AI keeps following an enemy's last seen movement with its aim after losing sight of it | `milliseconds` |
| `<ai>aiglancefast` | how often, on average, a skill 100 AI glances aside while it walks, 0 = never | `milliseconds` |
| `<ai>aiglanceslow` | how often, on average, a skill 0 AI glances aside while it walks, 0 = never | `milliseconds` |
| `<ai>aiglancetime` | how long, on average, a glance aside lasts | `milliseconds` |
| `<ai>aihackchance` | one in this many chance of a qualifying hit hacking an enemy actor, 0 = off | `value` |
| `<ai>aihacktype` | firing actions of aihackweap that can hack an enemy actor (bitwise OR) | `primary secondary primary-flak secondary-flak` |
| `<ai>aihackweap` | weapon that can hack an enemy actor | `value` |
| `<ai>aiheadmax` | how far above where its skill puts it an AI's personality can aim, as a fraction of the way from the body's middle at skill 0 to the head at skill 100; blasts wider than the target go for its feet | `value` |
| `<ai>aiheadmin` | how far below where its skill puts it an AI's personality can aim, as a fraction of the way from the body's middle at skill 0 to the head at skill 100; blasts wider than the target go for its feet | `value` |
| `<ai>aihearrange` | how far away a skill 100 AI turns to enemy gunfire and movement it hears, half this at skill 0 | `distance` |
| `<ai>aijudgefast` | how long a skill 100 AI takes to realise its weapon doesn't reach an enemy in sight, firing it anyway until then | `milliseconds` |
| `<ai>aijudgeslow` | how long a skill 0 AI takes to realise its weapon doesn't reach an enemy in sight, firing it anyway until then | `milliseconds` |
| `<ai>aikick` | how likely an AI touching an enemy is to think of hopping up to kick them, more so when bold or its weapon is no use there and less the less skilled, 0 = only kick when already in the air | `value` |
| `<ai>aikickfast` | the shortest time between a skill 100 AI's kicks | `milliseconds` |
| `<ai>aikickslow` | the shortest time between a skill 0 AI's kicks | `milliseconds` |
| `<ai>aileadbiasmax` | how much more than it should a skill 0 AI's personality can lead its shots, as a fraction of the right lead, down to aierrorfloor of this at skill 100 and none at 101 | `value` |
| `<ai>aileadbiasmin` | how much less than it should a skill 0 AI's personality can lead its shots, as a fraction of the right lead, down to aierrorfloor of this at skill 100 and none at 101 | `value` |
| `<ai>aileadfast` | how long a skill 100 AI takes to judge how an enemy is moving when leading its shots | `milliseconds` |
| `<ai>aileadslow` | how long a skill 0 AI takes to judge how an enemy is moving when leading its shots | `milliseconds` |
| `<ai>aileadturn` | how far an enemy's movement turns, including jumping and falling, before an AI finds it as hard to follow as when it first moved | `degrees` |
| `<ai>ailookahead` | how far along its route a walking AI looks, at eye height | `distance` |
| `<ai>ailookscan` | how long, on average, an AI standing or defending watches one way before looking another | `milliseconds` |
| `<ai>ailostswitch` | how long an AI off the waypoints walks towards one before trying another | `milliseconds` |
| `<ai>ailosttime` | how long an AI off the waypoints tries to get back before giving up and dying | `milliseconds` |
| `<ai>aimissfast` | how far off a skill 100 AI's correction of its aim lands, as a fraction of how far it had to move, none at 101 | `value` |
| `<ai>aimissslow` | how far off a skill 0 AI's correction of its aim lands, as a fraction of how far it had to move | `value` |
| `<ai>aimoodstep` | how far each kill or death swings an AI's mood, from -1 on a bad run to 1 on a good one | `value` |
| `<ai>aimoodsway` | how far a full mood swings an AI's aggression and composure, bolder and steadier on a good run, and on a bad run reckless when it lacks composure or cautious when it has it | `value` |
| `<ai>aimoodtime` | how long an AI's mood takes to fade most of the way back to calm | `milliseconds` |
| `<ai>aiobjectivemax` | the most an AI's personality is drawn to objectives over chasing enemies, dividing aigoalobjective and shortening aihunttime the more it is | `value` |
| `<ai>aiobjectivemin` | the least an AI's personality is drawn to objectives over chasing enemies, dividing aigoalobjective and shortening aihunttime the more it is | `value` |
| `<ai>aipanic` | the chance a skill 0 AI jumps in panic when it is shot at, less the more skilled, none at skill 100 | `value` |
| `<ai>aipatiencemax` | the most patient an AI's personality can be, multiplying how long it waits in cover, watches one way and searches for an enemy it lost | `value` |
| `<ai>aipatiencemin` | the least patient an AI's personality can be, multiplying how long it waits in cover, watches one way and searches for an enemy it lost | `value` |
| `<ai>aipitchangle` | how far above or below its view the way on must lie before a floating or swimming AI rises or sinks with jump or crouch | `degrees` |
| `<ai>aipitchscale` | multiplier of the AI's pitch turning speed | `value` |
| `<ai>airangemax` | the furthest an AI's personality likes to fight, as a fraction of its weapon's useful range | `value` |
| `<ai>airangemin` | the closest an AI's personality likes to fight, as a fraction of its weapon's useful range | `value` |
| `<ai>aireactangle` | how close to where an AI is aiming an enemy it knows of must appear for it to react quickly | `degrees` |
| `<ai>aireactexpect` | the share of its usual reaction time an AI takes when an enemy it knows of appears close to where it is already aiming | `value` |
| `<ai>aireactfast` | how long a skill 100 AI takes to start turning to an enemy it has just seen, or to a noise or a hit | `milliseconds` |
| `<ai>aireactforget` | how long an enemy is out of sight before an AI has to react to it afresh | `milliseconds` |
| `<ai>aireactslow` | how long a skill 0 AI takes to start turning to an enemy it has just seen, or to a noise or a hit | `milliseconds` |
| `<ai>aireleasefast` | how long a skill 100 AI keeps firing a weapon with less than aidisciplinedelay between shots once it is no longer on its target | `milliseconds` |
| `<ai>aireleaseslow` | how long a skill 0 AI keeps firing a weapon with less than aidisciplinedelay between shots once it is no longer on its target | `milliseconds` |
| `<ai>airetreathealth` | health, as a fraction of the most, below which a skill 100 AI losing a fight decides whether to retreat to cover or stand its ground, less at lower skill | `value` |
| `<ai>airevenge` | how desperate an AI is for revenge on an enemy dominating it; one short of skill or composure charges in, stands its ground and fires wildly, while a skilled and composed one searches for them longer and aims with more care, 0 = no more than for anyone else | `value` |
| `<ai>aiscavengemax` | the most an AI's personality goes out of its way for weapons, dividing the aigoal weights for them | `value` |
| `<ai>aiscavengemin` | the least an AI's personality goes out of its way for weapons, dividing the aigoal weights for them | `value` |
| `<ai>aiseefast` | how far behind an enemy's real movement a skill 100 AI sees it, none at 101 | `milliseconds` |
| `<ai>aiseeslow` | how far behind an enemy's real movement a skill 0 AI sees it | `milliseconds` |
| `<ai>aisightmax` | how far a skill 100 AI can see, never beyond the fog | `distance` |
| `<ai>aisightmin` | how far a skill 0 AI can see, never beyond the fog | `distance` |
| `<ai>aiskilldummymax` | highest skill an AI gets when aiskill is dummy, before aiskillscale | `value` |
| `<ai>aiskilldummymin` | lowest skill an AI gets when aiskill is dummy, before aiskillscale | `value` |
| `<ai>aiskillrookiemax` | highest skill an AI gets when aiskill is rookie, before aiskillscale | `value` |
| `<ai>aiskillrookiemin` | lowest skill an AI gets when aiskill is rookie, before aiskillscale | `value` |
| `<ai>aiskillregularmax` | highest skill an AI gets when aiskill is regular, before aiskillscale | `value` |
| `<ai>aiskillregularmin` | lowest skill an AI gets when aiskill is regular, before aiskillscale | `value` |
| `<ai>aiskillveteranmax` | highest skill an AI gets when aiskill is veteran, before aiskillscale | `value` |
| `<ai>aiskillveteranmin` | lowest skill an AI gets when aiskill is veteran, before aiskillscale | `value` |
| `<ai>aiskillelitemax` | highest skill an AI gets when aiskill is elite, before aiskillscale | `value` |
| `<ai>aiskillelitemin` | lowest skill an AI gets when aiskill is elite, before aiskillscale | `value` |
| `<ai>aiskillenemy` | multiplier of the AI's skill on top of aiskillscale when it is an enemy, or a bot in co-op | `value` |
| `<ai>aiskillscale` | multiplier of the AI's skill, never above 100, and not used when aiskill is aimbot | `value` |
| `<ai>aispawnlookfast` | how long a skill 100 AI looks around after spawning before it sets off | `milliseconds` |
| `<ai>aispawnlookslow` | how long a skill 0 AI looks around after spawning before it sets off | `milliseconds` |
| `<ai>aisteer` | how far along its route a walking AI steers towards, cutting corners where the way is clear, 0 = from waypoint to waypoint | `distance` |
| `<ai>aistrafemax` | the most an AI's personality moves side to side while fighting, multiplying how often it does | `value` |
| `<ai>aistrafemin` | the least an AI's personality moves side to side while fighting, multiplying how often it does | `value` |
| `<ai>aistrafetime` | how long an AI fighting at range steps one way before it thinks about stepping the other, 0 = never | `milliseconds` |
| `<ai>aisweepfast` | how far off a skill 100 AI's correction of its aim lands for each degree a second its target crosses its view, less the longer the target keeps its course, none at 101 | `degrees` |
| `<ai>aisweepslow` | how far off a skill 0 AI's correction of its aim lands for each degree a second its target crosses its view, less the longer the target keeps its course | `degrees` |
| `<ai>aitargetcarrier` | multiplier of how far away an AI treats an enemy carrying an objective | `value` |
| `<ai>aitargetfloored` | scale for how far away an enemy lying on the floor after a dropkick seems when an AI picks a target, lower = preferred more | `scale` |
| `<ai>aitargethurt` | multiplier of how far away an AI treats the enemy that last hurt it within aitargethurttime | `value` |
| `<ai>aitargethurttime` | how long an AI remembers who last hurt it when choosing whom to fight | `milliseconds` |
| `<ai>aitargetrevenge` | multiplier of how far away an AI treats an enemy dominating it | `value` |
| `<ai>aitargetvisible` | multiplier of how far away an AI treats an enemy it can see | `value` |
| `<ai>aitargetweak` | multiplier of how far away an AI treats an enemy at half health or less | `value` |
| `<ai>aiteamworkmax` | the most an AI's personality looks after its team, escorting team mates and joining their fights | `value` |
| `<ai>aiteamworkmin` | the least an AI's personality looks after its team, escorting team mates and joining their fights | `value` |
| `<ai>aithrowtime` | how long, on average, an AI waits between throwing grenades or laying mines, less for an agile and aggressive one, 0 = never | `milliseconds` |
| `<ai>aiturndampfast` | how steadily a skill 100 AI's view comes to rest, overshooting below 1 | `value` |
| `<ai>aiturndampslow` | how steadily a skill 0 AI's view comes to rest, overshooting below 1 | `value` |
| `<ai>aiturnfast` | the fastest a skill 100 AI turns its view | `degrees per second` |
| `<ai>aiturnsettlefast` | how long a skill 100 AI takes to settle its view on a nearby point | `milliseconds` |
| `<ai>aiturnsettleslow` | how long a skill 0 AI takes to settle its view on a nearby point | `milliseconds` |
| `<ai>aiturnslow` | the fastest a skill 0 AI turns its view | `degrees per second` |
| `<ai>aiturntrackfast` | how much of a moving target's sweep across its view a skill 100 AI matches, rather than chasing it from behind | `value` |
| `<ai>aiturntrackslow` | how much of a moving target's sweep across its view a skill 0 AI matches, rather than chasing it from behind | `value` |
| `<ai>aiviewmax` | how wide a skill 100 AI's view is | `degrees` |
| `<ai>aiviewmin` | how wide a skill 0 AI's view is | `degrees` |
| `<ai>aiwanderrate` | how quickly the tremor in an AI's aim moves | `value` |
| `<ai>aiwanderscale` | how far an AI's aim trembles around its target, multiplying the weapon's aiskew | `value` |
| `<ai>aiwatchmax` | the most watchful an AI's personality can be, multiplying how often it glances and looks around | `value` |
| `<ai>aiwatchmin` | the least watchful an AI's personality can be, multiplying how often it glances and looks around | `value` |
| `<ai>aiyawscale` | multiplier of the AI's yaw turning speed | `value` |
| `<actor>vname` | generic name for system messages | `string` |
| `<actor>spawngrenades` | spawn with grenades;<br>0 = never, 1 = all but instagib/speedrun, 2 = always | `value` |
| `<actor>spawnmines` | spawn with mines;<br>0 = never, 1 = all but instagib/speedrun, 2 = always | `value` |
| `<actor>weaponspawn` | weapon players spawn with, defaults to pistol (1) | `value` |
| `<actor>weaponinsta` | weapon players spawn with in instagib, defaults to rifle (8) | `value` |
| `<actor>weaponspeedrun` | weapon players spawn with in speedrun, defaults to claw (0) | `value` |
| `<actor>weapongladiator` | weapon players spawn with in gladiator, defaults to claw (0) | `value` |
| `<actor>weaponkaboom` | weapon players spawn with in kaboom, defaults to grenades (11) | `value` |
| `<actor>weaponmedieval` | weapon players spawn with in medieval, defaults to sword (2) | `value` |
| `<actor>spawndelay` | time in milliseconds before respawn in most modes | `millisecond` |
| `<actor>spawndelayinstascale` | time multiplier before respawn in instagib mutated modes | `value` |
| `<actor>spawndelaycapture` | time in milliseconds before respawn in capture mode | `milliseconds` |
| `<actor>spawndelaybomber` | time in milliseconds before respawn in bomber mode | `milliseconds` |
| `<actor>spawndelaydefend` | time in milliseconds before respawn in defend mode | `milliseconds` |
| `<actor>spawndelayspeedrun` | time in milliseconds before respawn in speedrun mode | `milliseconds` |
| `<actor>spawndelaygauntlet` | time in milliseconds before respawn in gauntlet mode | `milliseconds` |
| `botoffset` | increases or decreases the amount of bots starting from the numplayers value of the current map | `value` |
| `mapcomplete` | enables map completion for a given command or alias;<br>this enables tab-completion for the first argument of an already existing command or alias,<br>the completion uses files that ends with 'mpz' in the 'maps' folders of the game's homedir, and its data dir(s) | `command` |
| `enemybalance` | number of enemies spawned at each actor spawn point | `value` |
| `radialscale` | multiply explosion radius by this much | `value` |
| `radiallimited` | multiply explosion radius by this much in single weapon modes (eg. instagib) | `value` |
| `damagescale` | multiply all damage by this much | `value` |
| `kickpushscale` | multiply kick pushes from weapons by this much | `value` |
| `kickpushcrouch` | multiply kick pushes from weapons by this much when crouching | `value` |
| `affinityfadetime` | how long a bomb or its goal, and the marker of a flag or bomb, takes to fade in once it's shown | `milliseconds` |
| `affinityinterptime` | how long a flag or bomb takes to glide to where it was reset | `milliseconds` |
| `entityspawntime` | how long an item takes to drop in when it spawns | `milliseconds` |
| `entityspawnheight` | how far above its place an item starts when it spawns | `distance` |
| `entityfadetime` | how long an item takes to shrink away once it's taken | `milliseconds` |
| `playerpaintime` | how long an idle player shows the pain animation after being hurt | `milliseconds` |
| `guardradius` | how much bigger players count as when projectiles and the crosshair are checked against them | `distance` |
| `kickpushsway` | multiply kick push effect on hud gun sway by this much | `value` |
| `kickpushzoom` | multiply kick pushes from weapons by this much when zoomed | `value` |
| `lasthitdelay` | time in milliseconds before a hit no longer is counted as a last hit | `value` |
| `multikilldelay` | time in milliseconds multiple kills in a row must occur | `value` |
| `spreecount` | number of consecutive frags for each spree level | `value` |
| `dominatecount` | number of frags on a single player without revenge before it is considered domination | `value` |
| `numplayers` | number of players the map is designed for, 0 = determine from number of spawns | `value` |
| `maxplayers` | maximum number of players for the map, 0 = numplayers*3 | `value` |
| `healthscale` | multiplier of spawn health | `value` |
| `vampirescale` | multiplier of damage dealt that is returned to the attacker as health with the vampire mutator | `value` |
| `noweapburn` | enables burn residual effects, 0 = off | `bool` |
| `noweapbleed` | enables bleed residual effects, 0 = off | `bool` |
| `noweapshock` | enables shock residual effects, 0 = off | `bool` |
| `noweapcorrode` | enables corrode residual effects, 0 = off | `bool` |
| `shocktwitchvel` | velocity of the random twitching of ragdolls caused by shock residuals | `value` |
| `survivorprotect` | time in milliseconds after spawning players cannot be damaged in survivor matches | `milliseconds` |
| `radardisabled` | forces the radar off | `bool` |
| `radardistlimit` | forces the radar to this distance at most, 0 = off | `distance` |
| `balancemaps` | determines if map team balancing is used;<br>-1 = map default, 0 = off, 1 = capture/defend/bomber only, 2 = also with team spawns, 3 = forced | `value` |
| `balancereset` | reset players when balancing them;<br>0 = off, 1 = only when necessary, 2 = always | `value` |
| `balancedelay` | delay before mapbalance switches teams | `milliseconds` |
| `balancenospawn` | prevent respawning while waiting to balance | `bool` |
| `balanceduke` | enables map balancing in duel and survivor | `bool` |
| `fraglimit` | number of frags required to end the match in classic, 0 = off | `value` |
| `timelimitspeedrunlapped` | time in minutes before a lapped speedrun match ends;<br>0 = off | `time` |
| `spreeprize` | prize given for each killing spree level;<br>-1 = random, 0 = none, 1 = grenade, 2 = mine, 3 = rocket, 4 = minigun, 5 = jetsaw, 6 = eclipse | `value` |
| `spreemaxprize` | prize given for reaching the highest killing spree level;<br>-1 = random, 0 = none, 1 = grenade, 2 = mine, 3 = rocket, 4 = minigun, 5 = jetsaw, 6 = eclipse | `value` |
| `spreebreakprize` | prize given for ending an opponent's killing spree;<br>-1 = random, 0 = none, 1 = grenade, 2 = mine, 3 = rocket, 4 = minigun, 5 = jetsaw, 6 = eclipse | `value` |
| `revengeprize` | prize given for getting revenge against a dominating player;<br>-1 = random, 0 = none, 1 = grenade, 2 = mine, 3 = rocket, 4 = minigun, 5 = jetsaw, 6 = eclipse | `value` |
| `itemannouncespawn` | announce the spawning of these items | `value` |
| `itemannounceuse` | announce the use of these items | `value` |
| `itemannouncedrop` | announce the dropping of these items | `value` |
| `quakedelta` | amount screen shake decays by over quakefade | `value` |
| `quakefade` | time screen shake takes to decay by quakedelta | `milliseconds` |
| `quakewobble` | maximum view roll caused by screen shake | `value` |
| `quakelimit` | maximum amount of screen shake | `value` |
| `pushscale` | multiply all hit pushes by this much | `value` |
| `pushlimited` | multiply all hit pushes by this much in single weapon modes (eg. instagib) | `value` |
| `stunscale` | multiply all stuns by this much | `value` |
| `stunlimited` | multiply all stuns by this much in single weapon modes (eg. instagib) | `value` |
| `velscale` | multiply all hit velocities by this much | `value` |
| `vellimited` | multiply all hit velocities by this much in single weapon modes (eg. instagib) | `value` |
| `hitpushscale` | multiply push from hits by this much | `value` |
| `deadpushscale` | multiply push from hits that result in a frag by this much | `value` |
| `wavepushscale` | multiply push from explosion waves by this much | `value` |
| `hitstunscale` | multiply stun from hits by this much | `value` |
| `deadstunscale` | multiply stun from hits that result in a frag by this much | `value` |
| `wavestunscale` | multiply stun from explosion waves by this much | `value` |
| `hitvelscale` | multiply velocity from hits by this much | `value` |
| `deadvelscale` | multiply velocity from hits that result in a frag by this much | `value` |
| `wavevelscale` | multiply velocity from explosion waves by this much | `value` |
| `gladiatorregen` | allow regeneration in gladiator | `bool` |
| `gladiatorradialscale` | multiply explosion radius by this much in gladiator | `value` |
| `gladiatorpushscale` | multiply all push by this much in gladiator | `value` |
| `gladiatorextrapushscale` | multiply all push by this much times maxhealth/health in gladiator | `value` |
| `gladiatorhitpushscale` | multiply push from hits by this much in gladiator | `value` |
| `gladiatorextrahitpushscale` | multiply push from hits by this much times maxhealth/health in gladiator | `value` |
| `gladiatordeadpushscale` | multiply push from hits that result in a frag by this much in gladiator | `value` |
| `gladiatorextradeadpushscale` | multiply push from hits that result in a frag by this much times maxhealth/health in gladiator | `value` |
| `gladiatorwavepushscale` | multiply push from explosion waves by this much in gladiator | `value` |
| `gladiatorextrawavepushscale` | multiply push from explosion waves by this much times maxhealth/health in gladiator | `value` |
| `gladiatorstunscale` | multiply all stun by this much in gladiator | `value` |
| `gladiatorextrastunscale` | multiply all stun by this much times maxhealth/health in gladiator | `value` |
| `gladiatorhitstunscale` | multiply stun from hits by this much in gladiator | `value` |
| `gladiatorextrahitstunscale` | multiply stun from hits by this much times maxhealth/health in gladiator | `value` |
| `gladiatordeadstunscale` | multiply stun from hits that result in a frag by this much in gladiator | `value` |
| `gladiatorextradeadstunscale` | multiply stun from hits that result in a frag by this much times maxhealth/health in gladiator | `value` |
| `gladiatorwavestunscale` | multiply stun from explosion waves by this much in gladiator | `value` |
| `gladiatorextrawavestunscale` | multiply stun from explosion waves by this much times maxhealth/health in gladiator | `value` |
| `gladiatorvelscale` | multiply all velocity by this much in gladiator | `value` |
| `gladiatorextravelscale` | multiply all velocity by this much times maxhealth/health in gladiator | `value` |
| `gladiatorhitvelscale` | multiply velocity from hits by this much in gladiator | `value` |
| `gladiatorextrahitvelscale` | multiply velocity from hits by this much times maxhealth/health in gladiator | `value` |
| `gladiatordeadvelscale` | multiply velocity from hits that result in a frag by this much in gladiator | `value` |
| `gladiatorextradeadvelscale` | multiply velocity from hits that result in a frag by this much times maxhealth/health in gladiator | `value` |
| `gladiatorwavevelscale` | multiply velocity from explosion waves by this much in gladiator | `value` |
| `gladiatorextrawavevelscale` | multiply velocity from explosion waves by this much times maxhealth/health in gladiator | `value` |
| `darknessenv` | brightness of the environment with the dark mutator | `value` |
| `darknessglow` | brightness of glowing surfaces with the dark mutator | `value` |
| `darknessaura` | brightness of player auras with the dark mutator | `value` |
| `darknessui` | brightness of world user interfaces with the dark mutator | `value` |
| `darknesssun` | brightness of the sun with the dark mutator | `value` |
| `darknesspart` | brightness of particles with the dark mutator | `value` |
| `darknessflashcolourmin` | minimum brightness of each channel of the flashlight colour with the dark mutator, 0 = off | `value` |
| `darknessflashcolourmax` | maximum brightness of each channel of the flashlight colour with the dark mutator, 0 = off | `value` |
| `darknessflashradiusmin` | minimum flashlight radius with the dark mutator, 0 = off | `distance` |
| `darknessflashradiusmax` | maximum flashlight radius with the dark mutator, 0 = off | `distance` |
| `darknessflashlevel` | flashlight brightness with the dark mutator | `value` |
| `darknessflashspot` | flashlight spot angle with the dark mutator | `degrees` |
| `gibweight` | weight of giblets (body parts) | `value` |
| `gibbuoyancymin` | minimum buoyancy of giblets (body parts), randomised up to gibbuoyancymax | `value` |
| `gibbuoyancymax` | maximum buoyancy of giblets (body parts) | `value` |
| `giblimit` | maximum number of giblets (body parts) in one burst | `value` |
| `gibpieces` | maximum number of pieces a player breaks into | `value` |
| `gibchancevanity` | percentage chance of a player's vanity items being dropped | `value` |
| `gibchancepieces` | percentage chance of a player breaking into pieces | `value` |
| `gibchancecollects` | percentage chance of collected items being dropped | `value` |
| `gibdamage` | number of giblets is damage divided by health times this | `value` |
| `gibheadless` | number of giblets is damage divided by health times this for decapitations | `value` |
| `gibobliterated` | number of giblets is damage divided by health times this for obliterations | `value` |
| `vanityelasticity` | coefficient of restitution for dropped vanity items hitting surfaces | `value` |
| `vanityrelativity` | factor by which player velocity is transferred to dropped vanity items | `value` |
| `vanityliquidcoast` | speed at which dropped vanity items coast through liquids | `value` |
| `vanityweight` | weight of dropped vanity items | `value` |
| `vanitybuoyancy` | buoyancy of dropped vanity items | `value` |
| `debriselasticity` | coefficient of restitution for debris hitting surfaces | `value` |
| `debrisliquidcoast` | speed at which debris coasts through liquids | `value` |
| `debrisweight` | weight of debris | `value` |
| `debrisbuoyancy` | buoyancy of debris | `value` |
| `ejectfade` | time ejected shell casings last, plus a random amount up to this | `milliseconds` |
| `ejectelasticity` | coefficient of restitution for ejected shell casings hitting surfaces | `value` |
| `ejectrelativity` | factor by which player velocity is transferred to ejected shell casings | `value` |
| `ejectliquidcoast` | speed at which ejected shell casings coast through liquids | `value` |
| `ejectweight` | weight of ejected shell casings | `value` |
| `ejectbuoyancy` | buoyancy of ejected shell casings | `value` |
| `itemcollide` | collision properties of dropped items (bitwise OR) | `COLLIDE_TRACE COLLIDE_SCAN COLLIDE_LENGTH COLLIDE_PROJ COLLIDE_OWNER IMPACT_GEOM IMPACT_PLAYER IMPACT_SHOTS BOUNCE_GEOM BOUNCE_PLAYER BOUNCE_SHOTS DRILL_GEOM DRILL_PLAYER DRILL_SHOTS STICK_GEOM STICK_PLAYER` |
| `itemextinguish` | determines when dropped items are extinguished (bitwise OR) | `water death-material destroy` |
| `iteminteracts` | map entities dropped items interact with (bitwise OR) | `teleports pushers` |
| `itemfadetime` | time dropped items take to fade | `milliseconds` |
| `itemelasticity` | coefficient of restitution for dropped items hitting surfaces | `value` |
| `itemrelativity` | factor by which player velocity is transferred to dropped items | `value` |
| `itemliquidcoast` | speed at which dropped items coast through liquids | `value` |
| `itemweight` | weight of dropped items | `value` |
| `itembuoyancy` | buoyancy of dropped items | `value` |
| `itemspeeddelta` | rate at which dropped items turn towards their target | `value` |
| `itemspeedmin` | minimum speed of dropped items | `value` |
| `itemspeedmax` | maximum speed of dropped items, 0 = no limit | `value` |
| `itemrepulsion` | distance within which dropped items push each other apart, 0 = off | `distance` |
| `itemrepelspeed` | speed at which dropped items push each other apart | `value` |
| `itemrepeldelay` | time after being dropped before items push each other apart | `milliseconds` |
| `itemdropminspeed` | minimum speed of dropped items | `value` |
| `itemdropspreadxy` | horizontal angle between items dropped at the same time | `degrees` |
| `itemdropspreadz` | vertical angle between items dropped at the same time | `degrees` |
| `aiweaprangedodge` | how long a target takes to see a shot coming and start getting out of its way, limiting how far bots fire slow shots | `milliseconds` |
| `aiweaprangespread` | how many bodies wide a weapon's spread may grow before bots count a target as out of its range, when only about one shot in four lands | `value` |
| `aifleeradius` | live explosives with a smaller blast than this are not worth bots running from | `distance` |
| `aitimeout` | how long a stuck bot, blocked or making no progress towards its next waypoint, waits before each harder step to get unstuck, from finding another way to, in the end, killing itself to respawn; each step waits this much longer than the last | `milliseconds` |
| `aihunttime` | how long bots chase or escort in objective modes before re-evaluating | `milliseconds` |
| `aistresspaintime` | how long being hit adds to a bot's stress | `milliseconds` |
| `aistresspain` | how much stress being hit adds to a bot | `value` |
| `aienemymemory` | how long a bot sticks with an enemy that has gone out of sight, before aienemymemoryskill | `milliseconds` |
| `aienemymemoryskill` | how much longer than aienemymemory for each point of a bot's skill | `milliseconds` |
| `aipursuememory` | how long a bot pursuing an enemy keeps after them once they're out of sight, before aipursuememoryskill | `milliseconds` |
| `aipursuememoryskill` | how much longer than aipursuememory for each point of a bot's skill | `milliseconds` |
| `aienemyswitch` | how long after choosing an enemy a bot still looks for a better one, for each point of skill short of 111 | `milliseconds` |
| `aiitemgoalslow` | wait between a bot's goals to fetch an item at skill 0 | `milliseconds` |
| `aiitemgoalfast` | wait between a bot's goals to fetch an item at skill 100 | `milliseconds` |
| `ailookpaintime` | how recently a bot must be hit to look round for who did it | `milliseconds` |
| `ailookshottime` | how recent an enemy's shot must be for a bot to turn towards it | `milliseconds` |
| `aikickunskilled` | the share of the usual chance to kick an actor has at skill 0 | `value` |
| `aithrowfighting` | how recently an enemy must be seen for a bot to count as fighting when it thinks of throwing a grenade or mine | `milliseconds` |
| `aithrowmemory` | how long after losing sight of an enemy a bot still throws a grenade to where they were | `milliseconds` |
| `aithrowpress` | how long a bot holds a throw before giving up | `milliseconds` |
| `aitoolpress` | how long a bot holds the attack of a weapon used as a tool before giving up | `milliseconds` |
| `aiwatercheck` | how often a burning bot looks for water | `milliseconds` |
| `aibackupcheck` | how often a bot looks for team mates to back up, plus up to as long again | `milliseconds` |
| `aibackupbusy` | how recently seeing an enemy keeps a bot from backing up others | `milliseconds` |
| `aibackupmemory` | how recently a team mate must have fought to be backed up | `milliseconds` |
| `aiidleturn` | how often a bot with nowhere to go turns | `milliseconds` |
| `aiswitchdelay` | how long a bot waits to change to a better weapon at skill 0 | `milliseconds` |
| `aiswitchdelayskill` | how much sooner than aiswitchdelay for each point of a bot's skill | `milliseconds` |
| `aitopupchance` | percent chance a bot at skill 0 reloads after a fight, rising by half a percent for each point of skill | `value` |
| `dropkickchancemin` | percent chance of dropkicking at each check at skill 0 | `value` |
| `dropkickchancemax` | percent chance of dropkicking at each check at skill 100 | `value` |
| `aigoalroutes` | how many of a bot's best goals it weighs by their routes | `value` |
| `aigoalfails` | how many goals it can't find a way to a bot tries before it settles for what it has, so a pile of them can't stall a frame | `value` |
| `ailostlooks` | how many of the closest waypoints a bot off the waypoints looks for | `value` |
| `aithrowwait` | how long a bot keeps trying to get a planned grenade or mine into its hand and thrown before giving up | `milliseconds` |
| `aicoverretry` | how long a bot that found no cover waits before looking again | `milliseconds` |
| `aisteertime` | how long a bot keeps the point it steers for before checking the way again, while heading for the same waypoint | `milliseconds` |
| `aisettletime` | how long an actor waits beside someone standing where it was headed before taking itself to have arrived | `milliseconds` |
| `aiitemstart` | how long after play starts bots take every weapon to be waiting, as players know they all spawn then | `milliseconds` |
| `aidashreach` | about how far a dash or a running jump carries an actor before it's running again, which is how far ahead it checks the floor before one | `distance` |
| `ailandstep` | how far apart the spots are along a dash, step or shortcut that an actor checks the floor under | `distance` |
| `ailanddrop` | the furthest drop onto safe floor an actor will dash, jump or step off | `distance` |
| `aitoolcheck` | how often a bot looks for a purpose to use a weapon as a tool for | `milliseconds` |
| `aitoolwait` | how long a bot keeps trying to bring a weapon as a tool to bear before giving up | `milliseconds` |
| `aishovereach` | about how far a tool's push carries someone, which is how far a bot checks the floor behind them | `distance` |
| `aidousewall` | how close a wall must be for a bot in the air to bounce a tool off it back at itself | `distance` |
| `aiclosecheck` | how often a bot holding a weapon as a tool tries again to close in on an enemy past its reach | `milliseconds` |
| `aifirelockrange` | how much of a weapon's reach an enemy must be within before a bot begins firing it if it can't stop until it's empty | `value` |
| `aifirelockspare` | how many degrees to the side of a teammate a bot aims while it can't stop firing | `degrees` |
| `aiclearahead` | how many seconds of flight away a bot watches an incoming projectile it could clear | `seconds` |
| `aistickysafe` | how many times the radius of its blast, or the shot's, a stuck explosive must be from the bot's side before the bot sets it off | `value` |
| `aiwatertries` | how many of the nearest deep enough waypoints a burning bot weighs by their routes | `value` |
| `aikicktime` | how long after hopping up an actor keeps trying to land the kick | `milliseconds` |
| `aikickpress` | how long an actor holds jump for the hop before a kick if it doesn't leave the floor sooner | `milliseconds` |
| `aiclimbup` | how far up an actor looks to climb a ladder | `degrees` |
| `aiclimbhold` | how far up an actor looks to hold on to a ladder while climbing down or getting off, clear of level so an overshoot doesn't let go | `degrees` |
| `aiclimbaim` | how far up an enemy must be for an actor on a ladder to aim at them | `degrees` |
| `aidriftangle` | how far its keys may move an actor off its way before it checks the floor along where they take it | `degrees` |
| `dropkickair` | least time a dropkick is in the air before it can come down | `milliseconds` |
| `dropkickangle` | how far off its aim an enemy can be for an actor to dropkick, or for a dropkick to be coming their way | `degrees` |
| `dropkickcheck` | how often an actor in reach thinks about dropkicking | `milliseconds` |
| `dropkickmax` | a dropkick still in the air after this long is over | `milliseconds` |
| `dropkickstuck` | an actor with no room to get up after a dropkick for this long is lost | `milliseconds` |
| `dropkickturn` | degrees a second an actor turns while it winds up a dropkick | `value` |
| `aisightfloor` | least distance fog can cut a bot's sight to | `distance` |
| `aiavoidteamdist` | how far in front of team mates aiavoidteam looks for waypoints to steer clear of | `distance` |
| `aisweepmax` | most degrees a second a target crossing the view adds to how far off a correction of a bot's aim lands | `value` |
| `aisweepsettle` | the share of aisweepmax gone once the target has kept its course for aisweeptime | `value` |
| `aisweeptime` | how long a target must keep its course for a bot to settle on it, see aisweepsettle | `milliseconds` |
| `aiseengap` | how long out of sight before what a bot saw of an enemy no longer counts | `milliseconds` |
| `aiavoiddelay` | how often the list of things bots steer clear of is rebuilt | `milliseconds` |
| `aileadmax` | most seconds of flight a bot leads a target by, so a slow shot doesn't send its aim far off | `seconds` |
| `aileadsolve` | passes a bot makes at solving where a moving target and its shot meet | `value` |
| `aileadmove` | speed below which a target counts as standing still when a bot judges its lead | `value` |
| `aigoalweapon` | how far away bots without a loadout weapon with ammo treat one they want, as a multiplier of its distance | `value` |
| `aigoalrestock` | how far away armed bots treat a loadout weapon they want back, as a multiplier of its distance | `value` |
| `aigoaltrident` | multiplier of how far away bots treat the trident they threw, against other weapons they want | `value` |
| `aigoalitem` | how far away bots treat a weapon outside their loadout, as a multiplier of its distance | `value` |
| `aigoalobjective` | how far away bots treat an objective, as a multiplier of its distance | `value` |
| `aigoalheal` | multiplier of aigoalobjective for hurt bots guarding where they regenerate | `value` |
| `aigoalassist` | how far away bots treat a team-mate to escort, as a multiplier of their distance | `value` |
| `aiweightpull` | multiplier of waypoint pull when bots weigh routes | `value` |
| `aiweightdrag` | divisor of waypoint drag when bots weigh routes, 0 = ignore drag | `value` |
| `botbalancescale` | multiply the bot balance by this much | `value` |
| `botbalanceduel` | bot balancing method in duel;<br>-1 = always use numplayers, 0 = don't balance, 1 or more = fill to at least this many players | `value` |
| `botbalancesurvivor` | bot balancing method in survivor;<br>-1 = always use numplayers, 0 = don't balance, 1 or more = fill to at least this many players | `value` |
| `botmalenames` | list of names for male bots | `list` |
| `botfemalenames` | list of names for female bots | `list` |
| `botmalevanities` | list of vanity items for male bots | `list` |
| `botfemalevanities` | list of vanity items for female bots | `list` |
| `botmalemixers` | list of mixers for male bots | `list` |
| `botfemalemixers` | list of mixers for female bots | `list` |
| `botcolourseed` | random bot properties determined by colour as a seed (bitwise OR) | `name skill model loadout personality` |
| `botlefthanded` | percentage of bots that are left-handed, decided as each one joins | `percent` |
| `botrandomcase` | bots randomise the case of the first letter of their name if rnd(botrandomcase) > 0 | `value` |
| `enemylimit` | maximum number of enemies | `value` |
| `prizegrenade` | relative chance of a random prize being a grenade | `value` |
| `prizemine` | relative chance of a random prize being a mine | `value` |
| `prizerocket` | relative chance of a random prize being a rocket | `value` |
| `prizeminigun` | relative chance of a random prize being a minigun | `value` |
| `prizejetsaw` | relative chance of a random prize being a jetsaw | `value` |
| `prizeeclipse` | relative chance of a random prize being an eclipse | `value` |

`<mode>` is one of: `duel`, `survivor`, `gladiator`, `capture`, `defend`, `defendking`, `bomber`, `bomberhold`, `speedrun`, `speedrunlapped`, `speedrungauntlet`.

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `overtimeallow<mode>` | if scores are equal in `<mode>`, go into overtime | `value` |
| `overtimelimit<mode>` | maximum time overtime may last in `<mode>`, 0 = forever | `minutes` |

`<team>` is one of: `neutral`, `alpha`, `omega`, `enemy`, `environment`.

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `team<team>name` | display name of the `<team>` team | `string` |
| `team<team>colour` | colour of the `<team>` team | `colour` |
| `obitspawn` | death message for spawning inside solid matter | `string` |
| `obitspectator` | death message for switching to spectator while alive | `string` |
| `obitdrowned` | death message for drowning | `string` |
| `obitmelted` | death message for dying in lava | `string` |
| `obitchoked` | death message for dying in volumetric fog material | `string` |
| `obitdeathmat` | death message for entering death material | `string` |
| `obithurtmat` | death message for dying in hurt material | `string` |
| `obitlost` | death message for falling out of the map | `string` |
| `obitwrongcp` | death message for hitting the wrong checkpoint in speedrun | `string` |
| `obitburn` | death message for being burned to death by another player | `string` |
| `obitburnself` | death message for burning to death by one's own hand | `string` |
| `obitbleed` | death message for bleeding to death from another player | `string` |
| `obitbleedself` | death message for bleeding to death by one's own hand | `string` |
| `obitshock` | death message for being shocked to death by another player | `string` |
| `obitshockself` | death message for shocking oneself to death | `string` |
| `obitcorrode` | death message for being corroded to death by another player | `string` |
| `obitcorrodeself` | death message for corroding oneself to death | `string` |
| `obitobliterated` | death message for being obliterated (gibbed) | `string` |
| `obitheadless` | death message for being decapitated | `string` |
| `obitsuicide` | death message for suicides that match no other obituary | `string` |
| `obitkilled` | death message for kills that match no other obituary | `string` |
| `obitsplat` | death message for touching a lethal map model | `string` |
| `obitsquish` | death message for being crushed by moving geometry | `string` |
| `obitdropkick` | death message for being killed by a dropkick | `string` |
| `obitjanitor` | death message for being disposed of as trash by a janitor | `string` |

## Gameplay values

| Variable / Command | Description | Arguments / Fields |
| :--- | :--- | :--- |
| `autospecdelay` | time a player may remain dead before autospectate moves them to spectators | `milliseconds` |
| `bomberlockondelay` | determines the amount of time needed to hold throw button to achieve assisted pass to another team member | `milliseconds` |
| `capturecarryspeed` | movement speed added to players carrying a flag | `value` |
| `capturepickupdelay` | time a player needs to wait to be able to pick up a flag again after losing it | `milliseconds` |
| `fragbonus` | determines the amount of points a player gets for each frag | `value` |
| `enemybonus` | determines the amount of points a player gets for frags against neutral enemies in onslaught | `value` |
| `lasthitbonus` | determines the amount of points a player gets for last hits in gladiator | `value` |
| `headshotpoints` | determines the amount of bonus points a player gets when a frag is caused by a headshot | `value` |
| `multikillpoints` | determines the amount of bonus points a player gets for a double, triple, or multi kill | `value` |
| `multikillbonus` | determines if multikillpoints should be multiplied by 2, 3, or 4 as appropriate | `value` |
| `spreepoints` | determines the amount of points a player gets for achieving each level of killing spree for the first time | `value` |
| `spreebreaker` | determines the amount of points a player gets for ending an opponent's killing spree | `value` |
| `dominatepoints` | determines the amount of points a player gets when he achieves domination on another player | `value` |
| `revengepoints` | determines the amount of points a player gets when he gets revenge against a dominating player | `value` |
| `firstbloodpoints` | determines the amount of points a player gets when he makes the first kill of a match | `value` |
| `assistkilldelay` | determines the time in milliseconds after a registered hit in which that player's death awards an assist | `value` |
| `mapbalance` | determines if teams switch sides on asymmetrical maps at half time;<br>0 = off, 1 = capture/defend/bomber only, 2 = also with team spawns, 3 = forced | `value` |
| `teamkillban` | automatically ban player when warned this many times for teamkill | `value` |
| `teamkillkick` | automatically kick player when warned this many times for teamkill | `value` |
| `teamkillpenalty` | subtract this*fragbonus from the players points when teamkilling | `value` |
| `teamkillrestore` | restore the team score as if the teamkiller was never there if the point loss of the team was greater than this | `value` |
| `teamkilltime` | time threshold in which teamkills are counted | `minutes` |
| `teamkillwarn` | the limit of teamkills after which the player receives a warning | `value` |
