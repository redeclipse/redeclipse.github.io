// Server browser and match monitor for /servers, built on the Red Eclipse Web API.
// See the Web API Guide (https://redeclipse.net/docs/server/Web-API-Guide) for the routes and fields used here.
(function()
{
    "use strict";

    // How a server's mode, mutators and state numbers read depends on its game protocol (status.gameversion),
    // taken from src/game/gamemode.h in redeclipse/base and redeclipse/oldsvnre.
    // Each entry applies from its protocol on and inherits whatever it leaves out; "gsp" is merged by mode id.
    // The game specific mutators always take the bits straight after the named ones.
    var OLDSTATES = ["Waiting", "Voting", "Intermission", "Playing", "Overtime"];
    var STATES = ["Waiting", "Getting Map", "Sending Map", "Readying", "Syncing Info", "Playing", "Overtime", "Intermission", "Voting"];
    var LAYOUTS = (function()
    {
        var changes = [
            { from: 0, // 1.2
                modes: ["Demo", "Editing", "Campaign", "Deathmatch", "Capture the Flag", "Defend the Flag", "Bomber Ball", "Time Trial"],
                mutators: ["Multi", "Team", "Instagib", "Medieval", "Ballistic", "Duel", "Survivor", "Arena", "Onslaught", "Hover", "Jetpack", "Vampire", "Expert", "Resize"],
                gsp: { 4: ["Return", "Defend", "Protect"], 5: ["Quick", "Conquer"], 6: ["Basket", "Hold"] },
                implied: { 2: ["Team"], 4: ["Team"], 5: ["Team"], 6: ["Team"] }, states: OLDSTATES, play: [3, 4] },
            { from: 217, // 1.3
                modes: ["Demo", "Editing", "Deathmatch", "Capture the Flag", "Defend the Flag", "Bomber Ball", "Time Trial"],
                mutators: ["Multi", "Team", "Coop", "Instagib", "Medieval", "Ballistic", "Duel", "Survivor", "Arena", "Onslaught", "Jetpack", "Vampire", "Expert", "Resize"],
                gsp: { 3: ["Return", "Defend", "Protect"], 4: ["Quick", "Conquer", "King"], 5: ["Hold"], 6: [] },
                implied: { 3: ["Team"], 4: ["Team"], 5: ["Team"] } },
            { from: 220, // 1.4
                modes: ["Demo", "Editing", "Deathmatch", "Capture the Flag", "Defend the Flag", "Bomber Ball", "Time Trial", "Gauntlet"],
                mutators: ["Multi", "Free for All", "Coop", "Instagib", "Medieval", "Kaboom", "Duel", "Survivor", "Classic", "Onslaught", "Jetpack", "Vampire", "Expert", "Resize"],
                gsp: { 3: ["Quick", "Defend", "Protect"], 4: ["Quick", "King"], 5: ["Hold", "Touchdown"], 7: ["Timed", "Hard"] },
                implied: { 1: ["Free for All", "Classic"] } },
            { from: 226, // 1.5
                modes: ["Demo", "Editing", "Deathmatch", "Capture the Flag", "Defend and Control", "Bomber Ball", "Race"],
                mutators: ["Multi", "Free for All", "Coop", "Instagib", "Medieval", "Kaboom", "Duel", "Survivor", "Classic", "Onslaught", "Freestyle", "Vampire", "Resize", "Hard", "Basic"],
                gsp: { 3: ["Quick", "Defend", "Protect"], 4: ["Quick", "King"], 5: ["Hold", "Basket", "Attack"], 6: ["Timed", "Endurance", "Gauntlet"], 7: [] } },
            { from: 227, states: STATES, play: [5, 6] },
            { from: 228, gsp: { 2: ["Gladiator", "Old School"] } }, // 1.6 is 230
            { from: 236, gsp: { 5: ["Hold", "Basket", "Assault"] } },
            { from: 238, implied: { 1: ["Free for All"] } },
            { from: 242, mutators: ["Multi", "Free for All", "Coop", "Instagib", "Medieval", "Kaboom", "Duel", "Survivor", "Classic", "Onslaught", "Freestyle", "Vampire", "Resize", "Hard", "Arena"] },
            { from: 244, mutators: ["Multi", "Free for All", "Coop", "Instagib", "Medieval", "Kaboom", "Duel", "Survivor", "Classic", "Onslaught", "Vampire", "Resize", "Hard", "Arena"] },
            { from: 245, // 2.0
                mutators: ["Free for All", "Coop", "Instagib", "Medieval", "Kaboom", "Duel", "Survivor", "Classic", "Onslaught", "Vampire", "Resize", "Hard", "Arena"],
                gsp: { 6: ["Lapped", "Endurance", "Gauntlet"] } },
            { from: 270, mutators: ["Free for All", "Coop", "Instagib", "Medieval", "Kaboom", "Duel", "Survivor", "Classic", "Onslaught", "Vampire", "Resize", "Hard", "Arena", "Dark"] },
            { from: 274, implied: { 1: ["Free for All", "Arena"] } },
            { from: 278, modes: ["Demo", "Editing", "Deathmatch", "Capture the Flag", "Defend and Control", "Bomber Ball", "Speedrun"] }
        ];
        var out = [], cur = {};
        changes.forEach(function(c)
        {
            var next = {};
            for(var k in cur) next[k] = cur[k];
            for(k in c) if(k !== "gsp") next[k] = c[k];
            if(c.gsp)
            {
                next.gsp = {};
                for(k in cur.gsp) next.gsp[k] = cur.gsp[k];
                for(k in c.gsp) next.gsp[k] = c.gsp[k];
            }
            out.push(cur = next);
        });
        return out;
    })();
    // how capable bots and enemies are, by the number the server reports
    var SKILLS = ["Dummy", "Rookie", "Regular", "Veteran", "Elite", "Aimbot"];
    var NOBOTMODES = ["Demo", "Editing", "Speedrun"];
    var MASTERMODES = ["Open", "Veto", "Locked", "Private", "Password"];
    // The game's default team colours, and the minimum luma of a colour drawn as text (the game's textcolourlevel).
    var TEAMCOLOURS = { neutral: 0x808080, alpha: 0x3030F0, omega: 0xF03030, enemy: 0xF0F030, environment: 0x30F030 };
    var TEXTCOLOURLEVEL = 0.55;
    // Icons drawn by dc, in bits/images/servers by the game's names; whatever has none is shown as text.
    var ICONPATH = "/bits/images/servers/";
    var MODEICONS = { "Demo": "demo", "Editing": "editing", "Deathmatch": "deathmatch", "Capture the Flag": "capture", "Defend the Flag": "defend",
        "Defend and Control": "defend", "Bomber Ball": "bomber", "Time Trial": "speedrun", "Race": "speedrun", "Speedrun": "speedrun" };
    // Mode specific mutators are named for their mode, as "Quick" means something different in each.
    var MUTATORICONS = ["arena", "classic", "coop", "dark", "duel", "ffa", "hard", "instagib", "kaboom", "medieval", "onslaught", "resize", "survivor", "vampire",
        "deathmatch-gladiator", "deathmatch-oldschool", "capture-quick", "capture-defend", "capture-protect", "defend-quick", "defend-king",
        "bomber-hold", "bomber-basket", "bomber-assault", "speedrun-lapped", "speedrun-endurance", "speedrun-gauntlet"];
    var TEAMICONS = ["alpha", "omega", "neutral", "spectator"];
    var RESIGNWAIT = 60000; // a session that ran out unused is replaced at most this often
    var FEEDSTEADY = 5000; // how long the match feed stays up before a drop counts as a fresh start
    var MAXFEEDPLAYERS = 256;
    // Where bridged chat comes from, as the game's config/bridge.cfg names them; anywhere else is shown as the web, as in the game.
    var BRIDGES = { web: ["web", "Web"], irc: ["irc", "IRC"], discord: ["discord", "Discord"], matrix: ["matrix", "Matrix"], xmpp: ["xmpp", "XMPP"],
        twitch: ["twitch", "Twitch"], telegram: ["telegram", "Telegram"], stoat: ["stoat", "Stoat"], revolt: ["stoat", "Stoat"] };
    // Privileges with icons, and those a server's operator can give locally, which have icons of their own.
    var PRIVILEGES = ["none", "player", "supporter", "moderator", "administrator", "developer", "founder"];
    var LOCALPRIVILEGES = ["supporter", "moderator", "administrator"];
    // A polled status has the words on the game's Privilege icons, where founder is founder and v1.6's operator sits just above moderator.
    var ICONPRIVILEGES = { founder: "founder", operator: "moderator" };
    // A polled status has each player's team colour. The game's default team colours changed often, even within a game version,
    // but no colour ever meant two teams, so one table names them all. Kappa and sigma were v1.6's extra teams with the Multi mutator.
    var POLLTEAMS = (function()
    {
        var teams = {
            neutral: [0x90A090, 0xA0A0A0, 0x909090, 0x707070, 0xAAAAAA, 0x606060, 0x808080],
            alpha: [0x5F66FF, 0x6060FF, 0x2020FF, 0x1040F8, 0x0000DD, 0x1010DD, 0x3030F0],
            omega: [0xFF4F44, 0xFF4040, 0xFF2020, 0xFF3210, 0xDD0000, 0xDD1010, 0xF03030],
            kappa: [0xFFD022, 0xFFFF40, 0xA0A020],
            sigma: [0x22FF22, 0x40FF40, 0x20A020]
        }, bycolour = {};
        Object.keys(teams).forEach(function(t) { teams[t].forEach(function(c) { bycolour[c] = t; }); });
        return bycolour;
    })();
    var MAPPATH = "/bits/images/maps/", MAPUNKNOWN = "/bits/images/servers/map-unknown.jpg";
    // everything on the feed, and the pings the scoreboard shows, which come only to those who ask
    var FEEDEVENTS = "default,ping";
    var POLLTIME = 5000, BACKOFFMIN = 1000, BACKOFFMAX = 30000, FEEDLINES = 100;
    var PREFKEY = "redeclipse.servers";

    var root = document.getElementById("servers");
    if(!root) return;
    var master = (root.getAttribute("data-master") || "https://play.redeclipse.net:28888").replace(/\/+$/, "");
    // signing in through the master, from account.js, to chat and moderate on the servers that let you
    var account = window.REAccount ? new window.REAccount.Account(master) : null;
    var PRIVRANKS = ["none", "player", "supporter", "moderator", "administrator", "developer", "founder"];
    var CONTROLTYPES = ["kick", "mute", "limit", "ban", "allow", "except"];
    // The Current Release from data/game.yml, numbered as server versions are (209 is 2.0.9), or 0 if unreadable.
    var release = (function(v)
    {
        var m = /^(\d)\.(\d)\.(\d)$/.exec(v || "");
        return m ? m[1] * 100 + m[2] * 10 + m[3] * 1 : 0;
    })(root.getAttribute("data-release"));

    // ---- helpers

    function el(tag, attrs, kids)
    {
        var e = document.createElement(tag);
        if(attrs) for(var k in attrs)
        {
            var v = attrs[k];
            if(v === undefined || v === null || v === false) continue;
            if(k === "class") e.className = v;
            else if(k === "text") e.textContent = v;
            else if(k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
            else e.setAttribute(k, v === true ? "" : v);
        }
        if(kids) append(e, kids);
        return e;
    }
    function append(e, kids)
    {
        if(!Array.isArray(kids)) kids = [kids];
        kids.forEach(function(c)
        {
            if(c === undefined || c === null || c === false) return;
            e.appendChild(typeof c === "object" ? c : document.createTextNode(String(c)));
        });
        return e;
    }
    function clear(e) { while(e.firstChild) e.removeChild(e.firstChild); return e; }
    function plain(s) { return String(s || "").replace(/\f(?:z..|\[[^\]]*\]|\([^)]*\)|\{[^}]*\}|<[^>]*>|.)/g, ""); }
    // Inline markdown matching the game's rendertext.cpp and Discord: **bold**, *italic*, _italic_, __underline__, ~~strike~~, `mono`.
    function rich(s)
    {
        var str = plain(s), frag = document.createDocumentFragment();
        if(!/[*_`~\\]/.test(str)) { if(str) frag.appendChild(document.createTextNode(str)); return frag; }
        var alnum = function(c) { return !!c && /[A-Za-z0-9]/.test(c); };
        var space = function(c) { return !c || /\s/.test(c); };
        var hascloser = function(start, delim, count, boundary)
        {
            var incode = false;
            for(var j = start; j < str.length && str[j] !== "\n"; j++)
            {
                var ch = str[j];
                if(delim === "`") { if(ch === "`") return j > start; continue; }
                if(incode) { if(ch === "`") incode = false; continue; }
                if(ch === "\\" && (str[j + 1] === "*" || str[j + 1] === "_" || str[j + 1] === "`" || str[j + 1] === "~")) { j++; continue; }
                if(ch === "`")
                {
                    var end = str.indexOf("`", j + 1), nl = str.indexOf("\n", j + 1);
                    if(end > j + 1 && (nl < 0 || end < nl)) { incode = true; continue; }
                    continue;
                }
                if(ch === delim)
                {
                    var run = 1;
                    while(str[j + run] === delim) run++;
                    var match = delim === "~" ? run === 2 : ((count === 1 && (run === 1 || run === 3)) || (count > 1 && run >= count));
                    if(match && j > start && !space(str[j - 1]) && (!boundary || !alnum(str[j + count]))) return true;
                    j += run - 1;
                }
            }
            return false;
        };
        var state = 0, buf = "";
        var flush = function()
        {
            if(!buf) return;
            var node = document.createTextNode(buf);
            if(state & 1) node = el("code", {}, node);
            if(state & 2) node = el("strong", {}, node);
            if(state & 20) node = el("em", {}, node);
            if(state & 8) node = el("u", {}, node);
            if(state & 32) node = el("del", {}, node);
            frag.appendChild(node);
            buf = "";
        };
        for(var i = 0; i < str.length; i++)
        {
            var ch = str[i];
            if(ch === "\n") { if(state) { flush(); state = 0; } buf += ch; continue; }
            if(state & 1)
            {
                if(ch === "`") { flush(); state &= ~1; continue; }
                buf += ch; continue;
            }
            if(ch === "\\" && (str[i + 1] === "*" || str[i + 1] === "_" || str[i + 1] === "`" || str[i + 1] === "~"))
            {
                buf += str[++i]; continue;
            }
            if(ch === "`" && hascloser(i + 1, "`", 1, false))
            {
                flush(); state |= 1; continue;
            }
            if(ch === "~")
            {
                var trun = 1;
                while(str[i + trun] === "~") trun++;
                if((i === 0 || str[i - 1] !== "~") && trun === 2)
                {
                    if((state & 32) && i > 0 && !space(str[i - 1])) { flush(); state &= ~32; i++; continue; }
                    if(!(state & 32) && !space(str[i + 2]) && hascloser(i + 2, "~", 2, false)) { flush(); state |= 32; i++; continue; }
                }
                buf += ch; continue;
            }
            if(ch === "*" || ch === "_")
            {
                var under = ch === "_", bbit = under ? 8 : 2, ibit = under ? 16 : 4, run = 1;
                while(str[i + run] === ch) run++;
                var prevsame = i > 0 && str[i - 1] === ch;
                if(!prevsame && i > 0 && !space(str[i - 1]) && run <= 3)
                {
                    if(run === 3 && (state & bbit) && (state & ibit) && (!under || !alnum(str[i + 3]))) { flush(); state &= ~(bbit | ibit); i += 2; continue; }
                    if(run >= 2 && (state & bbit) && (!under || !alnum(str[i + 2]))) { flush(); state &= ~bbit; i++; continue; }
                    if((state & ibit) && (!under || !alnum(str[i + 1]))) { flush(); state &= ~ibit; continue; }
                }
                if(!prevsame && run <= 3 && (!under || !alnum(str[i - 1])))
                {
                    if(run === 3 && !(state & (bbit | ibit)) && !space(str[i + 3]) && hascloser(i + 3, ch, 3, under)) { flush(); state |= bbit | ibit; i += 2; continue; }
                    if(run >= 2 && !(state & bbit) && !space(str[i + 2]) && hascloser(i + 2, ch, 2, under)) { flush(); state |= bbit; i++; continue; }
                    if(!(state & ibit) && !space(str[i + 1]) && hascloser(i + 1, ch, 1, under)) { flush(); state |= ibit; continue; }
                }
            }
            buf += ch;
        }
        flush();
        return frag;
    }
    // The times in the list are by the master's clock, which ours needn't agree with, so count by its clock: how far ours is ahead of it
    // comes from the time it stamps on what it sends. A list the browser revalidated comes back with its old stamp, which can only make
    // ours look further ahead, so polls keep the least seen; the live list's messages are always fresh.
    var skew = null;
    function stamped(t, fresh)
    {
        if(typeof t !== "number") return;
        var ahead = Date.now() / 1000 - t;
        skew = fresh || skew === null ? ahead : Math.min(skew, ahead);
    }
    function now() { return Date.now() / 1000 - (skew || 0); }
    function key(host, port) { return host + "/" + port; }
    function skey(s) { return key(s.host, s.port); }
    function address(s) { return (s.host.indexOf(":") >= 0 ? "[" + s.host + "]" : s.host) + ":" + s.port; }

    // The layout for a status, or the newest when it doesn't say which protocol it speaks.
    function layout(st)
    {
        var v = st && st.gameversion;
        if(typeof v !== "number") return LAYOUTS[LAYOUTS.length - 1];
        for(var i = LAYOUTS.length - 1; i > 0; i--) if(v >= LAYOUTS[i].from) return LAYOUTS[i];
        return LAYOUTS[0];
    }
    function slug(name) { name = name.toLowerCase().replace(/[^a-z]/g, ""); return name === "freeforall" ? "ffa" : name; }
    // The mode, then its mutators (leaving out those the mode implies), each with its icon where there is one.
    // A table's own entry, so a value from a server such as "constructor" finds nothing rather than something built in
    function own(t, i) { return t && Object.prototype.hasOwnProperty.call(t, i) ? t[i] : undefined; }
    function modeparts(st)
    {
        var l = layout(st), name = own(l.modes, st.modeid) || ("Mode " + st.modeid), gsp = own(l.gsp, st.modeid) || [], implied = own(l.implied, st.modeid) || [], mode = own(MODEICONS, name);
        var parts = [{ name: name, icon: mode ? "mode/" + mode : null }];
        for(var i = 0; i < 31; i++) if(st.mutators & (1 << i))
        {
            var specific = i >= l.mutators.length, m = specific ? gsp[i - l.mutators.length] : l.mutators[i];
            if(!m || implied.indexOf(m) >= 0) continue;
            var file = (specific ? mode + "-" : "") + slug(m);
            parts.push({ name: m, icon: MUTATORICONS.indexOf(file) >= 0 ? "mutator/" + file : null });
        }
        return parts;
    }
    function hasmut(st, name)
    {
        var i = layout(st).mutators.indexOf(name);
        return i >= 0 && !!(st.mutators & (1 << i));
    }
    // whether ordinary bots can play a status's mode, and whether anything in it goes by the AI skill, as the game has them
    function hasbots(st) { return hasmut(st, "Coop") || NOBOTMODES.indexOf(own(layout(st).modes, st.modeid)) < 0; }
    function botson(st) { return !!st.aibots || hasmut(st, "Coop"); }
    function hasai(st) { return own(layout(st).modes, st.modeid) !== "Demo" && (hasmut(st, "Onslaught") || (hasbots(st) && botson(st))); }
    function modename(st)
    {
        var parts = modeparts(st), muts = parts.slice(1).map(function(p) { return p.name; });
        return muts.length ? parts[0].name + ": " + muts.join(", ") : parts[0].name;
    }
    // An icon with its name on hover; the name is its alt text too, unless the name is written beside it.
    function icon(path, name, named)
    {
        return el("img", { class: "servers-icon", src: ICONPATH + path + ".png", alt: named ? "" : name, title: name });
    }
    // A mode or mutator as its icon, named beside it or only on hover; one with no icon is always named.
    function partview(p, named)
    {
        if(!p.icon) return el("span", { class: "servers-modepart" }, named ? p.name : el("small", { text: p.name }));
        return el("span", { class: "servers-modepart" }, [icon(p.icon, p.name, named), named ? p.name : null]);
    }
    function mutatornames(st) { return modeparts(st).slice(1).map(function(p) { return p.name; }).join(", "); }
    // Servers and masters from before the top Privilege's rename say creator for founder
    function privword(p) { return p === "creator" ? "founder" : p; }
    // As in the game, a Privilege icon takes the player's colour, so the icons are masks over it. Bots have one of their own,
    // and a Privilege the page doesn't know shows as none, as the game clamps it.
    function privicon(privilege, local, bot, colour)
    {
        privilege = privword(privilege);
        if(PRIVILEGES.indexOf(privilege) < 0) privilege = "none";
        local = local && LOCALPRIVILEGES.indexOf(privilege) >= 0;
        var name = bot ? "Bot" : privilege === "none" ? "No privilege" : privilege.charAt(0).toUpperCase() + privilege.slice(1) + (local ? ", given by this server" : "");
        var url = "url(" + ICONPATH + "privilege/" + (bot ? "bot" : (local ? "local" : "") + privilege) + ".svg)";
        return el("span", { class: "servers-priv", role: "img", "aria-label": name, title: name, style: "color:" + colour + ";-webkit-mask-image:" + url + ";mask-image:" + url });
    }
    // A player's standing as the game's own lines name it, such as "global moderator", when it is above minpriv
    function standing(c, minpriv)
    {
        var priv = c ? privword(c.privilege) : "";
        if(!c || c.bot || PRIVILEGES.indexOf(priv) <= PRIVILEGES.indexOf(minpriv)) return "";
        if(c.local && LOCALPRIVILEGES.indexOf(priv) >= 0) return "local " + priv;
        return { player: "player account", supporter: "global supporter", moderator: "global moderator", administrator: "global administrator",
            developer: "project developer", founder: "project founder" }[priv] || "";
    }
    // On joins and leaves a player's standing and account follow their name, as the game's own join line has them
    function handle(c)
    {
        var st = standing(c, "none");
        if(!st) return null;
        return " (" + st + (c.handle ? ": " + plain(c.handle) : "") + ")";
    }
    // Team icons are masks too, so they take the colour of the team's name beside them.
    function teamicon(team, name)
    {
        if(TEAMICONS.indexOf(team) < 0) team = "neutral";
        var url = "url(" + ICONPATH + "team/" + team + ".png)";
        return el("span", { class: "servers-teamicon", "aria-hidden": "true", title: name, style: "-webkit-mask-image:" + url + ";mask-image:" + url });
    }
    // A Master Mode's icon, before the server's name, as a mask coloured as the game's server browser colours them; hidden from screen readers when named beside it.
    function access(st, named)
    {
        var name = own(MASTERMODES, st.mastermode);
        if(typeof name !== "string") return null;
        var slug = name.toLowerCase(), url = "url(" + ICONPATH + "mastermode/" + slug + ".svg)";
        return el("span", { class: "servers-accessicon " + slug, role: named ? null : "img", "aria-label": named ? null : name, "aria-hidden": named ? "true" : null, title: name, style: "-webkit-mask-image:" + url + ";mask-image:" + url });
    }
    function reapedicon()
    {
        var url = "url(" + ICONPATH + "reaped.svg)";
        return el("span", { class: "servers-reapedicon", "aria-hidden": "true", style: "-webkit-mask-image:" + url + ";mask-image:" + url });
    }
    function reapedtag(s)
    {
        return s.reaped ? el("span", { class: "servers-tag servers-reaped", title: s.reaped.reason || "Reaped", text: "Reaped" }) : null;
    }
    function statename(st) { return typeof st.state === "number" ? layout(st).states[st.state] || "?" : ""; }
    function version(v)
    {
        if(typeof v !== "number") return "?";
        return Math.floor(v / 100) + "." + (Math.floor(v / 10) % 10) + "." + (v % 10);
    }
    // A game server's version and, when its status says, the protocol it speaks, which decides who can join it; null when neither is known
    function versionline(v, protocol)
    {
        var line = typeof v === "number" ? "Version " + version(v) : "";
        if(typeof protocol === "number") line += (line ? ", protocol " : "Protocol ") + protocol;
        return line || null;
    }
    // A game server's version, coloured by how it compares with the Current Release: Current, Outdated, or a Development Build.
    function versionview(v, protocol)
    {
        if(typeof v !== "number" || !release) return el("span", { title: versionline(v, protocol) }, version(v));
        var kind = v === release ? ["current", "Current", "the current release"]
            : v < release ? ["outdated", "Outdated", "older than the current release, v" + version(release)]
            : ["development", "Development", "a development build, newer than the current release, v" + version(release)];
        return el("span", { class: "servers-version " + kind[0], title: versionline(v, protocol) + ": " + kind[2] }, [version(v), el("span", { class: "sr-only", text: " (" + kind[1] + ")" })]);
    }
    function clock(secs)
    {
        secs = Math.max(0, Math.floor(secs));
        var m = Math.floor(secs / 60), s = secs % 60;
        return m + ":" + (s < 10 ? "0" : "") + s;
    }
    function remaining(ends) { return ends < 0 ? "No limit" : clock(ends - now()); }
    // Only a match in play (Playing or Overtime) has a meaningful time left; with no state to go on, trust the clock.
    function playing(st)
    {
        if(typeof st.state !== "number") return typeof st.ends === "number";
        return layout(st).play.indexOf(st.state) >= 0;
    }
    // Where a message sent over the Web API came from, as its icon, named on hover.
    function bridgeicon(via)
    {
        var b = Object.prototype.hasOwnProperty.call(BRIDGES, via) ? BRIDGES[via] : BRIDGES.web;
        return icon("bridge/" + b[0], "From " + b[1]);
    }
    // A weapon as the server names it to players, or by its id from servers too old to say.
    function weapon(m) { return m.weaponname || m.weapon || ""; }
    function teamname(t) { return typeof t === "string" && t ? t.charAt(0).toUpperCase() + t.slice(1) : ""; }
    // How long ago a unix time was, roughly.
    function ago(t)
    {
        var secs = Math.max(0, now() - t), n, unit;
        if(secs < 60) return "just now";
        if(secs < 3600) { n = Math.floor(secs / 60); unit = "minute"; }
        else if(secs < 86400) { n = Math.floor(secs / 3600); unit = "hour"; }
        else { n = Math.floor(secs / 86400); unit = "day"; }
        return n + " " + unit + (n === 1 ? "" : "s") + " ago";
    }
    // A player from the Web API, as the game shows one: their privilege's icon in the colour they chose, then their name in their team's.
    function playerview(p)
    {
        return el("span", { class: "servers-player", style: "color:" + teamtextcolour(p.team) }, [
            typeof p.privilege === "string" || p.bot ? privicon(p.privilege || "none", p.local, p.bot, playercolour(p.colour || 0, p.team)) : null,
            plain(p.name)
        ]);
    }
    // A timed speedrun's score, in milliseconds.
    function laptime(ms) { return ms > 0 ? clock(ms / 1000) + "." + String(ms % 1000).padStart(3, "0") : "no time"; }
    // Who won a match and on what, from a server's last match or a result on the Event feed, best first in its teams and players.
    function resultview(m, gv)
    {
        var map = m.maptitle || m.map, teams = m.teams || [], players = m.players || [], out = [], score;
        var teamview = function(t) { return el("span", { style: "color:" + teamtextcolour(t.team) }, [teamicon(t.team, teamname(t.team)), teamname(t.team)]); };
        if(teams.length >= 2)
        {
            score = m.timed ? laptime(teams[0].score) : teams[0].score + (teams[0].score < 0 || teams[1].score < 0 ? " to " : "-") + teams[1].score;
            if(m.draw) out.push(teamview(teams[0]), " and ", teamview(teams[1]), " drew " + score);
            else out.push(teamview(teams[0]), " won " + score);
        }
        else if(players.length)
        {
            var p = players[0];
            score = m.timed ? (p.points > 0 ? "in " + laptime(p.points) : "without a time") : "with " + p.points + " point" + (p.points === 1 ? "" : "s");
            if(m.draw && players.length >= 2) out.push(playerview(p), " and ", playerview(players[1]), " drew " + score);
            else out.push(playerview(p), " won " + score);
        }
        else out.push("Nobody won");
        out.push(" in " + modename({ modeid: m.modeid, mutators: m.mutators, gameversion: gv }).replace(/:.*$/, "") + " on " + map);
        return out;
    }

    // A team colour that's none of the defaults, as game mods rarely make it, names no team.
    function polledteam(st, p) { return typeof p.teamcolour === "number" ? POLLTEAMS[p.teamcolour] || null : null; }
    function polledname(st, p)
    {
        var team = polledteam(st, p), priv = typeof p.privilege === "string" ? ICONPRIVILEGES[p.privilege] || p.privilege : null;
        return el("span", { class: "servers-player", style: "color:" + teamtextcolour(team), title: team ? teamname(team) : null }, [
            priv ? privicon(priv, p.local, false, playercolour(p.colour || 0, team)) : null,
            plain(p.name)
        ]);
    }

    // A colour drawn as text, as the game draws it: lifted to a minimum luma by scaling it up, then mixing in white for what scaling can't reach.
    function textcolour(colour)
    {
        var v = [((colour >> 16) & 255) / 255, ((colour >> 8) & 255) / 255, (colour & 255) / 255];
        var luma = 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2], peak = Math.max(v[0], v[1], v[2]);
        if(luma >= TEXTCOLOURLEVEL) return colour;
        if(peak > 0)
        {
            var scale = Math.min(TEXTCOLOURLEVEL / luma, 1 / peak);
            v = v.map(function(c) { return c * scale; });
            luma *= scale;
        }
        if(luma < TEXTCOLOURLEVEL)
        {
            var mix = (TEXTCOLOURLEVEL - luma) / (1 - luma);
            v = v.map(function(c) { return c * (1 - mix) + mix; });
        }
        v = v.map(function(c) { return Math.round(Math.min(Math.max(c, 0), 1) * 255); });
        return (v[0] << 16) | (v[1] << 8) | v[2];
    }
    function csscolour(colour) { return "#" + ("00000" + colour.toString(16)).slice(-6); }
    function teamcolour(team) { return csscolour(TEAMCOLOURS[team] || TEAMCOLOURS.neutral); }
    function teamtextcolour(team) { return csscolour(textcolour(TEAMCOLOURS[team] || TEAMCOLOURS.neutral)); }

    // Player colours are chosen in game against a dark background, so they're lifted as text is to stay legible.
    function playercolour(colour, team) { return colour ? csscolour(textcolour(colour)) : teamtextcolour(team); }

    function backoff(n) { return Math.min(BACKOFFMAX, BACKOFFMIN * Math.pow(2, n)); }

    // ---- preferences, remembered per browser where storage allows

    var prefs = { filter: "", hideempty: false, sort: "players", dir: -1 };
    try
    {
        var saved = JSON.parse(window.localStorage.getItem(PREFKEY) || "{}");
        for(var p in prefs) if(saved && typeof saved[p] === typeof prefs[p]) prefs[p] = saved[p];
    }
    catch(e) {}
    function saveprefs() { try { window.localStorage.setItem(PREFKEY, JSON.stringify(prefs)); } catch(e) {} }

    // ---- the list

    var servers = new Map(), loaded = false, stale = false, transport = "connecting";

    // Everyone connected, spectators included; -1 when the server reports no status.
    function playercount(s) { return s.status && Array.isArray(s.status.players) ? s.status.players.length : -1; }

    var COLUMNS = [
        { id: "description", title: "Server", value: function(s) { return plain(s.description).toLowerCase(); } },
        { id: "players", title: "Players", icon: "servers-playersicon", value: playercount },
        { id: "map", title: "Map", value: function(s) { return s.status ? s.status.maptitle || s.status.map : ""; } },
        { id: "mode", title: "Mode", cls: "servers-wide", value: function(s) { return s.status ? modeparts(s.status)[0].name : ""; } },
        { id: "mutators", title: "Mutators", short: "Muts", cls: "servers-opt", value: function(s) { return s.status ? mutatornames(s.status) : ""; } },
        { id: "time", title: "Time", icon: "servers-timeicon", value: function(s) { return !s.status ? -2 : !playing(s.status) ? -1 : s.status.ends < 0 ? 1e12 : s.status.ends; } },
        { id: "version", title: "Version", short: "Ver", cls: "servers-opt", value: function(s) { return s.version || 0; } },
        { id: "address", title: "Address", cls: "servers-opt", value: function(s) { return skey(s); } }
    ];

    // a server sending fields of the wrong type sorts as nothing rather than stopping the whole list
    function sortvalue(col, s) { try { return col.value(s); } catch(e) { return ""; } }
    function sorted()
    {
        var col = COLUMNS.filter(function(c) { return c.id === prefs.sort; })[0] || COLUMNS[1];
        var list = Array.from(servers.values());
        list.sort(function(a, b)
        {
            var x = sortvalue(col, a), y = sortvalue(col, b);
            if(x < y) return -prefs.dir;
            if(x > y) return prefs.dir;
            if((a.priority || 0) !== (b.priority || 0)) return (b.priority || 0) - (a.priority || 0);
            return skey(a) < skey(b) ? -1 : 1;
        });
        return list;
    }

    function visible(s)
    {
        if(open && open.key === skey(s)) return true; // the server being watched never disappears under a filter
        if(prefs.hideempty && playercount(s) === 0) return false; // unknown counts stay, they may not be empty
        if(prefs.filter)
        {
            var f = prefs.filter.toLowerCase(), st = s.status || {};
            var hay = [plain(s.description), s.host, String(s.port), st.map || "", st.maptitle || "", s.status ? modename(st) : "", s.handle || ""];
            (st.players || []).forEach(function(p) { hay.push(plain(p.name)); });
            if(hay.join("\n").toLowerCase().indexOf(f) < 0) return false;
        }
        return true;
    }

    // The address is the server's join link, which opens the game and joins it.
    function addressbutton(s)
    {
        var a = el("a", { class: "servers-join", href: "redeclipse://" + s.host + ":" + s.port, title: "Join this server in Red Eclipse" });
        a.textContent = address(s);
        a.addEventListener("click", function(e) { e.stopPropagation(); });
        return a;
    }

    // ---- when people play: the master's peak players for each 15 minutes over eight weeks,
    // averaged for each weekday and hour in the viewer's own time, Monday first

    var HISTORYDAYS = 56, HISTORYREFRESH = 15 * 60 * 1000;
    var DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    function fetchhistory(url, done)
    {
        fetch(url + "?days=" + HISTORYDAYS)
            .then(function(res) { return res.ok ? res.json() : null; })
            .then(function(h) { if(h && Array.isArray(h.peaks)) done(h); })
            .catch(function() {});
    }
    function hourname(hr) { return (hr < 10 ? "0" : "") + hr + ":00"; }

    // Cells and gaps in whole screen pixels, so every gap paints as wide as the next: the cells as wide as fit, each row a
    // cell high (its shape from --heat-shape), and the day names' column takes what's left over. Stays on the stretchy
    // layout without ResizeObserver.
    function fitheat(grid)
    {
        if(!window.ResizeObserver) return;
        new ResizeObserver(function()
        {
            var d = window.devicePixelRatio || 1, w = Math.floor(grid.getBoundingClientRect().width * d);
            if(w <= 0) return;
            var style = getComputedStyle(grid), shape = parseFloat(style.getPropertyValue("--heat-shape")) || 1.4;
            var label = Math.ceil(parseFloat(style.fontSize) * 2.6 * d), gap = Math.max(1, Math.round(2 * d));
            var cell = Math.max(1, Math.floor((w - label - 24 * gap) / 24)), high = Math.max(1, Math.round(cell / shape));
            grid.style.setProperty("--heat-label", (w - 24 * (cell + gap)) / d + "px");
            grid.style.setProperty("--heat-cell", cell / d + "px");
            grid.style.setProperty("--heat-high", high / d + "px");
            grid.style.setProperty("--heat-gap", gap / d + "px");
            grid.classList.add("fitted");
        }).observe(grid);
    }

    // A grid of weekdays by hours, brighter the more were on, on a square root so the few on a quiet hour still show;
    // hatched where nothing is known, the hour now outlined. Hovering or tapping a cell shows its day, hour and players
    // in place of the summary. Null when there's no history at all.
    function heatmap(h, title)
    {
        var sums = [], counts = [], known = 0;
        for(var d = 0; d < 7; d++) { sums.push(new Array(24).fill(0)); counts.push(new Array(24).fill(0)); }
        h.peaks.forEach(function(p, i)
        {
            if(typeof p !== "number") return;
            var t = new Date((h.start + i * h.bucket) * 1000), day = (t.getDay() + 6) % 7;
            sums[day][t.getHours()] += p;
            counts[day][t.getHours()]++;
            known++;
        });
        if(!known) return null;
        var top = 0, bestday = 0, besthour = 0;
        var usual = sums.map(function(row, d) { return row.map(function(v, hr)
        {
            if(!counts[d][hr]) return null;
            var u = v / counts[d][hr];
            if(u > top) { top = u; bestday = d; besthour = hr; }
            return u;
        }); });
        var now = new Date(), nowday = (now.getDay() + 6) % 7, nowhour = now.getHours();
        var summary = top >= 0.5 ? "Busiest on " + DAYS[bestday] + "s around " + hourname(besthour) + ", about " + Math.round(top) + " playing" : "Usually quiet";
        var shade = function(v) { return "rgba(224, 72, 72, " + (0.12 + 0.88 * Math.sqrt(top > 0 ? v / top : 0)).toFixed(3) + ")"; };
        var readout = el("small", { "aria-live": "polite", text: summary });
        var grid = el("div", { class: "servers-heat", role: "img", "aria-label": title + " over the last eight weeks. " + summary + ".",
            onmouseleave: function() { readout.textContent = summary; } });
        usual.forEach(function(row, d)
        {
            grid.appendChild(el("span", { class: "servers-heatday", "aria-hidden": "true", text: DAYS[d].slice(0, 3) }));
            row.forEach(function(v, hr)
            {
                var tip = DAYS[d] + " " + hourname(hr) + ": " + (v === null ? "no record" : v < 0.05 ? "usually empty" : "about " + (Math.round(v * 10) / 10) + " playing");
                var show = function() { readout.textContent = tip; };
                grid.appendChild(el("span", { class: "servers-heatcell" + (v === null ? " unknown" : "") + (d === nowday && hr === nowhour ? " now" : ""),
                    style: v === null ? null : "background:" + shade(v), onmouseenter: show, onclick: show }));
            });
        });
        grid.appendChild(el("span", { "aria-hidden": "true" }));
        for(var hr = 0; hr < 24; hr++) grid.appendChild(el("span", { class: "servers-heathour", "aria-hidden": "true", text: hr % 6 ? "" : hourname(hr).slice(0, 2) }));
        fitheat(grid);
        var map = el("div", { class: "servers-history" }, [
            el("div", { class: "servers-historytitle" }, [el("span", { text: title }), readout]),
            grid
        ]);
        map.usualnow = usual[nowday][nowhour];
        return map;
    }

    // ---- page skeleton

    var bar = el("div", { class: "servers-bar" });
    var filter = el("input", { type: "search", class: "servers-filter", placeholder: "Filter by server, map, mode or player", "aria-label": "Filter servers", value: prefs.filter });
    var hideempty = el("input", { type: "checkbox", id: "servers-hideempty" });
    hideempty.checked = prefs.hideempty;
    var indicator = el("span", { class: "servers-indicator", role: "status" });
    append(bar, [filter, el("label", { for: "servers-hideempty", class: "servers-toggle" }, [hideempty, " Hide empty"])]);

    // beside when people play: how many are on now against how many usually are, the busiest server and the release
    var stats = el("div", { class: "servers-stats", "aria-live": "polite" });
    var globalnow = null; // usually on at this hour of this weekday, from the history
    function stat(value, label) { return el("div", { class: "servers-stat" }, [el("strong", { text: value }), el("span", { text: label })]); }
    function drawstats(people, active)
    {
        clear(stats);
        if(!loaded) return;
        append(stats, [
            stat(people, people === 1 ? "player on now" : "players on now"),
            stat(servers.size, (servers.size === 1 ? "server" : "servers") + ", " + active + " with players")
        ]);
        if(typeof globalnow === "number")
        {
            var usual = Math.round(globalnow);
            stats.appendChild(el("p", { class: "servers-statline", text: (usual < 1 ? "Usually quiet at this time" : "Usually about " + usual + " on at this time") +
                (people > usual + 1 ? ", busier than usual" : people + 1 < usual ? ", quieter than usual" : "") }));
        }
        var busiest = null;
        servers.forEach(function(s) { if(playercount(s) > 0 && (!busiest || playercount(s) > playercount(busiest))) busiest = s; });
        if(busiest) stats.appendChild(el("p", { class: "servers-statline" }, ["Busiest now: ",
            el("button", { type: "button", class: "servers-link", text: plain(busiest.description) || busiest.host, onclick: function() { openpanel(skey(busiest)); } }),
            " with " + playercount(busiest) + (playercount(busiest) === 1 ? " player" : " players")]));
        if(release) stats.appendChild(el("p", { class: "servers-statline" }, ["Current release: ", el("a", { href: "/download", text: "v" + version(release) })]));
    }

    var banner = el("div", { class: "servers-banner", role: "alert", hidden: true });
    var notice = el("div", { class: "servers-notice", role: "status", hidden: true });
    var thead = el("thead"), tbody = el("tbody");
    var table = el("table", { class: "servers-table" }, [thead, tbody]);
    // when people play across every server, above the list
    var global = el("div", { class: "servers-global", hidden: true });
    var top = el("div", { class: "servers-top" }, [global, el("div", { class: "servers-side" }, [bar, stats, indicator])]);
    var queuebox = el("div", { class: "servers-queue", hidden: true });
    append(clear(root), [top, queuebox, banner, notice, el("div", { class: "servers-scroll" }, table)]);
    function loadglobal()
    {
        fetchhistory(master + "/api/v1/history", function(h)
        {
            var map = heatmap(h, "When people play, by day and hour");
            clear(global);
            if(map) global.appendChild(map);
            global.hidden = !map;
            globalnow = map ? map.usualnow : null;
            queue();
        });
    }
    loadglobal();
    setInterval(loadglobal, HISTORYREFRESH);

    filter.addEventListener("input", function() { prefs.filter = filter.value; saveprefs(); render(); });
    hideempty.addEventListener("change", function() { prefs.hideempty = hideempty.checked; saveprefs(); render(); });

    function shownotice(text)
    {
        if(!text) { notice.hidden = true; return; }
        clear(notice);
        append(notice, [text, " ", el("button", { type: "button", class: "servers-dismiss", "aria-label": "Dismiss", text: "×", onclick: function() { notice.hidden = true; } })]);
        notice.hidden = false;
    }

    function renderhead()
    {
        var tr = el("tr");
        COLUMNS.forEach(function(c)
        {
            var active = prefs.sort === c.id;
            var label = c.icon ? el("span", { class: c.icon, "aria-hidden": "true" }) : c.short || c.title;
            var arrow = active ? el("span", { class: "servers-sortdir", "aria-hidden": "true", text: prefs.dir < 0 ? "▾" : "▴" }) : null;
            var abbr = c.icon || c.short;
            var b = el("button", { type: "button", class: "servers-sort" + (active ? " active" : ""), title: abbr ? c.title : null, "aria-label": abbr ? c.title : null }, [label, arrow]);
            b.addEventListener("click", function()
            {
                if(prefs.sort === c.id) prefs.dir = -prefs.dir;
                else { prefs.sort = c.id; prefs.dir = c.id === "players" || c.id === "version" ? -1 : 1; }
                saveprefs();
                render();
            });
            tr.appendChild(el("th", { class: c.cls, "aria-sort": active ? (prefs.dir < 0 ? "descending" : "ascending") : null }, b));
        });
        clear(thead).appendChild(tr);
    }

    function row(s)
    {
        var st = s.status, k = skey(s), everyone = st && Array.isArray(st.players) ? st.players : null;
        var tr = el("tr", { class: "servers-row" + (open && open.key === k ? " open" : ""), tabindex: "0", "aria-expanded": open && open.key === k ? "true" : "false" });
        var players = "–";
        // Everyone connected, spectators included and bots left out, with their names on hover.
        if(everyone)
            players = el("span", { title: everyone.length ? everyone.map(function(p) { return plain(p.name); }).join("\n") : "Nobody on" }, everyone.length + "/" + st.maxplayers);
        var time = "–";
        if(st) time = playing(st) ? el("span", { "data-ends": st.ends, text: remaining(st.ends) }) : el("small", { text: statename(st) || "?" });
        append(tr, [
            el("td", { class: "servers-desc", title: (plain(s.description) || s.host) + (s.handle ? " (" + s.handle + ")" : "") }, [s.reaped ? reapedicon() : st ? access(st) : null, plain(s.description) || s.host, s.handle ? el("span", { class: "servers-tag", text: s.handle }) : null, reapedtag(s)]),
            el("td", { class: "servers-num" }, players),
            el("td", { title: st && st.maptitle ? st.map : null }, st ? st.maptitle || st.map : "–"),
            el("td", { class: "servers-wide servers-mode", title: st ? modeparts(st)[0].name : null }, st ? partview(modeparts(st)[0], true) : "–"),
            el("td", { class: "servers-opt servers-mutators", title: st ? mutatornames(st) || null : null }, st ? modeparts(st).slice(1).map(function(p) { return partview(p, false); }) : null),
            el("td", { class: "servers-num" }, time),
            el("td", { class: "servers-opt" }, versionview(s.version, st && st.gameversion)),
            el("td", { class: "servers-opt servers-addr" }, addressbutton(s))
        ]);
        var toggle = function() { if(open && open.key === k) closepanel(); else openpanel(k); };
        tr.addEventListener("click", function(e) { if(!e.target.closest("button, a")) toggle(); });
        tr.addEventListener("keydown", function(e) { if((e.key === "Enter" || e.key === " ") && e.target === tr) { e.preventDefault(); toggle(); } });
        return tr;
    }

    var renderqueued = false;
    function render()
    {
        renderqueued = false;
        renderhead();
        // the open match stays where it is while the rows around it are rebuilt, as taking it out would scroll its feed
        // back to the top and take the focus from its chat
        var panel = open ? open.row : null, placed = false;
        Array.from(tbody.childNodes).forEach(function(c) { if(c !== panel) tbody.removeChild(c); });
        var list = sorted(), shown = 0, people = 0, active = 0;
        list.forEach(function(s)
        {
            people += Math.max(0, playercount(s));
            if(playercount(s) > 0) active++;
            if(!visible(s)) return;
            var r;
            try { r = row(s); } catch(e) { return; } // one server's bad status leaves the rest of the list standing
            shown++;
            if(panel && !placed && panel.parentNode === tbody) tbody.insertBefore(r, panel);
            else tbody.appendChild(r);
            if(panel && open.key === skey(s))
            {
                if(panel.parentNode !== tbody) tbody.appendChild(panel);
                placed = true;
            }
        });
        if(panel && !placed && panel.parentNode === tbody) tbody.removeChild(panel);
        if(!loaded) tbody.appendChild(el("tr", {}, el("td", { colspan: COLUMNS.length, class: "servers-empty", text: "Loading servers…" })));
        else if(!shown) tbody.appendChild(el("tr", {}, el("td", { colspan: COLUMNS.length, class: "servers-empty", text: servers.size ? "No servers match the filter." : "No servers are registered right now." })));
        drawstats(people, active);
        table.classList.toggle("stale", stale);
        if(open) open.update();
    }
    function queue() { if(!renderqueued) { renderqueued = true; requestAnimationFrame(render); } }

    function setstate(t, isstale)
    {
        transport = t;
        stale = !!isstale;
        indicator.className = "servers-indicator " + t;
        indicator.textContent = { live: "Live", polling: "Polling", connecting: "Connecting…", offline: "Offline" }[t];
        indicator.title = { live: "Updates arrive as they happen", polling: "Checking for updates every 5 seconds", connecting: "", offline: "The master server can't be reached" }[t];
        banner.hidden = t !== "offline";
        banner.textContent = "Can't reach the master server, retrying…" + (loaded ? " The list below may be out of date." : "");
        queue();
    }

    function setlist(list)
    {
        servers.clear();
        (list || []).forEach(function(s) { servers.set(skey(s), s); });
        loaded = true;
        listchanged();
    }
    function listchanged()
    {
        if(open && !servers.has(open.key))
        {
            closepanel();
            shownotice("This server has gone offline.");
        }
        if(wanted) { var w = wanted; wanted = null; if(servers.has(w)) openpanel(w); else shownotice("That server isn't on the list right now."); }
        queue();
    }


    // ---- the Matchmaking queue: people say how small a match they'd play and are sent to a server together once there are enough.
    // A place is the account's, wherever it queued from, so the live list opens with a session on the master for the account
    // this browser signed in to; without one, the page shows the queue and how to get an account.

    var THRESHOLDS = [2, 4, 6, 8], RENEWABLE = 1800;
    var rq = { counts: null, threshold: 0, expires: 0, channel: "", pop: null, error: "", flash: null, signedin: null, handle: "" };
    function queuesend(msg) { if(live && live.readyState === 1) { live.send(JSON.stringify(msg)); return true; } return false; }
    function queuejoin(channel, t)
    {
        rq.error = "";
        if(window.Notification && Notification.permission === "default") try { Notification.requestPermission(); } catch(e) {}
        queuesend({ queue: "join", source: "web", channel: channel, threshold: t });
        renderqueue();
    }
    function queueleave()
    {
        queuesend({ queue: "leave" });
        queuecleared();
    }
    function queuerenew() { queuesend({ queue: "renew" }); }
    function queuecleared()
    {
        rq.threshold = rq.expires = 0;
        rq.pop = null;
        stopflash();
        renderqueue();
    }
    // a page left in the background hears its match with a chime, a notification and a flashing title, and joins only when asked
    function chime()
    {
        try
        {
            var ac = new (window.AudioContext || window.webkitAudioContext)(), t = ac.currentTime;
            [660, 880].forEach(function(f, i)
            {
                var o = ac.createOscillator(), g = ac.createGain();
                o.frequency.value = f;
                g.gain.setValueAtTime(0.0001, t + i * 0.18);
                g.gain.exponentialRampToValueAtTime(0.2, t + i * 0.18 + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.18 + 0.3);
                o.connect(g).connect(ac.destination);
                o.start(t + i * 0.18);
                o.stop(t + i * 0.18 + 0.32);
            });
        }
        catch(e) {}
    }
    function startflash()
    {
        stopflash();
        var title = document.title, on = false;
        rq.flash = { title: title, timer: setInterval(function() { on = !on; document.title = on ? "Your match is ready" : title; }, 1000) };
    }
    function stopflash()
    {
        if(!rq.flash) return;
        clearInterval(rq.flash.timer);
        document.title = rq.flash.title;
        rq.flash = null;
    }
    window.addEventListener("focus", stopflash);
    function popserver() { return rq.pop ? servers.get(key(rq.pop.host, rq.pop.port)) : null; }
    function poplink() { return rq.pop ? "redeclipse://" + rq.pop.host + ":" + rq.pop.port : ""; }
    function popped(host, port)
    {
        rq.pop = { host: host, port: port };
        chime();
        if(!document.hasFocus()) startflash();
        if(window.Notification && Notification.permission === "granted") try
        {
            var s = popserver(), n = new Notification("Your match is ready", { body: s ? plain(s.description) || s.host : host + ":" + port, tag: "redeclipse-queue" });
            n.onclick = function() { window.focus(); n.close(); };
        }
        catch(e) {}
    }
    function queueevent(m)
    {
        switch(m.event)
        {
            case "queue":
                rq.counts = m.queue || null;
                break;
            case "queued":
                // the account's place, also on connecting when it has one from anywhere
                if(m.error) { rq.error = m.error; break; }
                rq.error = "";
                rq.threshold = m.threshold;
                rq.expires = m.expires || 0;
                rq.channel = m.channel || rq.channel;
                if(m.host && m.port && !rq.pop) rq.pop = { host: m.host, port: m.port };
                break;
            case "unqueued":
                queuecleared();
                if(m.reason === "expired") shownotice("Your place in the Matchmaking queue ran out.");
                else if(m.reason === "popped") shownotice("You didn't join your match in time, so you've left the Matchmaking queue.");
                break;
            case "pop":
                if(!m.mine) break;
                popped(m.host, m.port);
                break;
            default:
                return false;
        }
        renderqueue();
        return true;
    }
    // while queued the minutes left count down
    setInterval(function() { if(rq.threshold) renderqueue(); }, 30000);
    // the game's own wording, so the queue reads the same everywhere
    function queuecounts(q)
    {
        if(q.next && q.next.needed) return q.ready + " waiting, " + q.next.needed + " more needed for a " + q.next.threshold + "+ match";
        return q.ready ? q.ready + " waiting" : "Nobody is waiting yet";
    }
    // each channel is one version's servers and players, as the master names them
    function queuechannels() { return rq.counts && Array.isArray(rq.counts.channels) ? rq.counts.channels : []; }
    // one channel is the only version anyone can be matched on, so it says which and how to get it; with more, each row is named
    function versionnote(c)
    {
        return "Matches are played on the " + c.name + " version (v" + c.version + "). On Steam, " + (c.name === "release" ? "the default branch has it." : "switch to the " + c.name + " branch to join them.");
    }
    function channelname(c) { return c.name.charAt(0).toUpperCase() + c.name.slice(1) + " (v" + c.version + ")"; }
    function queueminutes()
    {
        var m = Math.max(1, Math.ceil((rq.expires - now()) / 60));
        return m === 1 ? "1 minute" : m + " minutes";
    }
    // who's waiting, as the game shows a player: their privilege's icon, display name or handle, then the handle, match size and
    // where they are
    function waitingview()
    {
        var entries = rq.counts && Array.isArray(rq.counts.entries) ? rq.counts.entries : [], named = queuechannels().length > 1;
        if(!entries.length) return null;
        return el("ul", { class: "servers-queuewaiting" }, entries.map(function(e)
        {
            var name = plain(e.displayname || ""), where = e.state === "held" ? ", on a server" : e.state === "travelling" ? ", on the way" : "";
            return el("li", {}, [
                privicon(e.privilege || "none", false, false, "currentColor"),
                el("span", { class: "servers-queuename", text: name || e.handle }),
                name ? el("span", { class: "servers-queuehandle", text: " (" + e.handle + ")" }) : null,
                " " + (named ? e.channel + " " : "") + e.threshold + "+" + where
            ]);
        }));
    }
    function renderqueue()
    {
        var channels = queuechannels(), mine = channels.filter(function(c) { return c.name === rq.channel; })[0];
        queuebox.hidden = !channels.length && !rq.threshold;
        if(queuebox.hidden) return;
        var title, help, actions = [], counts = [];
        if(rq.pop)
        {
            var s = popserver();
            title = "Your match is ready on " + (s ? plain(s.description) || s.host : rq.pop.host + ":" + rq.pop.port);
            help = "Join now, or leave the queue if you've changed your mind";
            actions.push(el("a", { class: "servers-queuebutton primary", href: poplink(), text: "Join", onclick: stopflash }));
        }
        else if(rq.threshold)
        {
            title = "You're in the Matchmaking queue for a " + rq.threshold + "+ match" + (mine ? " with " + channelname(mine) + " players" : "");
            help = "Carry on: you'll be asked to join once enough players are ready, your place lasts " + queueminutes() + " more";
            if(mine) counts.push(queuecounts(mine));
            if(rq.expires && rq.expires - now() <= RENEWABLE) actions.push(el("button", { type: "button", class: "servers-queuebutton", text: "Renew", title: "Keep your place for another 30 minutes", onclick: queuerenew }));
        }
        else
        {
            var can = live && rq.signedin;
            title = "Matchmaking queue";
            // signed in to an account the master wouldn't give a session for is a failure, not a missing account
            help = rq.signedin !== false ? "Pick a match size: everyone waiting is sent to a server together" :
                rq.handle ? "Couldn't sign in to the master as " + rq.handle + ", reload to try again" : null;
            // a row of sizes for each channel, as players can only join servers of their own version
            channels.forEach(function(c)
            {
                var row = [el("span", { class: "servers-queuelabel", text: channels.length > 1 ? channelname(c) : "Ready for" })];
                THRESHOLDS.forEach(function(t)
                {
                    row.push(el("button", { type: "button", class: "servers-queuebutton", text: t + "+", disabled: !can || null,
                        title: rq.signedin === false ? "You need an account to queue" : "Wait for a match of at least " + t + " " + channelname(c) + " players, counting anyone already on the server",
                        onclick: function() { queuejoin(c.name, t); } }));
                });
                actions.push(el("div", { class: "servers-queuerow" }, row));
                counts.push(channels.length > 1 ? channelname(c) + ": " + queuecounts(c) : queuecounts(c) + ". " + versionnote(c));
            });
        }
        if(rq.threshold || rq.pop) actions.push(el("button", { type: "button", class: "servers-queuebutton", text: "Leave queue", onclick: queueleave }));
        // without an account, how to get one: register it on the website or in the game, or sign in with one
        var helpview = help !== null ? el("span", { class: "servers-queuehelp", text: help }) : el("span", { class: "servers-queuehelp" }, [
            "You need an account to queue, which only takes an email: ",
            el("a", { href: "/account/register", text: "register one" }), " or ", el("a", { href: "/account/login?next=/servers", text: "sign in" }),
            ", or register in the game from the Account page of the Player menu."
        ]);
        clear(queuebox);
        append(queuebox, [
            el("div", { class: "servers-queuetext" }, [
                el("strong", { text: title }),
                helpview,
                el("span", { class: "servers-queuecounts", text: rq.error ? "Couldn't join: " + rq.error : !live ? "Waiting for the live list to reconnect" : counts.join(" · ") }),
                waitingview()
            ]),
            el("div", { class: "servers-queueactions" }, actions)
        ]);
    }

    // ---- staying up to date: the live list, with polling while it is down

    var live = null, livefails = 0, polltimer = null;

    // the account this browser signed in to, if any, gets a session on the master first, so the socket queues as it
    function connectlive()
    {
        rq.handle = "";
        var signedin = account ? account.me(true).then(function(me)
        {
            if(!me) return null;
            rq.handle = me.name || "";
            return account.mastersession();
        }) : Promise.resolve(null);
        signedin.then(function(sess) { openlive(sess); }, function() { openlive(null); });
    }
    function openlive(sess)
    {
        rq.signedin = !!sess;
        var url = master.replace(/^http/, "ws") + "/api/v1/live" + (sess ? "?token=" + encodeURIComponent(sess.token) : "");
        try { live = new WebSocket(url); }
        catch(e) { liveclosed(); return; }
        var ws = live, opened = false;
        ws.onmessage = function(e)
        {
            var m;
            try { m = JSON.parse(e.data); } catch(err) { return; }
            stamped(m.time, true);
            switch(m.event)
            {
                case "snapshot":
                    opened = true;
                    livefails = 0;
                    stoppolling();
                    setstate("live");
                    setlist(m.servers);
                    break;
                case "add": case "update":
                    if(m.server) { servers.set(skey(m.server), m.server); listchanged(); }
                    break;
                case "remove":
                    servers.delete(key(m.host, m.port));
                    listchanged();
                    break;
                default:
                    queueevent(m);
                    break;
            }
        };
        ws.onclose = function() { if(ws === live) { live = null; liveclosed(opened); renderqueue(); } };
    }
    function liveclosed(wasopen)
    {
        if(wasopen) livefails = 0;
        if(transport === "live") setstate("connecting", loaded);
        startpolling();
        setTimeout(connectlive, backoff(livefails++));
    }

    // Polling runs only while the live list is down; each start gets a new generation so a request
    // still in flight from an earlier run can't revive it.
    var pollgen = 0, polling = false;
    function poll(gen)
    {
        polltimer = null;
        // "no-cache" has the browser revalidate with the list's ETag itself; setting If-None-Match by hand
        // would need a CORS preflight the master doesn't allow that header in
        fetch(master + "/api/v1/servers", { cache: "no-cache" }).then(function(r)
        {
            if(!r.ok) throw new Error(r.status);
            return r.json();
        }).then(function(data)
        {
            if(gen !== pollgen) return;
            if(data) { stamped(data.time, false); setlist(data.servers); }
            setstate("polling");
        }).catch(function()
        {
            if(gen === pollgen) setstate("offline", loaded);
        }).then(function()
        {
            if(gen === pollgen && polling) polltimer = setTimeout(function() { poll(gen); }, POLLTIME);
        });
    }
    function startpolling() { if(polling) return; polling = true; poll(++pollgen); }
    function stoppolling() { polling = false; pollgen++; if(polltimer) { clearTimeout(polltimer); polltimer = null; } }

    // ---- the match monitor

    var open = null, wanted = null;

    var RELAYERRORS = {
        403: "This server doesn't allow its match to be relayed.",
        404: "This server isn't linked to the master server right now.",
        414: "The request was too long for the relay.",
        502: "The master server lost its link to this server.",
        503: "The relay for this server is busy.",
        504: "This server didn't answer in time."
    };
    var RETRYABLE = { 502: true, 503: true, 504: true };

    function Panel(k)
    {
        var self = this;
        this.key = k;
        this.closed = false;
        this.players = new Map();
        this.teams = [];
        this.feed = [];
        this.feedfails = 0;
        this.feedsince = 0;
        this.resigned = 0;
        this.fetchfails = 0;
        this.ws = null;
        this.timers = [];

        this.map = null;
        this.mapshot = null;
        var self = this;
        // A new or custom map has no preview here, so ask the server for its own, then show none.
        this.mapimg = el("img", { class: "servers-mapimg", width: 128, height: 128, alt: "", hidden: true, onerror: function()
        {
            if(self.mapshot) { var shot = self.mapshot; self.mapshot = null; this.src = shot; }
            else if(this.src.indexOf(MAPUNKNOWN) < 0) this.src = MAPUNKNOWN;
        } });
        this.info = el("div", { class: "servers-matchinfo" });
        this.busy = el("div", { class: "servers-busy" }, el("p", { class: "servers-nohistory", text: "No history yet" }));
        this.message = el("p", { class: "servers-message", hidden: true });
        this.board = el("div", { class: "servers-board" });
        this.objectives = el("ul", { class: "servers-objectives", hidden: true });
        this.feedstate = el("p", { class: "servers-feedstate" });
        this.feedlist = el("ol", { class: "servers-feed", "aria-live": "polite" });
        this.token = null;
        this.privilege = "none";
        this.standing = el("p", { class: "servers-standing", hidden: !account });
        this.chatinput = el("input", { type: "text", maxlength: 260, placeholder: "Chat on this server", "aria-label": "Chat on this server" });
        this.chat = el("form", { class: "servers-chat", hidden: true, onsubmit: function(e)
        {
            e.preventDefault();
            var text = self.chatinput.value.trim();
            if(!text || !self.ws || self.ws.readyState !== 1) return;
            self.ws.send(JSON.stringify({ say: text }));
            self.chatinput.value = "";
        } }, [this.chatinput, el("button", { type: "submit", text: "Send" })]);
        this.mod = el("div", { class: "servers-mod", hidden: true });
        this.scoreboard = el("div", { class: "servers-scoreboard" }, [el("h3", { text: "Scoreboard" }), this.objectives, this.board, this.mod]);
        var closebtn = el("button", { type: "button", class: "servers-close", "aria-label": "Close", text: "×", onclick: function() { closepanel(); } });
        // As the game lays it out: the map preview beside the match, then when it's usually busy beside what's happening
        // there now, then the scoreboard, or why there isn't one in its place.
        this.cell = el("td", { colspan: COLUMNS.length }, [closebtn,
            el("div", { class: "servers-match" }, [this.mapimg, this.info]),
            el("div", { class: "servers-activity" }, [this.busy,
                el("div", { class: "servers-feedbox" }, [el("div", { class: "servers-historytitle", text: "Match feed" }), this.feedstate, this.feedlist, this.standing, this.chat])]),
            el("div", { class: "servers-panelbody" }, [this.message, this.scoreboard])
        ]);
        this.row = el("tr", { class: "servers-panel" }, this.cell);

        var s = servers.get(k);
        if(s) this.loadbusy(s);
        if(s && s.relay >= 1)
        {
            this.base = master + "/relay/" + encodeURIComponent(s.host) + "/" + s.port + "/api/v1";
            this.refresh(); // the scoreboard shouldn't wait on the feed, which may be slow or blocked
            this.connect();
        }
        else
        {
            this.scoreboard.hidden = this.feedlist.hidden = this.standing.hidden = true;
            this.feedstate.textContent = "No match feed";
            this.say(s && s.status && s.status.polled
                ? "This server isn't linked to the master server, which asks it how it's doing every 30 seconds instead, so there's no live match to show."
                : "This server isn't linked to the master server, so there's no live match to show.");
        }
        this.update();
    }

    Panel.prototype.later = function(fn, ms) { var self = this; this.timers.push(setTimeout(function() { if(!self.closed) fn(); }, ms)); };

    Panel.prototype.say = function(text) { this.message.textContent = text || ""; this.message.hidden = !text; };

    Panel.prototype.get = function(path)
    {
        return fetch(this.base + path, { cache: "no-store" }).then(function(r)
        {
            if(!r.ok) { var e = new Error(r.status); e.status = r.status; throw e; }
            return r.json();
        });
    };

    // The feed sends no snapshot, so fetch the match whenever the feed (re)opens or a new match starts.
    Panel.prototype.refresh = function()
    {
        var self = this;
        // older servers have no objectives to give, which is no reason to show no match, but a busy relay is asked again with the rest
        var objectives = this.get("/objectives").catch(function(e) { if(e.status === 503) throw e; return null; });
        return Promise.all([this.get("/players"), this.get("/teams"), objectives]).then(function(res)
        {
            if(self.closed) return;
            self.fetchfails = 0;
            self.players.clear();
            (res[0] || []).forEach(function(p) { self.players.set(p.cn, p); });
            self.teams = res[1] || [];
            self.say("");
            self.drawobjectives(res[2]);
            self.drawboard();
        }).catch(function(e)
        {
            if(self.closed) return;
            self.say(RELAYERRORS[e.status] || "Couldn't fetch this server's match.");
            if(!e.status || RETRYABLE[e.status]) self.later(function() { self.refresh(); }, e.status === 503 ? 1000 : backoff(self.fetchfails++));
        });
    };

    Panel.prototype.connect = function()
    {
        var self = this, opened = false;
        if(!this.feedfails) this.feedstate.textContent = "Connecting to the match feed…";
        var ws;
        try { ws = new WebSocket(this.base.replace(/^http/, "ws") + "/events?events=" + FEEDEVENTS); }
        catch(e) { this.feedclosed(false); return; }
        this.ws = ws;
        ws.onopen = function()
        {
            var first = !self.feedopened;
            opened = self.feedopened = true;
            self.feedsince = Date.now();
            self.feedstate.textContent = "";
            if(!first) self.refresh(); // catch up on what was missed while the feed was down
            self.signin();
        };
        ws.onmessage = function(e)
        {
            var m;
            try { m = JSON.parse(e.data); } catch(err) { return; }
            self.event(m);
        };
        ws.onclose = function() { if(self.ws === ws) { self.ws = null; self.signedout(); self.feedclosed(opened); } };
    };

    // ---- signing in on the feed with a session from the master, the same words the game uses

    Panel.prototype.showstanding = function(text, signinlink)
    {
        clear(this.standing);
        append(this.standing, [text, signinlink ? [" ", el("a", { href: "/account/login?next=/servers", text: "Sign in" })] : null]);
    };

    Panel.prototype.signin = function()
    {
        var self = this, s = servers.get(this.key);
        if(!account || !this.ws) return;
        account.me().then(function(me)
        {
            if(self.closed || !self.ws) return;
            if(!me) { self.showstanding("Not signed in", true); return; }
            if(!s || s.relay < 2) { self.showstanding("Not signed in: this server doesn't allow signing in through the relay"); return; }
            self.showstanding("Signing in…");
            account.session(s.host, s.port).then(function(sess)
            {
                if(self.closed || !self.ws || self.ws.readyState !== 1) return;
                self.token = sess.token;
                self.ws.send(JSON.stringify({ token: sess.token }));
            }, function(err)
            {
                if(self.closed) return;
                self.showstanding("Not signed in: " + err.message, err.status === 401);
            });
        });
    };

    Panel.prototype.signedout = function()
    {
        this.privilege = "none";
        this.chat.hidden = true;
        this.mod.hidden = true;
    };

    // the feed's answer to the session, which also comes again when the session ends
    Panel.prototype.authed = function(m)
    {
        var s = servers.get(this.key);
        if(m.error || m.privilege === "none")
        {
            var had = this.token;
            this.signedout();
            this.token = null;
            // a session that ran out unused, so get another, once
            if(had && s && Date.now() - this.resigned > RESIGNWAIT) { this.resigned = Date.now(); account.forget(s.host, s.port); this.signin(); return; }
            this.showstanding("Not signed in" + (m.error ? ": " + m.error : ""));
            return;
        }
        this.privilege = privword(m.privilege);
        this.showstanding("Signed in as " + plain(m.name) + " (" + (m.local ? "local " : "") + m.privilege + ")");
        this.chat.hidden = false;
        this.moderation();
    };

    Panel.prototype.said = function(m)
    {
        if(m.error) this.line(["Not sent: " + m.error], "refused");
        else if(m.cut) this.line(["Cut short to " + m.cut + " characters"], "refused");
    };

    // ---- moderation, website only: the server's Controls and a map change, for those its locks allow

    Panel.prototype.authget = function(method, path, body)
    {
        var init = { method: method, cache: "no-store", headers: { Authorization: "Bearer " + this.token } };
        if(body) { init.headers["Content-Type"] = "application/json"; init.body = JSON.stringify(body); }
        return fetch(this.base + path, init).then(function(r)
        {
            return r.json().catch(function() { return {}; }).then(function(j) { return { status: r.status, json: j }; });
        });
    };

    Panel.prototype.moderation = function()
    {
        var self = this;
        if(PRIVRANKS.indexOf(this.privilege) < PRIVRANKS.indexOf("moderator") || !this.token) { this.mod.hidden = true; return; }
        this.authget("GET", "/controls").then(function(r)
        {
            if(self.closed || !self.token) return;
            self.drawmod(r.status === 200 && Array.isArray(r.json) ? r.json : [], r.status === 200 ? "" : r.json.error || "Couldn't fetch the controls.");
        }, function() { if(!self.closed) self.drawmod([], "Couldn't fetch the controls."); });
    };

    Panel.prototype.drawmod = function(controls, note)
    {
        var self = this, s = servers.get(this.key), st = s && s.status;
        var msg = el("p", { class: "servers-modnote", text: note || "", hidden: !note });
        var done = function(r, ok)
        {
            if(r.status === ok || r.status === 200) self.moderation();
            else { msg.textContent = r.json.error || "That didn't work (" + r.status + ")."; msg.hidden = false; }
        };
        var rows = controls.map(function(c)
        {
            return el("tr", {}, [
                el("td", { text: c.type }),
                el("td", { text: [c.name, c.handle ? "(" + plain(c.handle) + ")" : null].filter(Boolean).join(" ") || (c.ip ? c.ip + (c.mask ? "/" + c.mask : "") : "") }),
                el("td", { text: c.reason || "" }),
                el("td", { text: c.by || c.source || "" }),
                el("td", {}, c.scope === "global" ? "global" : el("button", { type: "button", text: "Remove", onclick: function()
                {
                    self.authget("DELETE", "/controls/" + encodeURIComponent(c.id)).then(function(r) { done(r, 200); });
                } }))
            ]);
        });
        var who = el("select", { "aria-label": "Player" }, Array.from(this.players.values()).filter(function(p) { return !p.bot; }).map(function(p)
        {
            return el("option", { value: p.cn, text: plain(p.name) + " (" + p.cn + ")" });
        }));
        var what = el("select", { "aria-label": "Control" }, CONTROLTYPES.map(function(t) { return el("option", { value: t, text: t.charAt(0).toUpperCase() + t.slice(1) }); }));
        var why = el("input", { type: "text", placeholder: "Reason", "aria-label": "Reason", maxlength: 100 });
        var add = el("form", { onsubmit: function(e)
        {
            e.preventDefault();
            if(!who.value) return;
            self.authget("POST", "/controls", { cn: Number(who.value), type: what.value, reason: why.value || undefined }).then(function(r) { done(r, 201); });
        } }, [who, what, why, el("button", { type: "submit", text: "Apply" })]);
        var modes = st ? layout(st).modes : [];
        var mapname = el("input", { type: "text", placeholder: "Map, such as bloodlust", "aria-label": "Map" });
        var mode = el("select", { "aria-label": "Mode" }, modes.map(function(m, i) { return i < 2 ? null : el("option", { value: i, text: m, selected: st && st.modeid === i }); }));
        // older servers don't have these, and would refuse them without a map
        var hasset = st && typeof st.aiskill === "number" && typeof st.aibots === "number";
        var pick = function(label, names) { return el("select", { "aria-label": label }, [el("option", { value: "", text: label + ": no change" })].concat(names.map(function(n, i) { return el("option", { value: i, text: label + ": " + n }); }))); };
        var bots = hasset ? pick("Bots", ["Off", "On"]) : null, skill = hasset ? pick("AI skill", SKILLS) : null;
        // unlike the others it goes with a map, a random one unless it is chosen
        var variant = st && typeof st.mapvariant === "number" ? el("select", { "aria-label": "Map variant" }, ["Random", "Default", "Alternate"].map(function(n, i) { return el("option", { value: i, text: "Map variant: " + n }); })) : null;
        var limit = st && typeof st.timelimit === "number" ? el("select", { "aria-label": "Time limit" }, [el("option", { value: "", text: "Time limit: no change" })].concat([5, 10, 15, 20, 0].map(function(n) { return el("option", { value: n, text: "Time limit: " + (n ? n + " minutes" : "unlimited") }); }))) : null;
        var changebutton = el("button", { type: "submit", text: "Change map" });
        var allowed = function()
        {
            var set = (hasset && (bots.value || skill.value)) || (limit && limit.value), map = mapname.value.trim();
            changebutton.textContent = set && !map ? "Change settings" : "Change map";
            if(variant) variant.disabled = !map;
            if(!hasset) return;
            // the mutators stay as they are when the map changes, so co-op does too
            bots.options[1].disabled = hasmut(st, "Coop");
        };
        var change = el("form", { oninput: allowed, onsubmit: function(e)
        {
            e.preventDefault();
            var body = {}, map = mapname.value.trim();
            if(map) { body.map = map; body.mode = Number(mode.value); if(variant) body.mapvariant = Number(variant.value); }
            if(hasset && bots.value) body.aibots = Number(bots.value);
            if(hasset && skill.value) body.aiskill = Number(skill.value);
            if(limit && limit.value) body.timelimit = Number(limit.value);
            if(!map && body.aibots === undefined && body.aiskill === undefined && body.timelimit === undefined) return;
            self.authget("POST", "/map", body).then(function(r) { done(r, 200); });
        } }, [mapname, mode, variant, bots, skill, limit, changebutton]);
        allowed();
        clear(this.mod);
        append(this.mod, [
            el("h3", { text: "Moderation" }),
            controls.length ? el("table", {}, [el("thead", {}, el("tr", {}, ["Control", "Who", "Reason", "By", ""].map(function(h) { return el("th", { text: h }); }))), el("tbody", {}, rows)])
                : el("p", { class: "servers-feedstate", text: "No controls" }),
            who.options.length ? add : null,
            change,
            msg
        ]);
        this.mod.hidden = false;
    };

    Panel.prototype.feedclosed = function(wasopen)
    {
        if(this.closed) return;
        if(wasopen && Date.now() - this.feedsince > FEEDSTEADY) this.feedfails = 0; // a feed that drops straight away still backs off
        var self = this, wait = backoff(this.feedfails++);
        this.feedstate.textContent = this.feedopened ? "Lost the match feed, reconnecting…" : "Can't connect to the match feed, retrying…";
        this.later(function() { self.connect(); }, wait);
    };

    Panel.prototype.line = function(kids, cls)
    {
        var t = new Date();
        var stamp = [t.getHours(), t.getMinutes(), t.getSeconds()].map(function(n) { return (n < 10 ? "0" : "") + n; }).join(":");
        var li = el("li", { class: cls }, [el("time", { text: stamp }), " "].concat(kids));
        // oldest first, so the newest is at the bottom, which stays in view unless the visitor has scrolled up to read
        var list = this.feedlist, stick = list.scrollHeight - list.scrollTop - list.clientHeight < 8;
        list.appendChild(li);
        while(list.childNodes.length > FEEDLINES) list.removeChild(list.firstChild);
        if(stick) list.scrollTop = list.scrollHeight;
    };

    // A name is in its team's colour, after its Privilege (or the bot icon) in the player's own colour,
    // preferring the list's Privilege, which says whether it's local.
    Panel.prototype.name = function(c)
    {
        if(!c) return el("span", { text: "someone" });
        var who = c.bot ? null : typeof c.privilege === "string" ? c : this.listplayer(c.cn) || c, colour = this.colour(c.cn, c.team, c.colour);
        return el("span", { class: "servers-player", style: "color:" + teamtextcolour(c.team) }, [
            c.bot ? privicon(null, false, true, colour) : typeof who.privilege === "string" ? privicon(who.privilege, who.local, false, colour) : null,
            c.name
        ]);
    };

    // Chat from the game has the game's chat icon before the player. Chat from the Web API has where it came from instead,
    // and every sender has a Privilege icon, so the lines align: an account speaking for itself shows its own, local or not,
    // and someone it bridges from elsewhere, such as Discord, the standing the server was given for them there, or none,
    // with their own account after their name when they've linked one.
    Panel.prototype.speaker = function(c, before, after)
    {
        if(!c || !c.web) return [icon("chat", "From the game"), before, this.name(c), after];
        return [bridgeicon(c.via), before, el("span", { class: "servers-player", style: "color:" + teamtextcolour("neutral") }, [
            privicon(typeof c.privilege === "string" ? c.privilege : "none", c.local, false, "#ffffff"),
            plain(c.name) || "someone",
            c.account ? el("span", { class: "servers-account", text: " (" + c.account + ")" }) : null
        ]), after];
    };

    // The list carries each human player's chosen colour and spectator flag, kept current by the live list.
    Panel.prototype.listplayer = function(cn)
    {
        var s = servers.get(this.key);
        var ps = s && s.status && s.status.players || [];
        for(var i = 0; i < ps.length; i++) if(ps[i].cn === cn) return ps[i];
        return null;
    };
    // the colour the player chose, from the Web API's own player when it gives one, else from the list
    Panel.prototype.colour = function(cn, team, colour)
    {
        if(typeof colour === "number") return playercolour(colour, team);
        var lp = this.listplayer(cn);
        return playercolour(lp ? lp.colour : 0, team);
    };

    Panel.prototype.event = function(m)
    {
        var self = this, p;
        switch(m.event)
        {
            case "join":
                if(m.client && (this.players.size < MAXFEEDPLAYERS || this.players.has(m.client.cn))) this.players.set(m.client.cn, Object.assign({ points: 0, frags: 0, deaths: 0, ping: 0 }, m.client));
                // a bot's coming and going shows on the scoreboard, which is news enough
                if(m.client && !m.client.bot) this.line([this.name(m.client), handle(m.client), " joined"], "join");
                break;
            case "leave":
                if(m.client) this.players.delete(m.client.cn);
                if(m.client && !m.client.bot) this.line([this.name(m.client), handle(m.client), " left" + (m.reason ? " (" + m.reason + ")" : "")], "leave");
                break;
            case "identify":
                if(!m.client || !m.client.handle) break;
                if((p = this.players.get(m.client.cn))) Object.assign(p, { handle: m.client.handle, privilege: m.client.privilege, local: m.client.local });
                // the standing only when it is more than a player's, as the game's line has it
                this.line([this.name(m.client), " identified as " + plain(m.client.handle) + (standing(m.client, "player") ? " (" + standing(m.client, "player") + ")" : "")], "join");
                break;
            case "team":
                if(m.client && (p = this.players.get(m.client.cn))) p.team = m.client.team;
                if(m.client) this.line([this.name(m.client), " joined team " + teamname(m.client.team)], "team");
                break;
            case "frag":
                this.line([this.name(m.killer), " fragged ", this.name(m.victim), weapon(m) ? " with the " + weapon(m) : ""], "frag");
                break;
            case "suicide":
                this.line([this.name(m.victim), " died" + (weapon(m) ? " by their own " + weapon(m) : "")], "frag");
                break;
            case "map":
                var cur = servers.get(this.key), gv = cur && cur.status ? cur.status.gameversion : undefined;
                this.line(["New match: " + m.map + ", " + modename({ modeid: m.modeid, mutators: m.mutators, gameversion: gv })], "map");
                this.later(function() { self.refresh(); }, 2500); // past the relay's 2 second cache
                break;
            case "result":
                if(m.match)
                {
                    var was = servers.get(this.key);
                    this.line(["Match over: "].concat(resultview(m.match, was && was.status ? was.status.gameversion : undefined)), "map");
                }
                break;
            case "objectives":
                this.drawobjectives(m);
                break;
            case "ping":
                (m.players || []).forEach(function(s) { var q = self.players.get(s.cn); if(q) q.ping = s.ping; });
                break;
            case "score":
                if(m.teams) this.teams = m.teams;
                (m.players || []).forEach(function(s)
                {
                    var q = self.players.get(s.cn);
                    if(q) { q.points = s.points; q.frags = s.frags; q.deaths = s.deaths; }
                });
                break;
            case "chat":
                this.line(this.speaker(m.client, "", ": ").concat(rich(m.text)), "chat");
                break;
            case "action":
                this.line(this.speaker(m.client, "* ", " ").concat(rich(m.text)), "chat");
                break;
            case "auth":
                this.authed(m);
                return;
            case "said":
                this.said(m);
                return;
            case "control":
                if(!this.mod.hidden) this.moderation();
                break;
            case "challenge":
                break;
            default:
                if(typeof m.text === "string" && m.text) this.line([rich(m.text)], "broadcast");
                return;
        }
        this.drawboard();
    };

    Panel.prototype.spectating = function(p)
    {
        var lp = this.listplayer(p.cn);
        return lp ? !!lp.spectator : p.state === "Spectator";
    };

    // What every player's HUD shows of the objectives: each flag or ball and who carries it, and each point, who holds it and who is taking it.
    Panel.prototype.drawobjectives = function(o)
    {
        var self = this, items = [];
        var team = function(t) { return el("span", { class: "servers-objteam", style: "color:" + teamtextcolour(t) }, [teamicon(t, teamname(t)), teamname(t)]); };
        var where = function(a)
        {
            if(a.state === "taken" && a.carrier) return [" taken by ", self.name(a.carrier)];
            return [a.state === "dropped" ? " dropped" : " at home"];
        };
        if(o)
        {
            (o.flags || []).forEach(function(f) { items.push([team(f.team), " flag"].concat(where(f))); });
            (o.balls || []).forEach(function(b) { items.push(["Ball"].concat(where(b))); });
            (o.points || []).forEach(function(p)
            {
                // by the letter the game's HUD shows, and the map's own name for it when it has one
                var label = (p.id || "") + (p.name && p.name !== "Point" ? (p.id ? " " : "") + plain(p.name) : "");
                var item = [el("strong", {}, label || "Point"), ": ", p.owner && p.owner !== "neutral" ? team(p.owner) : "nobody"];
                if(p.enemy)
                {
                    var pct = Math.max(0, Math.min(100, p.progress || 0));
                    item.push(", ", team(p.enemy), " taking ", el("span", { class: "servers-objbar", title: pct + "%" },
                        el("span", { style: "width:" + pct + "%;background-color:" + teamcolour(p.enemy) })), " " + pct + "%");
                }
                items.push(item);
            });
        }
        clear(this.objectives);
        items.forEach(function(i) { this.objectives.appendChild(el("li", {}, i)); }, this);
        this.objectives.hidden = !items.length;
    };

    Panel.prototype.drawboard = function()
    {
        var self = this, groups = new Map(), specs = [];
        this.players.forEach(function(p)
        {
            if(self.spectating(p)) { specs.push(p); return; }
            var t = p.team || "neutral";
            if(!groups.has(t)) groups.set(t, []);
            groups.get(t).push(p);
        });
        var scores = {};
        this.teams.forEach(function(t) { scores[t.team] = t.score; });
        var order = Array.from(groups.keys()).sort(function(a, b) { return (scores[b] || 0) - (scores[a] || 0) || (a < b ? -1 : 1); });
        clear(this.board);
        if(!order.length && !specs.length) { this.board.appendChild(el("p", { class: "servers-empty", text: "Nobody is playing." })); return; }
        var byscore = function(a, b) { return (b.points || 0) - (a.points || 0) || (b.frags || 0) - (a.frags || 0) || a.cn - b.cn; };
        order.forEach(function(t)
        {
            var title = t === "neutral" ? "Players" : teamname(t);
            var tb = el("tbody");
            groups.get(t).sort(byscore).forEach(function(p)
            {
                append(tb, el("tr", {}, [
                    el("td", {}, self.name(p)),
                    el("td", { class: "servers-opt servers-account", text: p.handle || "-" }),
                    el("td", { class: "servers-num", text: p.points || 0 }),
                    el("td", { class: "servers-num", text: p.frags || 0 }),
                    el("td", { class: "servers-num", text: p.deaths || 0 }),
                    el("td", { class: "servers-num servers-opt", text: typeof p.ping === "number" ? p.ping : "-" })
                ]));
            });
            self.board.appendChild(el("table", { class: "servers-team" }, [
                el("thead", {}, el("tr", {}, [
                    el("th", { style: "color:" + teamtextcolour(t) }, [TEAMICONS.indexOf(t) >= 0 ? teamicon(t, title) : null, title, t in scores ? el("span", { class: "servers-teamscore", title: "Team score", style: "border-color:" + teamcolour(t), text: scores[t] }) : null]),
                    el("th", { class: "servers-opt servers-account", text: "Account" }),
                    el("th", { class: "servers-num", text: "Points" }),
                    el("th", { class: "servers-num", text: "Frags" }),
                    el("th", { class: "servers-num", text: "Deaths" }),
                    el("th", { class: "servers-num servers-opt", text: "Ping" })
                ])),
                tb
            ]));
        });
        if(specs.length)
        {
            var sp = el("p", { class: "servers-specs" }, el("strong", {}, [teamicon("spectator", "Spectating"), "Spectating: "]));
            specs.forEach(function(p, i) { if(i) sp.appendChild(document.createTextNode(", ")); sp.appendChild(self.name(p)); });
            this.board.appendChild(sp);
        }
    };

    // The match header comes from the list entry, which the live list keeps current.
    Panel.prototype.update = function()
    {
        var s = servers.get(this.key);
        if(!s) return;
        var st = s.status, facts = [];
        // Everything known about the server, what its row shows included.
        var fact = function(label, value) { facts.push(el("div", {}, [el("dt", { text: label }), el("dd", {}, value)])); };
        fact("Server", [plain(s.description) || s.host, s.handle ? el("span", { class: "servers-tag", title: "Handle", text: s.handle }) : null]);
        if(st)
        {
            var parts = modeparts(st);
            if(st.map) fact("Map", st.maptitle && st.maptitle !== st.map ? [st.maptitle, el("span", { class: "servers-tag", title: "File name", text: st.map })] : st.map);
            if(st.mapauthor) fact("Author", st.mapauthor);
            fact("Mode", partview(parts[0], true));
            if(parts.length > 1) fact("Mutators", parts.slice(1).map(function(p) { return partview(p, true); }));
            if(st.players) fact("Players", st.players.length + "/" + st.maxplayers);
            // greyed where they make no difference; older servers don't say
            var setting = function(text, used) { return el("span", { class: used ? null : "servers-unused", title: used ? null : "Makes no difference in this match", text: text }); };
            if(typeof st.aibots === "number") fact("Bots", setting(botson(st) ? "On" : "Off", hasbots(st)));
            if(typeof st.aiskill === "number" && own(SKILLS, st.aiskill)) fact("AI skill", setting(SKILLS[st.aiskill], hasai(st)));
            // in play, how long the match has left; otherwise how long until the next state, when the server says
            var next = typeof st.stateends === "number" && st.stateends > now();
            if(statename(st)) fact("State", !playing(st) && next ? [statename(st) + " ", el("span", { "data-ends": st.stateends, text: remaining(st.stateends) })] : statename(st));
            if(playing(st)) fact("Time left", el("span", { "data-ends": st.ends, text: remaining(st.ends) }));
            if(MASTERMODES[st.mastermode]) fact("Access", [access(st, true), MASTERMODES[st.mastermode]]);
            // whether chat from outside the game, such as Discord, is carried in; older servers don't say
            if(typeof st.bridge === "number") fact("Bridged chat", st.bridge ? "On" : "Off");
        }
        // the protocol decides who can join it, and the channel is the Matchmaking queue's it takes pops for
        fact("Version", [versionview(s.version, st && st.gameversion), st && typeof st.gameversion === "number" ? ", protocol " + st.gameversion : null, s.channel ? ", " + s.channel + " channel" : null]);
        // the operator's site, only as a web address, and opened away from this page
        if(st && typeof st.url === "string" && /^https?:\/\/[^\s"<>\\]+$/.test(st.url))
            fact("Website", el("a", { class: "servers-weblink", href: st.url, target: "_blank", rel: "nofollow noopener noreferrer", text: st.url.replace(/^https?:\/\//, "").replace(/\/$/, "") }));
        if(st && st.lastmatch && st.lastmatch.ended) fact("Last match", resultview(st.lastmatch, st.gameversion).concat([", " + ago(st.lastmatch.ended)]));
        fact("Address", addressbutton(s));
        // the crc as well, as a map can be saved again under the same name
        var mapkey = st && st.map ? st.map + "/" + (st.mapcrc || "") : null;
        if(mapkey !== this.map)
        {
            this.map = mapkey;
            this.mapimg.hidden = !mapkey;
            if(mapkey)
            {
                this.mapshot = st.mapcrc && s.relay >= 1 ? master + "/relay/" + encodeURIComponent(s.host) + "/" + s.port + "/api/v1/mapshot?crc=" + st.mapcrc : null;
                this.mapimg.src = MAPPATH + encodeURIComponent(st.map.replace(/^.*\//, "")) + ".jpg";
                this.mapimg.alt = this.mapimg.title = "Preview of " + (st.maptitle || st.map);
            }
        }
        clear(this.info);
        if(s.reaped)
        {
            var r = s.reaped, by = r.source ? r.source.charAt(0).toUpperCase() + r.source.slice(1) + (r.by ? " (" + r.by + ")" : "") : "";
            append(this.info, el("p", { class: "servers-reapbanner" }, [reapedicon(), el("strong", { text: "Reaped" }), r.reason ? ": " + r.reason : "",
                by ? el("span", { class: "servers-reapby", text: by + (r.added ? ", " + new Date(r.added * 1000).toLocaleDateString() + " (" + ago(r.added) + ")" : "") }) : null]));
        }
        append(this.info, el("dl", {}, facts));
        if(st && typeof st.motd === "string" && st.motd.trim()) append(this.info, el("p", { class: "servers-motd" }, rich(st.motd)));
        // A polled server only gives names, spectators among them, so list who's on in place of a scoreboard,
        // best score first, each after their Privilege in their colour and in their team's colour as in the game's server browser.
        if(st && st.polled && !this.base && st.players && st.players.length)
        {
            var on = el("p", { class: "servers-specs" }, "On the server: ");
            st.players.forEach(function(p, i) { if(i) on.appendChild(document.createTextNode(", ")); on.appendChild(polledname(st, p)); });
            append(this.info, on);
        }
        if(this.players.size) this.drawboard(); // spectator flags and colours may have changed
    };

    // When this server is usually busy, by weekday and hour.
    Panel.prototype.loadbusy = function(s)
    {
        var self = this;
        fetchhistory(master + "/api/v1/servers/" + encodeURIComponent(s.host) + "/" + s.port + "/history", function(h)
        {
            if(self.closed) return;
            var map = heatmap(h, "Usually on here, by day and hour");
            if(map) clear(self.busy).appendChild(map);
        });
    };

    Panel.prototype.close = function()
    {
        this.closed = true;
        this.timers.forEach(clearTimeout);
        if(this.ws) { var ws = this.ws; this.ws = null; try { ws.close(); } catch(e) {} }
    };

    function openpanel(k)
    {
        if(open) open.close();
        shownotice(null);
        open = new Panel(k);
        var hash = "#" + k;
        if(location.hash !== hash) history.replaceState(null, "", hash);
        render();
        open.row.scrollIntoView({ block: "nearest" });
    }
    function closepanel()
    {
        if(!open) return;
        open.close();
        open = null;
        if(location.hash) history.replaceState(null, "", location.pathname + location.search);
        queue();
    }

    function fromhash()
    {
        var h;
        try { h = decodeURIComponent(location.hash.replace(/^#/, "")); } catch(e) { h = ""; }
        var at = h.lastIndexOf("/");
        if(at <= 0) { if(open) closepanel(); return; }
        var k = key(h.slice(0, at), h.slice(at + 1));
        if(open && open.key === k) return;
        if(!loaded) { wanted = k; return; }
        if(servers.has(k)) openpanel(k);
        else shownotice("That server isn't on the list right now.");
    }
    window.addEventListener("hashchange", fromhash);

    // ---- countdowns

    setInterval(function()
    {
        var spans = root.querySelectorAll("[data-ends]");
        for(var i = 0; i < spans.length; i++) spans[i].textContent = remaining(Number(spans[i].getAttribute("data-ends")));
    }, 1000);

    setstate("connecting");
    fromhash();
    connectlive();
    render();
})();
