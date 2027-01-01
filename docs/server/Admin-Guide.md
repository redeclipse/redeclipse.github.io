---
title: Server - Admin Guide
layout: docs
origfile: server/Admin-Guide.md
origtitle: Admin-Guide
permalink: /docs/server/Admin-Guide
redirect_from:
  - /docs/server/Admin_Guide/
  - /wiki/server/Admin_Guide/
  - /docs/server-how-to/Admin-Guide/
  - /docs/server_how_to/Admin_Guide/
  - /wiki/server_how_to/Admin_Guide/
---
* TOC
{:toc}
Red Eclipse moderators and administrators have several powerful commands at their disposal to manage players and gameplay. This guide lists common admin commands, print it for a handy cheat sheet. For a complete list of admin commands and variables, see the [server variables](../variables/Server).

## Using Commands
### Entering Commands
To use the commands listed in this guide, open chat with `T` or `Enter` (or press `` ` `` or `/`) and type the command symbol `/`, followed by the desired command, and press Enter or Return to execute it.

### Client Numbers
Many commands use client numbers, abbreviated as `cn`, to refer to specific players on a server. To see client numbers, press the Tab key to open the scoreboard. Client numbers are listed in the column labeled `cn` next to each player's name. Use this number when a commands requires a client number as input.

### Hints
- When typing a command or a player name, pressing the Tab key will autocomplete the command or name being typed. Press Tab multiple times to cycle through possible autocompletions.
- Player nicknames can be used instead of client numbers, however the name must be entered exactly the same as it is displayed.

## Moderation Commands
When using this commands have the [Multiplayer Guidelines](../Multiplayer-Guidelines) in mind.

| Command                        | Description                                                                                                                                   |
|--------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| **setteam** `<cn>` `<team>`    | Moves a player to a specified team. `<team>` can be **1** - Alpha or **2** - Omega.                                                         |
| **limit** `<cn>`               | Limits a player from changing teams.                                                                                                          |
| **mute** `<cn>`                | Mutes a player.                                                                                                                               |
| **clearmutes**                 | Clears all current mutes.                                                                                                                     |
| **spectator** `<cn>` `<state>` | Moves a player to or from spectator. `<state>` can be **0** - Playing, **1** - Spectating, **2** - Quarantined, player cannot exit spectator  |
| **kick** `<cn>` `<reason>`     | "Kicks", or disconnects, a player from the server. The optional `<reason>`, attribute allows moderators to explain why the player was kicked. |
| **ban** `<cn>` `<reason>`      | Temporarily bans a player from the server. The optional `<reason>` attribute allows moderators to explain why the player was banned.          |
| **addpriv** `<cn>` `<priv>`    | Give temporary privileges to a player. `<priv>` can be **2** - supporter, **3** - moderator, **4** - administrator.                           |
| **resetpriv** `<cn>`           | Removes temporary privileges from a player.                                                                                                   |

## Administration Commands
With `mastermode <mode>`, you can limit the access to a server.

| `<mode>` | Description                                                                           |
|:--------:|---------------------------------------------------------------------------------------|
| 0        | **Normal** server operation                                                           |
| 1        | **Veto**, admins map votes pass immediately                                           |
| 2        | **Locked**, players with less than moderator privileges cannot join the game          |
| 3        | **Private**, players with less than moderator privileges cannot connect to the server |

## Master Server
The master server keeps the global lists, its allows, bans, mutes, limits, excepts and trusts, and its administrators change them while signed in on the website's account page. It passes all but the trusts to every listed server, one that has answered the master's ping: when the server is listed, each time it registers again, and whenever the lists change. Servers get the addresses only, never the reasons, which stay on the master as its moderators' notes. Global entries can't be removed from a server, not even the game server the master runs itself, and only a global except lifts them.
