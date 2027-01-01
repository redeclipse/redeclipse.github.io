---
title: Gameplay - Modes
layout: docs
origfile: gameplay/modes/Index.md
origtitle: modes/Index
permalink: /docs/gameplay/modes/
redirect_from:
  - /docs/gameplay/modes/Index/
  - /wiki/gameplay/modes/Index/
  - /docs/gameplay/Modes-and-Mutators/
  - /docs/gameplay/Modes_and_Mutators/
  - /wiki/gameplay/Modes_and_Mutators/
  - /docs/Mutator-Tips/
  - /docs/Mutator_Tips/
  - /wiki/Mutator_Tips/
---
* TOC
{:toc}
Red Eclipse has a variety of different game modes to choose from, with mutators to further tweak the experience. This page gives an overview of all available modes, mutators, their compatibility matrix, and [mutator tips](#mutator-tips). For details on a specific mode, open its page below.

## Modes

|                         Icon                          | Name                                     | Description                                                                                                                                                                                                                                                                                                                   |
|:-----------------------------------------------------:|------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| <img src="../../images/modes/demo.png" width="64px"/>| [Demo](Demo)| View recorded matches.|
| <img src="../../images/modes/editing.png" width="64px"/>| [Editing](../../editing/Basics)| Make your own custom maps. See [Mapping Tips](../../editing/Basics).|
| <img src="../../images/modes/deathmatch.png" width="64px"/>| [Deathmatch](Deathmatch)| Kill other players to score points using the [scoring system](../Scoring-System). The player or team with the most points at the end wins!|
| <img src="../../images/modes/capture.png" width="64px"/>    | [Capture the Flag](Capture-the-Flag)| Steal the other team's flag and return it to your base, without letting them take yours, to score points. Players that defend or escort their flag benefit from a powerful [buff](../Status-Effects), while carrying flags adds weight.|
| <img src="../../images/modes/defend.png" width="64px"/>| [Defend and Control](Defend-Control)| Stand near control points to secure them. Each control point you hold brings in a steady stream of points. While defending a secured control point, players receive a powerful [buff](../Status-Effects). Before enemy control points can be secured, they are overthrown to a neutral state.|
| <img src="../../images/modes/bomber.png" width="64px"/>| [Bomber Ball](Bomber-Ball)| Grab the ball and deliver it to the enemy base to score, but watch your bomb timer - it will explode if you hold on to it too long. Pass it to your teammates (with the F key) to keep it going. If the other team holds it, kill the carrier or intercept it midair. Players defending their base get [buffed](../Status-Effects). |
| <img src="../../images/modes/speedrun.png" width="64px"/>| [Speedrun](Speedrun)| Try to complete the obstacle course in the fastest time (or the most laps with *Lapped*), carefully managing your impulse and executing various [parkour moves](../Parkour-Guide).|

## Mutators

|                        Icon                          | Name      | Description                                                                                                                                                                                                                                      |
|:----------------------------------------------------:|-----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| <img src="../../images/modes/ffa.png" width="64px"/>       | FFA       | There are no teams, just every player for themselves in a free-for-all showdown. (Not available in CTF, Defend, or Speedrun Gauntlet, and in Bomber Ball it requires the *Hold* mutator)                                                          |
| <img src="../../images/modes/coop.png" width="64px"/>      | Coop      | All human players are forced onto the same team, battling against a team of bots ... and there are more of them than there are of you.                                                                                                           |
| <img src="../../images/modes/instagib.png" width="64px"/>  | Instagib  | Players spawn with 1 HP, so any hit is lethal. Unless the *Medieval* or *Kaboom* mutators are also selected, players only spawn with the rifle. All rifle spawns on the map become grenade spawns.                                               |
| <img src="../../images/modes/medieval.png" width="64px"/>  | Medieval  | Players only have swords for weapons. All sword spawns on the map become grenade spawns.                                                                                                                                                         |
| <img src="../../images/modes/kaboom.png" width="64px"/>    | Kaboom    | Players only have grenades and mines for weapons. Grenades and mines reload in this mutator like a normal loadout weapon, though your carry capacity remains default.                                                                            |
| <img src="../../images/modes/duel.png" width="64px"/>      | Duel      | Only two players spawn at a time. Other players spectate the two fighting and wait their turn in line before playing again. Winner respawns the next round, loser goes to the back of the line. Beat your opponents the most to win the match.   |
| <img src="../../images/modes/survivor.png" width="64px"/>  | Survivor  | All players spawn as normal, but there is no health regeneration. The last player or team standing wins the round. Players that die are placed in a queue to respawn in the next round.                                                          |
| <img src="../../images/modes/classic.png" width="64px"/>   | Classic   | Instead of having a menu to select your weapons from, you spawn with only a pistol. The rest of the weapons can be found on the ground, scattered across the map.                                                                                |
| <img src="../../images/modes/onslaught.png" width="64px"/> | Onslaught | Enemies such as drones, dancers and sentry turrets spawn in the maps while you fight against other players. If one of them kills you, you lose points!                                                                                                              |
| <img src="../../images/modes/vampire.png" width="64px"/>   | Vampire   | Dealing damage to opponents causes you to regain your own health. The default cap in this mutator is 200 health.                                                                                                                                 |
| <img src="../../images/modes/resize.png" width="64px"/>    | Resize    | As your health decreases, you get smaller and start slowing down and the converse is true for gaining health. If combined with instagib, instead you get bigger every time you kill someone, until getting killed takes you back to normal size. |
| <img src="../../images/modes/hard.png" width="64px"/>      | Hard      | No regeneration and radar.                                                                                                                                                                                                                       |
| <img src="../../images/modes/arena.png" width="64px"/>     | Arena     | Players are able to carry all weapons at once.                                                                                                                                                                                                   |
| <img src="../../images/modes/dark.png" width="64px"/>      | Dark      | Murder in the dark; reduces map lighting and gives players a flashlight.                                                                                                                                                                         |

## Mode-Exclusive Mutators
### Deathmatch

|                          Icon                        | Name       | Description                                                   |
|:----------------------------------------------------:|------------|---------------------------------------------------------------|
| <img src="../../images/modes/gladiator.png" width="64px"/> | Gladiator  | Fight in a confined area with increased pushback from damage. |
| <img src="../../images/modes/oldschool.png" width="64px"/> | Old School | Secure the most number of frags instead of points.            |

### Capture the Flag

|                            Icon                           | Name    | Description                                                                                                                                  |
|:---------------------------------------------------------:|---------|----------------------------------------------------------------------------------------------------------------------------------------------|
| <img src="../../images/modes/capturequick.png" width="64px"/>   | Quick   | Touching your own team's loose flag will instantly teleport it back to your base, instead of having to escort it there on foot.              |
| <img src="../../images/modes/capturedefend.png" width="64px"/>  | Defend  | When your flag is taken, you cannot return it. You must protect it from where it's dropped until the timer resets.                           |
| <img src="../../images/modes/captureprotect.png" width="64px"/> | Protect | You do not score for bringing a flag back to your base. Instead, simply pick up an opponent's flag and hold onto it for 15 seconds to score. |

### Defend and Control

|                          Icon                          | Name    | Description                                                                                                                                                             |
|:------------------------------------------------------:|---------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| <img src="../../images/modes/defendquick.png" width="64px"/> | Quick | When capturing enemy points, they change directly to your color, instead of passing through a neutral "overthrown" state first. |
| <img src="../../images/modes/defendking.png" width="64px"/>  | King    | One base, gain points by holding the base. |

### Bomber Ball

|                           Icon                          | Name   | Description                                                                                                                                                                                                                                                                                        |
|:-------------------------------------------------------:|--------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| <img src="../../images/modes/bomberbasket.png" width="64px"/> | Basket | The ball must be thrown into the goal to score, using the F key at a minimal distance.                                                                                                                                                                                                             |
| <img src="../../images/modes/bomberhold.png" width="64px"/>   | Hold   | There are no goals to drop the ball into. Instead, you get points for holding the ball as long as possible, but don't let the timer run out or you blow up and lose points! In this mode, the player holding the ball can kill opponents to reset the timer, allowing them to hold onto it longer. |
| <img src="../../images/modes/bomberassault.png" width="64px"/> | Assault | The ball spawns at a teams base and they attack for half the round, then it swaps over.                                                                                                                                                                                                            |

### Speedrun

|                             Icon                                | Name      | Description                                                                                                                                                                                    |
|:---------------------------------------------------------------:|-----------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| <img src="../../images/modes/speedrunlapped.png" width="64px"/>    | Lapped    | Try to complete the obstacle course the most number of times, carefully managing your impulse and executing various [parkour moves](../Parkour-Guide).                                         |
| <img src="../../images/modes/speedrunendurance.png" width="64px"/> | Endurance | Laps must be completed without dying at all; dying resets you back to the start.                                                                                                               |
| <img src="../../images/modes/speedrungauntlet.png" width="64px"/>  | Gauntlet  | One team (blue/Alpha) races to reach the goal and score points, while the other team (red/Omega) tries to shoot them before they can get there. Teams switch sides halfway through the match. |

## Mutatormatrix

|                        |      FFA      | Coop |   Instagib    |   Medieval    |    Kaboom     |      Duel       |    Survivor     | Classic | Onslaught |    Vampire     |    Resize     |     Hard      |     Arena     |     Dark      |
| :--------------------: | :-----------: | :--: | :-----------: | :-----------: | :-----------: | :-------------: | :-------------: | :-----: | :-------: | :------------: | :-----------: | :-----------: | :-----------: | :-----------: |
|        **Demo**        |       ✖       |  ✖   |       ✖       |       ✖       |       ✖       |        ✖        |        ✖        |    ✖    |     ✖     |       ✖        |       ✖       |       ✖       |       ✖       |       ✖       |
|      **Editing**       |   ✔<sup>6</sup> |  ✖ |       ✖       |       ✖       |       ✖       |        ✖        |        ✖        |    ✔    |     ✖     |       ✔        |       ✔       |       ✔       |   ✔<sup>6</sup> |     ✖       |
|     **Deathmatch**     |       ✔       |  ✔   |       ✔       |       ✔       |       ✔       |        ✔        |        ✔        |    ✔    |     ✔     |       ✔        |       ✔       |       ✔       |       ✔       |       ✔       |
|  **Capture the Flag**  |       ✖       |  ✔   |       ✔       |       ✔       |       ✔       |        ✔        |        ✔        |    ✔    |     ✔     |       ✔        |       ✔       |       ✔       |       ✔       |       ✔       |
| **Defend and Control** |       ✖       |  ✔   |       ✔       |       ✔       |       ✔       |        ✖        |        ✖        |    ✔    |     ✔     |       ✔        |       ✔       |       ✔       |       ✔       |       ✔       |
|    **Bomber Ball**     | ✖<sup>1</sup> |  ✔   |       ✔       |       ✔       |       ✔       | ✔<sup>2,3</sup> | ✔<sup>2,3</sup> |    ✔    |     ✔     |       ✔        |       ✔       |       ✔       |       ✔       |       ✔       |
|      **Speedrun**      | ✔<sup>4</sup> |  ✖   | ✖<sup>5</sup> | ✖<sup>5</sup> | ✖<sup>5</sup> |        ✖        |        ✖        |    ✖    |     ✔     | ✖<sup>5</sup>  | ✖<sup>5</sup> | ✖<sup>5</sup> | ✖<sup>5</sup> |       ✔       |
                                                                     
<sup>1 </sup>: available with mutator *Hold*  
<sup>2 </sup>: not available with mutator *Hold*  
<sup>3 </sup>: not available with mutator *Assault*  
<sup>4 </sup>: not available with mutator *Gauntlet*  
<sup>5 </sup>: available with mutator *Gauntlet*  
<sup>6 </sup>: implied by default in *Editing*

## Mutator Tips

For tips on mutators specific to a single game mode, see that mode's page above.

### FFA
<img src="../../images/modes/ffa.png" width="64px"/>

- The most important thing to remember in Free-for-All: no target or enemy is safe from your fire! Don't hesitate to let loose in a frenzy at everyone and everything you see.
- Unlike team modes, explosive items cannot possibly count against you in Free-for-All unless you hit yourself. Grab every single grenade, mine & rocket you can hold then use them quickly and strategically.
- The Free-for-All mutator is often used in Speedrun matches and forced in Edit mode.
- Any modes, mutators or combinations thereof with team objectives are incompatible with the Free-for-All mutator.
- Free-for-All can be used in Bomber-Ball matches if the Hold mutator is selected.
- Player coloring is different when the Free-for-All mutator is selected, and these settings can be controlled from the profile menu.

### Coop
<img src="../../images/modes/coop.png" width="64px"/>

- For more of a challenge, vote for a higher AI skill or use `/voteskill`, from Dummy through Rookie, Regular, Veteran and Elite to Aimbot. Co-op always has bots, even on a server where they are turned off. Server operators can also make bots better or worse in Co-op alone with `/botaiskillenemy`, or change how many there are with `/coopbalance`.
- In addition to A.I. skill, each weapon has a skew variable according to its name that affects A.I. accuracy. For example, `/shotgunaiskew1`.
- Bots may be formidable opponents in Deathmatch games, but the A.I. has problems keeping up with players in more complex modes.
- To make a Co-op match more interesting, enable the Survivor and/or Vampire Mutators.
- Bots are programmed in a specific way and some of their actions can be predictable, so use this to your advantage.
- A.I. movement is assisted by a large collection of invisible points on the map called waypoints. Bots use these waypoints to calculate their fastest or least dangerous routes.

### Instagib
<img src="../../images/modes/instagib.png" width="64px"/>

- Instagib matches are very fast-paced and hectic. While it may be easier to frag opponents, you are also fragged much more often yourself (the respawn time is shortened to reflect this).
- Rifle shots normally inflict splash damage, but this is disabled in Instagib games. So aim carefully!
- Grenades are also weakened - explosion radius is half the normal. Time your bombs!
- Remember, you can also attack opponents with melee kicks or certain other parkour moves in Instagib.
- Instagib is a very effective way to build your skill quickly with the Rifle's primary and secondary fire.
- To mix up an Instagib match, change the spawn weapon using `/weaponinsta`.

### Medieval
<img src="../../images/modes/medieval.png" width="64px"/>

- Grenades still spawn in the Medieval mutator, but mines are disabled by default.
- When attacking with the sword, impulse is almost as valuable as health. Spend your impulse wisely, and remember to crouch to regenerate it faster.
- As with any weapon, always aim for the head! A headshot is sure to inflict bleed damage and drain opponents' health quicker.
- Medieval is a very effective way to build your skill quickly with the Sword's primary and secondary attacks.
- When the Medieval mutator is voted with Instagib, it only takes one swipe to frag opponents!

### Kaboom
<img src="../../images/modes/kaboom.png" width="64px"/>

- On some maps, there are additional rockets that spawn only in Kaboom games.
- Kaboom matches on small and complicated maps can be very... explosive. Evasion is almost as important as your offense.
- Remember, you spawn with both grenades and mines! Switch between them often to maximize your combat effectiveness.
- Make use of the unique functionality of grenade and mine primary and secondary attacks. Learn their differences to boost your advantage.
- In Kaboom (especially Free-for-All), mines often cover lower surfaces. So, traverse using Wall Runs and Wall Jumps whenever you can.

### Duel
<img src="../../images/modes/duel.png" width="64px"/>

- For obvious reasons, the rocket does not spawn in the Duel mutator (though other explosives do by default).
- Duel matches are often very frustrating between two players of different skill level. However, there is much to be learned from other players when spectating! Don't let the length of a queue distract you from learning new strategy.
- Duels are typically carried out on smaller and more compact maps, which is why there is a separate map list for this mutator.
- Without health regeneration, every action toward opponents becomes a calculated risk. Be as cautious in your offense as your defense.
- If desired, game music can be silenced using `/musicvol 0`. This will allow you to hear your opponent's footsteps and parkour moves!
- For an extra challenge, combine Duel with the Hard mutator for disabled radar.

### Survivor
<img src="../../images/modes/survivor.png" width="64px"/>

- With no health regeneration, it is wiser to form a more cautious strategy than rushing into the heat of battle. Remember, the only goal in this mutator is survival to the end.
- Explosives and their recursive damage statuses are more dangerous than normal. Be on your guard for hidden mines and opponents wielding a grenade. By default the rocket does not spawn in Survivor.
- Snipers that camp behind cover are commonplace in Survivor. If possible, avoid routes with wide open spaces and stick to corridors or plenty of cover.
- Players that have just joined a Survivor match must wait in queue until the next round starts to spawn.
- In Free-for-All Survivor Deathmatch, taking cover in a hidden spot until the worst of the combat is over is not a poor strategy!

### Classic
<img src="../../images/modes/classic.png" width="64px"/>

- In addition to weapon spawn points, fragged players drop their weapons upon death to be picked up by other players (but will disappear after a few seconds).
- Once a weapon has spawned, it will not respawn until it has been dropped and disappears or is lost in a pit.
- Learn the locations of your favorite weapon spawns per map, for better control of your combat and to put yourself at a greater advantage.
- Playing Classic is an excellent way to develop your skill with every weapon and learn the effectiveness of new strategies, as well as determine what loadout you are most comfortable with when the choice is presented to you.
- Fun Fact: Classic used to be the default playstyle for Deathmatch mode, while choice of weapon loadout was a mutator called Arena.

### Onslaught
<img src="../../images/modes/onslaught.png" width="64px"/>

- The addition of drones and turrets is intended to complicate the action and add to the chaos of a match. It is especially overwhelming in Defend-and-Control, where you must hold the same spot for a set period of time.
- On some maps there are enemy gun turrets that spawn only when the Onslaught mutator is enabled.
- More targets to hit make weapons with a wider spread more rewarding to use. Now, where is that rocket?
- When critically wounded during Onslaught, keep your distance from annoying drones to avoid being picked off quickly.
- Dancers walk about until they notice you, then run at you and dropkick you for heavy damage. The kick goes straight, so listen for the footsteps and the cry, and step aside. A dancer that has kicked lies on the floor for a second and takes another to get up, which is the time to shoot it.
- Drone enemies travel at a slower default speed than normal bots, and utilize only 1 weapon (with added A.I. stupidity).

### Vampire
<img src="../../images/modes/vampire.png" width="64px"/>

- Because of the leech effect when players exchange health, combat during vampire matches can last for quite a while (especially when Survivor or Duel is also selected).
- Even with a large amount of health, a few direct hits will bring you back to reality quickly. Don't let your guard down.
- When the Resize mutator is also selected, players can grow larger than their normal size, proportional to the health increase.
- Obviously the most effective strategy in this mode is to deal as much damage as possible to as many opponents as possible. The Flamer and Zapper are excellent ways to cause residual damage which will conversely add to your health.
- During Vampire Capture-the-Flag it is advantageous to target a few weaker opponents to build up your health before making a run for the flag.

### Resize
<img src="../../images/modes/resize.png" width="64px"/>

- When combined with the Instagib mutator, you become larger every time you kill an enemy in Resize (until you die and return to normal size).
- A small target may be harder to hit, but also moves at a slower pace. Cover more width using a weapon with a larger spread.
- In a way, being far smaller or far larger than the default sized player has disadvantages. Aim for a delicate balance to negate the effect of this mutator.
- You may grow so large in Resize as to find yourself unable to fit in certain areas of maps. A little of your own weapon flak will shave off some of that extra mass.
- When smaller in size than your opponent, try to remain right beneath their field of view by jumping toward their feet.

### Hard
<img src="../../images/modes/hard.png" width="64px"/>

- As the name implies, the purpose of this mutator is to provide an added layer of difficulty to a match through handicaps.
- As with Survivor or Duel, there is no health regeneration in Hard matches. Tread carefully and make your shots count.
- No matter what radar style you have chosen, it is completely disabled during a Hard match. The element of surprise rests in the hands of every player.
- Remember, not only have you lost track of players and teammates, you also won't see explosives (including the rocket) spawn on your radar. Check their spawn points frequently.
- For a truly brutal Red Eclipse, try a Free-for-All Onslaught Hard Dark Deathmatch on a large map.

### Arena
<img src="../../images/modes/arena.png" width="64px"/>

- With the Arena mutator enabled, players can carry every loadout weapon at the same time instead of just two.
- Use weapon cycling or direct weapon binds to switch quickly between close-range and long-range tools for any engagement.

### Dark
<img src="../../images/modes/dark.png" width="64px"/>

- In the Dark mutator, ambient map lighting is heavily dimmed and each player spawns with a spotlight flashlight.
- Remember that your flashlight beam gives away your position and facing direction to nearby opponents; watch shadows and glowing weapon effects for ambushes.

## See Also
- **[Gameplay](../)** - Overview of Red Eclipse gameplay, guides and weapons.
- **[Mode Variables](../../variables/Modes)** - Console variables for game modes and mutators.
