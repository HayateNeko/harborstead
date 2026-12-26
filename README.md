# HarborStead

**A cozy island city builder that runs in your browser.**

**Play:** https://hayateneko.github.io/HarborStead/

Clear the old cottages, lay roads, run power, welcome residents and grow your harbor across three islands. Manage a coastal town, keep residents happy, attract tourists, explore in first person and discover everything your islands have to offer. Rosie, your island guide, walks you through your first steps.

**HarborStead is by Neko Games.**

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [Controls](#controls)
- [The interface](#the-interface)
- [Building](#building)
- [Power](#power)
- [Residents and happiness](#residents-and-happiness)
- [Money and tourism](#money-and-tourism)
- [Quests and achievements](#quests-and-achievements)
- [Expansion](#expansion)
- [Islands](#islands)
- [Weather](#weather)
- [Workers, currencies and rewards](#workers-currencies-and-rewards)
- [Fishing](#fishing)
- [Holiday events](#holiday-events)
- [HarborView](#harborview)
- [Photo mode](#photo-mode)
- [Sharing, saving and backups](#sharing-saving-and-backups)
- [Settings](#settings)
- [Sound and music](#sound-and-music)
- [Technical details](#technical-details)
- [Known issues](#known-issues)
- [Credits and licenses](#credits-and-licenses)

## Features

- 3D island city with a day and night cycle, animated sea, cars, boats, trains and walking residents.
- Three distinct islands: Founding Isle, Palm Isle and Metro Isle.
- Rosie-led story quests, plus island-specific quests.
- Named residents with individual needs, happiness and pets.
- Roads, power grids, railways, airports and renewable energy.
- Building upgrades, including up to level 5 for regular buildings.
- Fire incidents, fire stations and police stations.
- Hotels, tourists and tourism income.
- Bus stops and metro stations.
- Fishing with six collectible fish.
- Ten achievements with gem rewards.
- Seven weather types and eight holiday events.
- Workers, Golden Hammers, shells, gems and event tokens.
- Seven-day login gifts with three rotating reward sets.
- First-person exploration with HarborView and resident conversations.
- Custom town names and flags, building paint and photo mode.
- Island codes for visiting friends, plus downloadable text backups.
- Mouse, keyboard, touch and controller support.

## Getting started

1. Open the [game](https://hayateneko.github.io/HarborStead/) in a modern browser. WebGL is required.
2. Name your town (up to 20 characters).
3. Choose one of eight flag colors and an emblem: Anchor, Star, Sun, Fish, Heart or Paw.
4. Meet Rosie and follow the quest journal. **Show me how** highlights the next button to press.

You start with:

- **$12,500** in the treasury.
- An **8%** local tax rate.
- The old harbor road.
- A power station on the west shore.
- Three abandoned cottages.
- **2 workers** and **1 Golden Hammer**.
- Starting town happiness of **72%**.

### Core rules

- Working buildings need a road connected to the harbor road network.
- Most working buildings also need a live power line within two tiles.
- Power poles can connect to other poles up to two tiles apart.
- Homes receive power priority when supply is limited.
- One in-game day lasts 60 seconds at 1× speed.

Click your town name later to change its name or flag.

## Controls

### Mouse and keyboard

| Input | Action |
|---|---|
| Click | Use the selected tool |
| Drag | Pan the map |
| Scroll | Zoom |
| `W` `A` `S` `D` | Pan |
| Arrow keys | Move the tile cursor (when the map is focused) |
| `Enter` / `Space` | Use the tool on the selected tile |
| `R` | Rotate a new building, or select the Rotate tool |
| `Ctrl` / `Cmd` + `Z` | Undo (up to 35 edits) |
| `M` | Mute or unmute |
| `Esc` | Cancel a move, leave a menu or view |
| `Shift` + drag | Pan while Drag to place is on |

Number shortcuts:

| Key | Tool | Key | Tool |
|---|---|---|---|
| `1` | Inspect | `6` | Park |
| `2` | Road | `7` | Town hall |
| `3` | Homes | `8` | Demolish |
| `4` | Market | `9` | Power line |
| `5` | Clinic | `0` | Workshop |

### Touch

- Tap to build, drag to pan and pinch to zoom.
- Pull up the drawer at the bottom to open the build menu.
- Enable or disable the touch layout in Settings.

### Controller

| Button | Action |
|---|---|
| Left stick / D-pad | Move the cursor or menu selection |
| Right stick up/down | Zoom |
| A | Use or select |
| B | Back, or return to Inspect |
| Y | Build menu |
| X | Quest journal |
| LB | Undo (previous tab in the build menu) |
| RB | Rotate (next tab in the build menu) |
| RT | Navigate on-screen buttons |
| View | HarborView |
| Menu / Options | Settings |

## The interface

- **Top bar:** Treasury (opens the city report), Residents (opens the journal), Power (inspects the station), Happiness, day and time, pause, speed (1×, 2×, 3×) and settings.
- **Camera controls:** HarborView, zoom in, zoom out, rotate 90°, recenter, sound and photo mode.
- **Minimap:** Shows land, buildings, power lines, tracks and your current view.
- **City report:** Shows income, housing, jobs, power and road totals. It includes Standard, Power and Roads map views.
- **Build menu:** Manage, Roads, Buildings, Decor, Customize, Power and Transit tabs. Demolish stays pinned.
- **Builders and Wallet:** Shows construction progress, worker availability and your special currencies.
- **Harbor Journal:** Tracks island quests and achievements, and shows today's tourist count.
- **Fishing pier:** Opens the fishing minigame.
- **Treasure:** A periodic button lets you collect a surprise reward.

## Building

### Manage tools

| Tool | What it does |
|---|---|
| Inspect | View a lot or resident, and upgrade buildings |
| Move | Relocate a building for free |
| Rotate | Turn a building 90° for free |
| Residents | Open the resident journal |
| Expand | Buy new land |
| Demolish | Remove buildings, roads, power lines and tracks |

Demolishing refunds 30% of a building's price, $12 for a power line and $25 for a track.

**Drag to place** lays a run of tiles in one stroke. **Undo** reverses recent edits.

### Roads and rail

| Item | Price | Notes |
|---|---:|---|
| Road | $65 | Connects buildings to the harbor |
| Train track | $90 | May cross a straight road |

Lines of three or more connected track tiles run trains. Each running line earns $40 a day and gives nearby residents +5 happiness.

### Buildings

| Building | Price | Size | Power | Jobs | Build time | Notes |
|---|---:|---:|---:|---:|---:|---|
| Homes | $360 | 1×1 | 2 | – | 30 s | Houses 8 residents per level |
| Market | $620 | 2×2 | 3 | 6 | 90 s | Groceries |
| Park | $210 | 4×4 | – | – | 6 min | Leisure |
| Garden | $175 | 2×1 | – | – | 15 s | Leisure; no road needed |
| Café | $520 | 2×1 | 2 | 3 | 60 s | Leisure; +$30 a day per level |
| Town hall | $1,100 | 3×2 | 4 | 5 | 8 min | $4 daily upkeep |
| Clinic | $860 | 2×1 | 3 | 4 | 3 min | Healthcare; $3 daily upkeep |
| Workshop | $940 | 3×1 | 5 | 10 | 2 min | Skilled jobs |
| Library | $740 | 2×1 | 3 | 4 | 4 min | Leisure |
| Swimming pool | $1,800 | 4×4 | – | – | 5 min | Includes changing house and diving deck |
| Fire station | $1,500 | 2×2 | 4 | – | 1 min | Puts out fires within 8 tiles |
| Police station | $1,400 | 2×1 | 3 | – | 1 min | Adds happiness to homes within 8 tiles |
| Harbor hotel | $2,400 | 2×2 | 6 | – | 2 min | Needs road access and power; brings tourists |

Powered buildings can be upgraded. Each level increases housing or jobs and also increases power use. Regular buildings can be upgraded to level 5.

### Emergency services

Fires can break out in buildings. A working fire station puts out fires within eight tiles. If you handle a fire yourself, select the burning building and pay $300 to extinguish it.

A working police station adds happiness to homes within eight tiles.

### Transit

| Building | Price | Size | Power | Jobs | Unlock | Daily income | Build time |
|---|---:|---|---:|---:|---|---:|---:|
| Train station | $3,400 | 4×2 | 10 | 14 | 48 residents, 2 expansions | $90 | 10 min |
| Airport | $5,800 | 6×3 | 16 | 22 | 80 residents, 3 expansions | $180 | 15 min |
| Bus stop | $250 | 1×1 | – | – | Available | $25 | 10 s |
| Metro station | $4,200 | 2×2 | 8 | – | Metro Isle | $120 | 3 min |

Bus stops improve happiness for homes within four tiles. Metro stations improve happiness for homes within eight tiles.

### Decor

| Item | Price | Item | Price |
|---|---|---|---|
| Bench | $60 | Hedge | $40 |
| Street lamp | $80 | Boulders | $40 |
| Oak tree | $90 | Barrels | $45 |
| Pine tree | $90 | Crates | $45 |
| Blossom tree | $120 | Anchor monument | $180 |
| Bush | $30 | Buoy | $50 |
| Flower bed | $50 | Rowboat | $150 |
| Fountain | $400 | Café umbrella | $110 |
| Statue | $350 | Picnic table | $80 |
| Picket fence | $25 | Market cart | $160 |
| Mailbox | $35 | Town clock | $260 |
| Signpost | $35 | Fire pit | $70 |

### Customize

**Paint** recolors a building, road or plot. Choose a primary color, a secondary color and a texture: smooth, brick, siding, tile or stucco. Reset restores the original look.

## Power

| Source | Price | Size | Output | Unlock | Build time |
|---|---:|---|---:|---|---:|
| Power station | Provided | 2×4 | 24 per level | From the start | – |
| Solar farm | $1,500 | 2×2 | 12 | 1 expansion | 45 s |
| Wind turbine | $2,600 | 2×2 | 24 | 2 expansions | 75 s |
| Tidal generator | $4,600 | 3×2 | 48 | 3 expansions | 2.5 min |

- Power lines cost $40.
- Poles link up to two tiles apart.
- Buildings need to be within two tiles of a live power line.
- Renewable generators must connect to the power grid.
- When supply is short, homes are powered first.
- Storms reduce power output by 30%; heatwaves increase demand by 25%, and snow increases demand by 20%.

Power station upgrades add 24 units. The first upgrade costs $1,200, and each later upgrade costs $400 more than the previous one. Power stations cannot be demolished.

## Residents and happiness

Residents have names and five needs. Each resident has one priority need that counts for more.

| Need | Met by | Range in tiles |
|---|---|---:|
| Electricity | A powered home | – |
| Groceries | Powered market | 7 |
| Leisure | Park or library | 6 |
| Leisure | Garden or café | 4 |
| A job | Any building with an available job | 10 |
| Healthcare | Powered clinic | 8 |

### Happiness

Individual happiness starts at 42. A need being met adds 9 points, or 19 if it is the resident's priority need.

- Each tax point above 8% subtracts 2 points.
- Each tax point below 8% adds 2 points.
- Nearby running trains, decorations and public transport can improve happiness.
- Storms, heatwaves, tornadoes and active fires can reduce happiness.

Happiness ranges from 15 to 100.

### Population growth

- Up to 8 new residents can arrive each day.
- Powered homes fill faster and provide more housing capacity.
- Unpowered homes hold fewer newcomers.
- High taxes and low happiness reduce population growth.
- Below 36% happiness, residents start to leave.

Some residents have a dog or cat. Tap a resident on the map or open the journal to see their needs and pet.

## Money and tourism

Daily income comes from:

- Residents, based on the local tax rate (0–20%).
- $4 per employed resident, plus a $15 base.
- Cafés, train stations, airports and running rail lines.
- Bus stops and metro stations.
- Tourists staying at hotels.
- Weather effects and special weather bonuses.

Town halls and clinics have daily upkeep. Daily income is never below $15.

### Hotels and tourists

Working hotels provide tourist rooms. The game calculates tourist numbers from available hotel rooms and island attractions. Tourists generate $6 each per day.

### Offline earnings

After at least 60 seconds away, you earn 25% of a day's clear-weather income for each real minute, up to **$25,000**.

## Quests and achievements

### Main story quests

Rosie guides you through the main story. Follow the quest journal to see the current goal, progress, reward and suggested tool.

| # | Quest | Goal | Reward |
|---:|---|---|---:|
| 1 | A Fresh Start | Clear 3 cottages | $600 |
| 2 | Paving the Way | Add 4 connected road tiles | $450 |
| 3 | Home on the Coast | Build 3 roadside homes | $700 |
| 4 | Lighting the Harbor | Power 3 roadside homes | $650 |
| 5 | A Place to Gather | Build 2 roadside markets and a park | $950 |
| 6 | A Town of Our Own | Build a town hall and reach 24 residents | $1,800 |
| 7 | More Watts | Upgrade the power plant | $1,150 |
| 8 | A Wider Shore | Expand the island | $1,600 |
| 9 | Healthy Neighbors | Build a working clinic | $1,000 |
| 10 | Island Makers | Build a working workshop | $1,100 |
| 11 | A Quiet Corner | Build a working library | $950 |
| 12 | Room for Rail | Reach 48 residents and expand twice | $2,700 |
| 13 | All Aboard | Build a working train station | $4,300 |
| 14 | Runway Plans | Reach 80 residents and expand three times | $4,700 |
| 15 | Cleared for Takeoff | Build a working airport | $6,800 |

After the main story, continue building in free build.

### Island quests

Palm Isle and Metro Isle each have four additional quests. Open the Harbor Journal while visiting the relevant island to track and claim them.

**Palm Isle**

| Quest | Goal | Reward |
|---|---|---:|
| Aloha | Build a hotel | $2,000 |
| Shade and Sand | Place 8 qualifying decorations | $2,500 |
| Safe Shores | Build a fire station | $3,000 |
| Island Life | Reach 40 residents | $6,000 |

**Metro Isle**

| Quest | Goal | Reward |
|---|---|---:|
| Big City | Build a metro station | $5,000 |
| Law and Order | Build a police station | $3,000 |
| Sky High | Upgrade a building to level 5 | $8,000 |
| Metropolis | Reach 100 residents | $12,000 |

### Achievements

There are ten achievements. Each one rewards **1 gem**.

| Achievement | Requirement |
|---|---|
| First Cast | Catch a fish |
| Angler | Catch 25 fish |
| Full Net | Find all 6 fish types |
| Neighborhood | Reach 50 residents |
| Tycoon | Hold $50,000 |
| Top Floor | Have a level 5 building |
| Hospitality | Build a hotel |
| First Responders | Build a fire station and police station |
| Commuter | Build a bus stop and metro station |
| Gardener | Plant 20 oak, pine or blossom trees |

## Expansion

Open **Expand** and tap an available plot. The expansion panel shows the requirements and price for each plot.

- There are 14 initial plots around the island.
- The first plot costs $1,500.
- Each additional expansion increases the price by $1,100.
- The population requirement starts at 16 and increases by 8 for each expansion.
- Corner plots include a second power station. They cost $6,000 extra, require at least 6 previous expansions and need a neighboring plot.

### Endless expansion

After all 14 initial plots are purchased, enlarge the whole island again and again. The first additional expansion costs $25,000, then each one costs $10,000 more than the previous one.

## Islands

Press **Island ferry** to travel between the three islands.

| Island | Look | Pass price | Residents needed |
|---|---|---:|---:|
| Founding Isle | Lighthouse and pine trees | Free | – |
| Palm Isle | Turquoise water, palm trees and thatched beach buildings | $15,000 | 40 |
| Metro Isle | Glass towers and bright lights | $40,000 | 80 |

A ferry pass is bought once. Cash, wallet and the day count are shared. Each island keeps its own land, buildings, residents and local development. Traveling clears the undo history.

Buildings also take on island-specific appearances: Palm Isle has a tropical, thatched style, while Metro Isle gives buildings a modern city look. Upgrading buildings makes their Metro Isle towers taller.

## Weather

Weather events can start after day 4, with a 17% chance on a clear day.

| Weather | Duration | Effect |
|---|---|---|
| Rain showers | 2–3 days | Each park and garden earns +$12 a day |
| Storm | 1–2 days | Power output −30%, happiness −6 |
| Heatwave | 2–3 days | Power demand +25%, happiness −4 |
| Tornado | 1 day | Can destroy up to 3 power poles, happiness −8 |
| Snow | 2–3 days | Power demand +20% |
| Fog | 1–2 days | Rail line income halved |
| Rainbow | 1 day | Follows rain or storm and gives one perk |

Rainbow perks: $800, happiness +8, power +25% or income +50%.

Weather events can be turned off in Settings.

## Workers, currencies and rewards

### Workers

You begin with 2 workers and can hire up to 8. A building under construction occupies a worker and does not operate until construction is complete.

Hiring costs **5 gems and $2,000 multiplied by your current worker count**.

Open **Builders and Wallet** to see workers in use, construction timers and available currencies. You can also spend a Golden Hammer to finish a building instantly.

### Currencies

| Icon | Name | Use |
|---|---|---|
| $ | Cash | Buildings, roads, land and upgrades |
| 🐚 | Shells | 20 buy 1 gem |
| 💎 | Gems | Hire workers |
| 🔨 | Golden Hammers | Finish a building instantly |
| 🎟️ | Event tokens | 10 buy 1 hammer and $2,000 |

Each finished building gives 2 shells, with an 8% chance of a bonus Golden Hammer.

### Treasure

A **Catch treasure** button appears periodically, usually every minute or two. Rewards can include shells, gems, hammers, cash or event tokens.

### Daily gifts

Claim one login gift each day. The reward streak has seven days, and three weekly gift sets rotate. Missing a day restarts the streak.

## Fishing

Open **Fish** to visit the fishing pier.

1. Tap **Cast**.
2. Wait for the bite.
3. Tap **Reel** when the bite appears.
4. Catch a fish and receive its cash reward.

There are six fish to collect.

| Fish | Chance | Cash reward |
|---|---:|---:|
| Sardine | 40% | $20 |
| Mackerel | 25% | $40 |
| Snapper | 18% | $80 |
| Tuna | 10% | $200 |
| Swordfish | 5% | $500 |
| Golden koi | 2% | $2,000 |

Your catches are recorded in the fishing pier. Catching fish also contributes toward fishing achievements.

## Holiday events

Events switch on automatically around their dates. Each adds a ground tint, decorations, themed tokens and, for some events, falling effects.

| Event | Token | Collectible |
|---|---|---|
| Christmas | 🎄 | Candy canes |
| New Year | 🎉 | Party poppers |
| Valentine's Day | 💝 | Love letters |
| St. Patrick's Day | 🍀 | Lucky clovers |
| Easter | 🥚 | Painted eggs |
| Fourth of July | 🎆 | Sparklers |
| Halloween | 🎃 | Candy |
| Thanksgiving | 🦃 | Pies |

You can choose an event manually or turn holiday events off in Settings.

## HarborView

Walk through your town in first person.

- **Touch:** The left side walks; the right side looks.
- **Keyboard:** `WASD` or arrow keys move; drag to look.
- **Controller:** Sticks walk and look; B exits.

Residents chat about nearby buildings, the weather and holidays. Some make requests: tap **Tap to accept** to add a wish to your list (up to 6 active wishes).

Building a requested item pays half its price (at least $100) and 5 shells, sometimes with an extra gem.

## Photo mode

Use the camera button to enter Photo Mode.

- The regular interface is hidden so the island can fill the frame.
- Choose **Take photo** to capture the current 3D view.
- Choose **Exit** to return to the normal interface.

## Sharing, saving and backups

### Autosave

The city is saved in your browser after changes and every 15 seconds.

### Island codes

- **Get my island code** creates a `HARBORISLE-` code.
- A friend can choose **Visit a friend** and enter the code.
- Visiting is view-only and does not overwrite the visitor's own save.
- Choose **Return Home** to leave a friend's island.

### Backups

- **Export .txt:** Downloads or shares a full backup.
- **Import .txt:** Replaces the current game with a backup.
- **Save city:** Manually saves your current progress.
- **Start over:** Deletes the current city and restarts the introduction.

Clearing browser data erases your save, so export a backup first.

## Settings

| Setting | Options |
|---|---|
| Appearance | Dark mode |
| Weather events | On or off |
| Mobile mode | Touch layout on or off |
| Music | On or off, with volume |
| Sound effects | On or off, with volume |
| Local tax rate | 0–20% |
| Graphics | Low, Medium, High, Ultra |
| Holiday events | Auto, a chosen holiday or Off |

Graphics default to Medium in mobile mode and High otherwise.

## Sound and music

- Six embedded music tracks with crossfades.
- Synthesized effects for building, demolishing, quests, weather and buttons.
- Positional ambience that changes with zoom: surf, wind, rain, crickets, birds, traffic and buildings.

## Technical details

- Single HTML file with embedded art, fonts, music and engine (about 24 MB).
- [three.js](https://threejs.org/) r160 for rendering.
- Web Audio API for sound.
- Gamepad API for controllers.
- WebGL rendering.
- No server or account required. Progress stays in browser `localStorage`.

The city save uses:

- `harborstead-city-v2`: City and game progress (with migration from older v1 saves).

The game also respects the system's reduced-motion setting.

### Run locally

Download the HTML file and open it in a modern browser with WebGL enabled. No build step or installation is needed.

## Known issues

- Palm Isle specialty buildings are not available in the build menu, even though the game code still contains definitions for several of them. HarborView residents on Palm Isle may still wish for specialty buildings.
- The music credits in Settings do not list all six embedded tracks; the two PurrpleCat tracks are omitted there.
- Power station levels above 9 are lowered to 9 when the game reloads.

## Credits and licenses

**Game:** HarborStead by Neko Games.

**Music**

- "Beach Vibes" and "Chillwave" by The Mountain.
- "Lofi Beats Feeling" and "Technology" by Sub-Clair.
- "Beach Resort" and "Discovery" by PurrpleCat.

**Third-party assets**

- [three.js](https://threejs.org/), MIT License, © 2010–2023 three.js authors.
- DM Sans font, SIL Open Font License 1.1.
- Fraunces font, SIL Open Font License 1.1.
