---
title: Gameplay - Janitors
layout: docs
origfile: gameplay/Janitors.md
origtitle: Janitors
permalink: /docs/gameplay/Janitors
redirect_from:
  - /wiki/gameplay/Janitors/
---
* TOC
{:toc}
Janitors are flying machines that clean up the map. They belong to no team and leave you alone unless you attack one that has a prize, or cross one that another player has hacked. A match has about one for every three players, up to eight.

## Collecting junk
A janitor sucks up the junk that a fight leaves on the floor within about 8 metres: gibs, debris, empty shell casings, lost vanities and dropped items. It also cleans up bodies that have been lying around for 15 seconds: it hovers over one for about a second, the body dissolves, and it counts as one piece. While it's sucking something up you hear its suction and see the dust whirl into it.

## Prizes
After 50 pieces of junk, a janitor has found a prize. You can tell by the alarm and glow it gives off every few seconds, and because it's bigger, wobbles, sputters and throws out scraps. The load also makes it fly at half its usual speed. It carries on collecting, so you have some time to get to it.

Destroy it and it drops the prize for you, which is one of these:

- [Frag Grenade](weapons/Grenade)
- [Shock Mine](weapons/Mine)
- [Rocket Launcher](weapons/Rocket)
- [Heavy Minigun](weapons/Minigun)
- [Eclipse Rod](weapons/Eclipse)

Grenades and mines turn up twice as often as each of the others, and are the only prizes in Duel and Survivor.

A janitor has 25 health, a quarter of a player's, and never regenerates it, so any damage you do lasts. One with a prize shoots back at whoever attacks it with an [Electro Zapper](weapons/Zapper), at a quarter of the usual damage. One without a prize doesn't fight back, and drops nothing but the junk it was carrying.

## Full janitors
After 100 pieces a janitor is full. It's bigger again, slower still, smokes and strains, and stops collecting. It flies back to where it first appeared and empties itself there, and its prize is lost. If it can't get there, it eventually empties itself where it is. Destroy it before then and you still get the prize.

## Hacking
Each hit with the [Electro Zapper](weapons/Zapper) has a small chance (1 in 100) to hack a janitor. It then follows and protects you, and fights even without a prize, but never attacks you or your team.

## Server settings
Servers can change how many janitors there are, how much they collect, what they give and how they move. See the `janitor` variables in [Modes](../variables/Modes). A janitor never gives a weapon that is disabled or not allowed in the current mode, and picks a random one instead.
