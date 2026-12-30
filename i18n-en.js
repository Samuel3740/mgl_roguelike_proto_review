(function () {
  "use strict";

  window.REVIEW_I18N_EN = {
    title: "Roguelike Game Review v0.7.0",
    pageTitle: "Roguelike Game Review",
    versionLabel: "Version",
    versionAria: "Select version",
    categoryAria: "Categories",
    oldBannerText: "Archived version. This differs from the current build.",
    latestButton: "View latest",
    archiveKoreanOnly: "The body of this archived version is available in Korean only. In-game screenshots also display Korean UI.",
    archiveError: "Failed to load this archived version.",
    noPhotos: "No screenshots were recorded for this version.",
    summaryHeadingSuffix: " Summary",
    updatesHeading: "Updates",
    updatesSummaryLead: "Key changes introduced in this version.",
    videoBadgePrefix: "Video · ",
    menus: {
      "v0.7.0": [
        ["Overview & Controls", [["overview", "Overview & Controls"]]],
        ["Stage", [["map", "Stage Layout & Map"]]],
        ["Blocked Ways", [["blocked", "Blocked Ways"]]],
        ["Maps", [["rooms", "20 Map Layouts"], ["objects", "Obstacles & Floor Props"]]],
        ["Map Numbers", [["map-numbers", "Map Numbers & Restart"]]],
        ["Floor 1.5", [["floor-15", "Floor 1.5 Structure & Sight"]]],
        ["Traps", [["traps", "Traps"]]],
        ["Glint Range", [["shine-range", "Glint Range"]]],
        ["Notices", [["notices", "Floating Status Notices"]]],
        ["Pickup", [["pickup", "Interact & Nearby Items"], ["pickup-room", "Making Space & Fit Checks"], ["pickup-putdown", "Drop & Corpse Recovery"]]],
        ["Exploration", [["movement", "Movement & Camera"]]],
        ["Ambush & Chase", [["pathing", "Roaming & Chase"], ["raid", "Surprise Attacks"], ["ambush", "Ambush While Moving"]]],
        ["Combat", [["battle", "Combat Rules & Actions"], ["monsters", "3 Regular Monsters"], ["bosses", "Bosses, Traces & Locked Doors"], ["poison", "Poison"]]],
        ["Items", [["chest", "Chests & Storage"], ["glint", "Floor Glints"], ["drops", "Monster Drops"], ["gear", "Gear, Durability & Relics"], ["potion", "Potions & Antidotes"]]],
        ["Bag", [["bag", "Bag"]]],
        ["Progress", [["death", "Death & Gear Recovery"], ["clear", "Final Boss & Clear"], ["difficulty", "Difficulty & Damage"]]],
        ["Updates", [["updates", "Updates"]]]
      ],
      "v0.6.0": [
        ["Overview & Controls", [["overview", "Overview & Controls"]]],
        ["Stage", [["map", "Stage Layout & Map"]]],
        ["Blocked Ways", [["blocked", "Blocked Ways"]]],
        ["Maps", [["rooms", "20 Map Layouts"], ["objects", "Obstacles & Floor Props"]]],
        ["Floor 1.5", [["floor-15", "Floor 1.5 Structure & Sight"]]],
        ["Warrior", [["warrior", "Warrior Before & After"]]],
        ["Notices", [["notices", "Floating Status Notices"]]],
        ["Pickup", [["pickup", "Interact & Nearby Items"], ["pickup-room", "Making Space & Fit Checks"], ["pickup-putdown", "Drop & Corpse Recovery"]]],
        ["Exploration", [["movement", "Movement & Camera"]]],
        ["Ambush & Chase", [["pathing", "Roaming & Chase"], ["raid", "Surprise Attacks"], ["ambush", "Ambush While Moving"]]],
        ["Combat", [["battle", "Combat Rules & Actions"], ["monsters", "3 Regular Monsters"], ["bosses", "Bosses, Traces & Locked Doors"], ["poison", "Poison"]]],
        ["Items", [["chest", "Chests & Storage"], ["glint", "Floor Glints"], ["drops", "Monster Drops"], ["gear", "Gear, Durability & Relics"], ["potion", "Potions & Antidotes"]]],
        ["Bag", [["bag", "Bag"]]],
        ["Progress", [["death", "Death & Gear Recovery"], ["clear", "Final Boss & Clear"], ["difficulty", "Difficulty"]]],
        ["Updates", [["updates", "Updates"]]]
      ],
      "v0.5.0": [
        ["Overview & Controls", [["overview", "Overview & Controls"]]],
        ["Stage", [["map", "Stage Layout & Map"]]],
        ["Blocked Ways", [["blocked", "Blocked Ways"]]],
        ["Maps", [["rooms", "20 Map Layouts"], ["objects", "Obstacles & Floor Props"]]],
        ["Floor 1.5", [["floor-15", "Floor 1.5 Structure & Sight"]]],
        ["Exploration", [["movement", "Movement & Camera"]]],
        ["Ambush & Chase", [["pathing", "Roaming & Chase"], ["raid", "Surprise Attacks"], ["ambush", "Ambush While Moving"]]],
        ["Combat", [["battle", "Combat Rules & Actions"], ["monsters", "3 Regular Monsters"], ["bosses", "Bosses, Traces & Locked Doors"], ["poison", "Poison"]]],
        ["Items", [["chest", "Chests"], ["glint", "Floor Glints"], ["drops", "Monster Drops"], ["gear", "Gear, Durability & Relics"], ["potion", "Potions & Antidotes"]]],
        ["Bag", [["bag", "Bag"]]],
        ["Progress", [["death", "Death & Gear Recovery"], ["clear", "Clear"], ["difficulty", "Difficulty"]]],
        ["Updates", [["updates", "Updates"]]]
      ],
      "v0.4.0": [
        ["Overview & Controls", [["overview", "Overview & Controls"]]],
        ["Stage", [["map", "Stage Layout & Map"]]],
        ["Maps", [["rooms", "20 Map Layouts"], ["objects", "Obstacles & Floor Props"]]],
        ["Exploration", [["movement", "Movement"]]],
        ["Ambush & Chase", [["pathing", "Roaming & Chase"], ["raid", "Surprise Attacks"], ["ambush", "Ambush While Moving"]]],
        ["Combat", [["battle", "Combat Rules & Actions"], ["monsters", "3 Regular Monsters"], ["bosses", "Bosses, Traces & Locked Doors"], ["poison", "Poison"]]],
        ["Items", [["chest", "Chests"], ["glint", "Floor Glints"], ["drops", "Monster Drops"], ["gear", "Gear, Durability & Relics"], ["potion", "Potions & Antidotes"]]],
        ["Bag", [["bag", "Bag"]]],
        ["Progress", [["death", "Death & Gear Recovery"], ["clear", "Clear"], ["difficulty", "Difficulty"]]],
        ["Updates", [["updates", "Updates"]]]
      ],
      "v0.3.0": [
        ["Overview", [["overview", "Overview"]]],
        ["Exploration", [["exploration", "Exploration"], ["encounters", "Encounters"]]],
        ["Combat", [["battle", "Combat"], ["monsters", "Monsters"], ["bosses", "Bosses"]]],
        ["Items", [["items", "Items"]]],
        ["Progress", [["death", "Death"]]],
        ["Updates", [["updates", "Updates"]]]
      ],
      "v0.2.4": [
        ["Exploration", [["move", "Movement"], ["ambush", "Ambush"]]],
        ["Items", [["glint", "Glints"], ["chest", "Chests"], ["drop", "Drops"], ["bag", "Bag"], ["gear", "Gear"]]],
        ["Progress", [["fallen", "Fallen Spot"], ["battle", "Combat"]]],
        ["Updates", [["changes", "Updates"]]]
      ]
    },
    summaries: {
      "v0.2.3": "Lowered post-battle victory heal from 12 to 11.",
      "v0.2.2": "Added a 4×4 bag, floor glint and chest pickups, drops into the bag, and fallen gear on death.",
      "v0.2.1": "Added 6 goblin types with telegraphs, poison, full guard, and strong attacks.",
      "v0.2.0": "Added pixel art and motion for 6 goblin types and the Goblin Den setting.",
      "v0.1.0": "Initial prototype featuring 2.5D exploration and first-person turn-based combat."
    },
    sections: {
      overview: {
        h2: "v0.7.0 Overview & Controls",
        leads: [
          "A dark roguelike set in a Goblin Den stage. v0.7.0 adds visible floor traps (stepping on one roots you for 3 seconds and deals 10 damage), limits item glints so consumables and fallen gear only begin to glint within 4 tiles, paints prototype map numbers (1–20) on each map floor, and raises difficulty with stronger monsters and 25-HP healing potions. (Screenshots show the in-game Korean UI.)"
        ],
        cards: [
          ["Controls", "Move with Arrow keys or WASD, press E to inspect nearby items, chests, or fallen gear, and press B to open your bag. Drag with the mouse or use the keyboard to arrange items. Choose battle actions with number keys or clicks."],
          ["Traps & Glint Range", "Rusted iron traps are visible from the start; stepping on one holds you in place for 3 seconds and deals 10 damage ignoring defense (leaves at least 1 HP). Floor items and gear begin to glint smoothly once you come within 4 tiles on the same floor."],
          ["Difficulty & Potions", "Attack power increased for Hobgoblin (34), Goblin Rider melee (28), and Goblin Archer (24). Potions now restore 25 HP, while regular monster drop chance rose to 90% (80% Potion / 20% Antidote)."],
          ["Pickup, Movement & Ambush", "Press interact beside glints, chests, drops, or fallen gear to drag items into your bag manually. You walk at 4 tiles/sec, with a 2% ambush chance per step in regular maps (up to 5 per stage)."]
        ]
      },
      map: {
        h2: "Stage Layout & Map",
        leads: [
          "Each stage is a 4×3 grid holding 7 to 9 connected maps. The start map is fixed at the bottom-left (0,2) and the final boss map at the top-right (3,0). The mid-boss map spawns with equal probability on one of the 8 cells not adjacent to the start map.",
          "The stage map reveals the final boss and mid-boss maps from the start and marks blocked ways discovered in visited maps as broken paths. Prototype map numbers appear on the floor only, never on the stage map."
        ],
        tableHead: ["Rule", "v0.7.0 Value"],
        tableRows: [
          ["Stage grid", "4 wide × 3 tall"],
          ["Maps per stage", "7–9 maps"],
          ["Fixed maps", "Start at bottom-left (0,2) · Final boss at top-right (3,0)"],
          ["Mid-boss placement", "Uniform random among 8 cells not adjacent to start"],
          ["Forced mid-boss rate", "Approx. 52% of stages require passing the mid-boss to reach the final boss"],
          ["Floor 1.5 maps", "4 of 17 regular maps (6, 10, 14, 18), all 40 tiles; at least 1 per stage"],
          ["Trap placement", "Per regular map: 0 (25%), 1 (45%), 2 (30%); none in start or boss maps"],
          ["Blocked ways", "Up to 2 passages between adjacent maps blocked per stage"],
          ["Death map carryover", "Always returns on the next run in a new cell (fixed & mid-boss maps stay in place)"]
        ]
      },
      blocked: {
        h2: "Blocked Ways",
        leads: [
          "Up to 2 passages between adjacent maps are sealed per stage with either collapsed rubble or a rusted iron gate wrapped in chains (equal odds). Both sides see the same obstacle, and pushing against it shows a brief boxless notice."
        ],
        cards: [
          ["Visual Distinction", "Edges with no neighboring map are plain stone walls. Rubble and chained gates appear only where a neighboring map exists but the path is blocked."],
          ["Connectivity Guarantee", "Every map remains reachable. If a route to the final boss bypassed the mid-boss before blocking, at least one bypass route is preserved."],
          ["Boss Traces & Stage Map", "Boss traces never spawn across a blocked way. Once visited, blocked exits appear as broken links on the stage map."]
        ]
      },
      rooms: {
        h2: "20 Map Layouts",
        leads: [
          "1 start map, 1 mid-boss map, 1 final boss map, and 17 regular maps (IDs 1–20). Every map is 17×11 tiles with no duplicates or mirrored copies. Regular maps 6, 10, 14, and 18 include a 40-tile floor 1.5 platform, and regular maps spawn 0–2 floor traps.",
          "Wide overview captured by centering the camera and hiding the HUD so the full 17×11 layout is visible. Monsters, items, traps, floor map numbers, and floor 1.5 occlusion are untouched.",
          "Actual in-game view right after entering each map. The camera follows the warrior across the 17×11 floor, and from floor 1 only the dim outline and obstacles of floor 1.5 are visible."
        ],
        h3s: [
          "Full-Map Overview (Staged: camera centered, HUD hidden)",
          "In-Game View (On Entry)"
        ],
        rooms: [
          ["1 · Start Map", "Supplies tucked in the corners and four broken pillars around the center. (Staged: camera centered)", "Full overview of map 1 (Start Map)"],
          ["2 · Mid-Boss Arena", "A ring of wooden stakes framing an open fighting pit. (Staged: camera centered)", "Full overview of map 2 (Mid-Boss Arena)"],
          ["3 · Final Boss Hall", "Top-corner totems and eight pillars flanking a wide battle hall. (Staged: camera centered)", "Full overview of map 3 (Final Boss Hall)"],
          ["4 · Pillared Corridor", "Two horizontal rows of pillars with broken stumps in the middle. (Staged: camera centered)", "Full overview of map 4 (Pillared Corridor)"],
          ["5 · Boulder Cave", "Loose boulders scattered around an open central clearing. (Staged: camera centered)", "Full overview of map 5 (Boulder Cave)"],
          ["6 · Iron Bar Fences (Floor 1.5 · 8×5)", "Two iron-bar fences on the right and a 40-tile (8×5) floor 1.5 platform in the upper left. (Staged: camera centered)", "Full overview of map 6 with 8x5 floor 1.5"],
          ["7 · Front Corner Cells", "Iron-barred prison cells built into both front corners. (Staged: camera centered)", "Full overview of map 7 (Front Corner Cells)"],
          ["8 · Broken Walls", "Crumbled wall segments ringing the center with open gaps. (Staged: camera centered)", "Full overview of map 8 (Broken Walls)"],
          ["9 · Cross Passage", "Staggered wall segments creating a wide side-to-side lane. (Staged: camera centered)", "Full overview of map 9 (Cross Passage)"],
          ["10 · Caved Corner (Floor 1.5 · 8×5)", "Boulders blocking the lower right and a 40-tile (8×5) floor 1.5 platform in the upper right. (Staged: camera centered)", "Full overview of map 10 with 8x5 floor 1.5"],
          ["11 · Slanted Stakes", "Four diagonal rows of wooden stakes dividing the floor. (Staged: camera centered)", "Full overview of map 11 (Slanted Stakes)"],
          ["12 · Stolen Supplies", "Crates and barrels stacked along the rear corners and lower floor. (Staged: camera centered)", "Full overview of map 12 (Stolen Supplies)"],
          ["13 · Turning Walls", "Four angled wall segments wrapping around the center. (Staged: camera centered)", "Full overview of map 13 (Turning Walls)"],
          ["14 · Stalagmite Field (Floor 1.5 · 4×10)", "Stalagmites dotted across the cave and a 40-tile (4×10) floor 1.5 bridge over the left exit lane. (Staged: camera centered)", "Full overview of map 14 with 4x10 floor 1.5"],
          ["15 · Split Cells", "Iron-barred prison cells in the back-left and front-right corners. (Staged: camera centered)", "Full overview of map 15 (Split Cells)"],
          ["16 · Twin Barricades", "Two lines of spiked barricades extending from opposite sides. (Staged: camera centered)", "Full overview of map 16 (Twin Barricades)"],
          ["17 · Fallen Pillars", "Standing stumps mixed with pillars toppled across and along the floor. (Staged: camera centered)", "Full overview of map 17 (Fallen Pillars)"],
          ["18 · Goblin Camp (Floor 1.5 · 4×10)", "Two huts and a fire pit on the left with a 40-tile (4×10) floor 1.5 bridge over the right exit lane. (Staged: camera centered)", "Full overview of map 18 with 4x10 floor 1.5"],
          ["19 · Crescent Rocks", "A curved wall of boulders guarding the right exit. (Staged: camera centered)", "Full overview of map 19 (Crescent Rocks)"],
          ["20 · Walled Exit Lanes", "Narrow stone-and-pillar corridors leading to the top and bottom exits. (Staged: camera centered)", "Full overview of map 20 (Walled Exit Lanes)"]
        ]
      },
      objects: {
        h2: "Obstacles & Floor Props",
        leads: [
          "Regular maps block 8 to 12 tiles on floor 1 (stairs included), plus 1 to 2 separate obstacles up on floor 1.5. Pillars, boulders, and iron bars block movement, while floor props like bones and debris are walkable. Monsters can walk over dropped items and traps, avoiding only chest tiles."
        ]
      },
      "map-numbers": {
        h2: "Map Numbers & Restart",
        leads: [
          "A prototype-only verification marker: large floor numbers (1–20) are painted near the center of each map so you can confirm that map layouts shuffle across runs. They stay readable even when the warrior or a boss stands in the center, never block movement, and do not appear on the stage map.",
          "After dying and restarting on the same seed, the exact same stage-map cell (column 2, row 3) receives a different layout—changing from map 6 on run 1 to map 12 on run 2."
        ],
        h3s: [
          "Before & After Restart (Same Seed 1, Same Stage Cell)"
        ],
        pairs: [
          [
            "Run 1 (before death) · Seed 1, stage cell (col 2, row 3) is map 6 (HP 7/110)",
            "Run 1 before restart: stage map cell is map 6",
            "Run 2 (after restart) · Same seed, the same stage cell changed to map 12 (HP 100/100)",
            "Run 2 after restart: the same stage map cell is now map 12"
          ]
        ]
      },
      "floor-15": {
        h2: "Floor 1.5",
        leads: [
          "Four of the 17 regular maps (6, 10, 14, and 18) feature a 40-tile elevated platform reached by stairs. At least one appears in every stage, even when a carried-over death map takes a slot. Floating floor-number labels remain removed."
        ],
        cards: [
          ["Layout & Obstacles", "All four platforms span 40 tiles (8×5 in maps 6 and 10; 4×10 bridges in maps 14 and 18), hold 1–2 obstacles, and connect via 3 stair tiles. You can walk underneath supported spans."],
          ["Sight Between Floors", "From floor 1, floor 1.5 shows only its dim floor and obstacles—monsters, chests, and items stay hidden. Up on floor 1.5, floor 1 darkens heavily so monsters and items below appear only as faint silhouettes. Visibility transitions smoothly on each stair step, and the platform fades when walking beneath it."],
          ["Monsters & Chests", "Floor 1.5 always holds 1–2 monsters (equal odds) and 1 guaranteed chest. No other chest spawns on floor 1 of these maps, and glints appear only on floor 1 tiles not hidden by the platform. Total monsters stay capped at 5."],
          ["Movement, Combat & Death", "Monsters never cross between floor 1 and floor 1.5, and contact, chases, and surprise attacks only happen on the same level. While on stairs, you cannot be chased, attacked, or pick up items, and nothing glints. Dying on floor 1.5 still drops your gear at the map's floor 1 death tile (9,6)."]
        ]
      },
      traps: {
        h2: "Traps",
        leads: [
          "Rusted iron bear traps are visible on the floor from the start. Stepping onto one snaps it shut, holding you in place for 3 seconds and dealing 10 damage ignoring defense and shield (like poison, it always leaves at least 1 HP). A sprung trap stays shut for the rest of the run and never triggers again."
        ],
        cards: [
          ["Placement Rules", "Floor 1 of regular maps only: 0 traps (25%), 1 trap (45%), or 2 traps (30%); never in start or boss maps. Traps never block exits, map center, death tiles, traces, stairs, monster spawn tiles, chests, glints, or areas under floor 1.5, and every non-trap tile remains reachable while avoiding traps."],
          ["Rooted & Surprise Attacks", "You cannot walk for 3 seconds while rooted, yet world time keeps ticking so monsters can close in. Because standing still for 1+ second triggers a surprise attack, a monster reaching you strikes first and breaks the root as combat starts. Opening your bag still pauses time."],
          ["After Triggering & Monsters", "Walking over a closed trap acts like a normal tile. Stepping on a trap never triggers an ambush on that step, and if poison and trap damage land on the same step, poison applies first. Monsters walk straight over traps unharmed."]
        ]
      },
      "shine-range": {
        h2: "Glint Range",
        leads: [
          "Floor consumables, dropped weapons or shields, and corpse gear only begin to glint when you come within Manhattan distance 4 (horizontal + vertical tiles <= 4) on the same floor. Beyond 4 tiles nothing glows, and consumables appear only as dull, unidentifiable bundles. Glints fade in and out smoothly with distance, and nothing glints while standing on stairs.",
          "Because equipment glints flash as a small star for only 0.5 seconds every 4 seconds, the full-screen shots below are displayed large so you can compare 5 tiles away, entering 4 tiles, and pausing at 4 tiles.",
          "Fallen swords and shields left at your death spot follow the exact same 4-tile range and brief star glint."
        ],
        h3s: [
          "Dropped Gear on the Floor (Large Full-Screen View)",
          "Dropped Gear on the Floor (Zoomed Around the Sword)",
          "Corpse Gear on the Floor (Large Full-Screen View)",
          "Corpse Gear on the Floor (Zoomed Around the Gear)"
        ],
        cards: [
          ["Consumables (Steady Glint)", "Beyond 4 tiles, only a dim bundle is visible; within 4 tiles, the glint lights up and stays visible while you remain nearby."],
          ["Dropped Gear & Corpse Gear", "First flashes 0.4s after entering 4 tiles, then briefly shines as a tiny star for 0.5s every 4 seconds. Broken gear fragments cannot be recovered and never glint."]
        ]
      },
      notices: {
        h2: "Floating Status Notices",
        leads: [
          "Short status messages during exploration and combat appear as small outlined text without a background box and fade out smoothly, so they never obscure the warrior, monsters, or blocked passages."
        ]
      },
      pickup: {
        h2: "Pickup: Interact & Nearby Items",
        leads: [
          "Nothing is picked up automatically. Stand on or within the 8 surrounding tiles on the same floor to see a small interact prompt (E) beside the item. Pressing it pauses time and opens the Nearby Items panel next to your 2×4 bag."
        ]
      },
      "pickup-room": {
        h2: "Pickup: Making Space & Fit Checks",
        leads: [
          "Drag items inside your bag to clear room for larger weapons or shields—potions do not scoot aside automatically. Valid drop slots highlight green, invalid ones highlight red, and mismatched drops snap back to their original spot."
        ]
      },
      "pickup-putdown": {
        h2: "Pickup: Drop & Corpse Recovery",
        leads: [
          "Drag any item from your bag into the Nearby Items grid to drop it onto your current tile for later pickup. Fallen gear from a previous death also requires pressing interact to inspect and drag into your bag."
        ]
      },
      movement: {
        h2: "Movement & Camera",
        leads: [
          "Move tile by tile across each 17×11 map with Arrow keys or WASD at 4 tiles per second (0.25s per step). The camera follows the warrior without shrinking sprites and avoids showing empty space beyond the map walls."
        ]
      },
      pathing: {
        h2: "Monster Roaming & Chase",
        leads: [
          "Regular monsters wander randomly and pause between steps. About 10% are chasers: when you enter Manhattan distance 4 on the same floor, they take the shortest path around obstacles to pursue you. Monsters never cross stairs between floors, and chases pause while you stand on stairs."
        ]
      },
      raid: {
        h2: "Surprise Attacks",
        leads: [
          "If either the warrior or a monster stands still for at least 1 second on the same floor and the other walks into them, the approaching side opens combat with a free basic hit (20% chance for a 1.3× weak-point hit). Being rooted in a trap also leaves you open to a monster surprise attack. Surprise attacks cannot deal a lethal blow, and never trigger against bosses or on stairs."
        ]
      },
      ambush: {
        h2: "Ambush While Moving",
        leads: [
          "Each step in a regular map has a 2% chance to trigger an ambush, capped at 5 per stage, including steps on stairs and floor 1.5. Entering a map, colliding with a monster, and stepping on a trap do not trigger ambushes (trap steps still count as steps), and the first 10 steps after map entry or battle are safe. Winning an ambush on stairs drops loot on the floor 1 tile at the foot of the stairs."
        ]
      },
      battle: {
        h2: "Combat Rules & Actions",
        leads: [
          "Both sides pick an action, then resolve simultaneously: Full Guard and items act before attacks, and ties break by agility. Aiming for a weak point deals 1.3× damage and reduces remaining hits to break by 1, but misses deal no damage. Strong Attack strikes immediately for 2× damage and spends next turn's attack."
        ],
        cards: [
          ["Actions", "Choose Sword Attack, Aim Weak Point, Shield Bash, Strong Attack, Full Guard, Bag (potions), or Pass (catch breath)."],
          ["Break", "Weak-point hits needed: 1 for regular monsters, 2 for mid-bosses, 3 for the final boss. Broken enemies lose their turn and take 2× damage."],
          ["Full Guard", "Usable 3 times per run; blocks all incoming attack damage and prevents poison from daggers on that turn."]
        ]
      },
      monsters: {
        h2: "3 Regular Monsters",
        cards: [
          ["Goblin Fighter", "HP 35 · ATK 14 · DEF 0 · AGI 6", "Standard melee attacker."],
          ["Goblin Rogue", "HP 28 · ATK 20 · DEF 0 · AGI 9", "30% chance per hit to inflict poison with a venomous dagger."],
          ["Goblin Archer", "HP 36 · ATK 24 (increased) · DEF 0 · AGI 12", "Fast ranged attacker firing arrows. Attack power increased in v0.7.0."]
        ]
      },
      bosses: {
        h2: "Bosses, Traces & Locked Doors",
        leads: [
          "Entering the mid-boss map locks the exits until the boss is defeated. Adjacent maps connected by open paths display combat traces at (5,5) and (11,5)—clear of floor 1.5 platforms—hinting at the boss's moves. Blocked ways never generate traces."
        ],
        cards: [
          ["Hobgoblin · Mid-Boss", "HP 100 · ATK 34 (increased) · DEF 0 · AGI 3. Attacks twice (the second is a Strong Attack), then rests for two turns."],
          ["Goblin Rider · Mid-Boss", "HP 82 · Melee ATK 28 (increased) · Bow ATK 9 · DEF 0 · AGI 8. Alternates bow shots and double melee strikes."],
          ["Fallen Goblin Swordsman · Final Boss", "HP 280 · ATK 22 · DEF 2 · AGI 7. Mixes normal attacks, Strong Attacks, and intentional passes."]
        ]
      },
      poison: {
        h2: "Poison",
        leads: [
          "Poison persists after combat until cured with an antidote. It deals 2 damage at the end of each combat turn and 1 damage every 5 steps while exploring, ignoring defense and shield. Exploration poison never drops HP below 1, and if poison and trap damage coincide on the same step, poison applies first."
        ]
      },
      chest: {
        h2: "Chests & Storage",
        leads: [
          "Chests spawn in 35% of regular maps with visible monsters, and 1 chest is guaranteed on floor 1.5 of maps 6, 10, 14, and 18. Interacting opens the 3×4 (12-slot) chest next to your 2×4 (8-slot) bag. You can pull gear out or store items inside for the rest of the run. Swords roll 60% common / 40% uncommon; shields are always uncommon."
        ]
      },
      glint: {
        h2: "Floor Glints",
        leads: [
          "A consumable (Potion or Antidote) spawns on the floor in 40% of regular maps (only on uncovered floor 1 tiles in floor 1.5 maps), and begins to glint once you are within 4 tiles on the same floor. Interact nearby to drag it into your bag; anything left behind remains on the floor."
        ]
      },
      drops: {
        h2: "Monster Drops",
        leads: [
          "Regular monsters have a 90% chance to drop a consumable on the battle tile (80% Potion, 20% Antidote). Loot does not enter your bag automatically—interact with the glint after combat to pick it up. Only the final boss drops a weapon."
        ]
      },
      bag: {
        h2: "Bag",
        leads: [
          "Your bag is 2×4 (8 slots). Swords occupy 1×4 vertical slots and shields occupy 2×2. Equipping and rearranging are only allowed during exploration; during combat, you can only use potions."
        ]
      },
      gear: {
        h2: "Gear, Durability & Relics",
        leads: [
          "You start with an Old Sword and Wooden Shield (durability 1). Common gear has durability 1, uncommon has 2; durability drops by 1 on death, and gear recovered from a corpse always breaks on the next death. Boss relics and stat boosts apply automatically without taking bag space."
        ],
        cards: [
          ["Swords & Shields", "Common swords: Goblin Longsword (+1), Rusty Longsword (+2). Uncommon swords: Soldier's Sword (+3), Steel Sword (+4). Uncommon Iron Shield adds +1 DEF."],
          ["Mid-Boss Growth", "Defeating the mid-boss grants +2 ATK, +1 DEF, +10 Max HP, and +1 AGI (current HP stays unchanged)."],
          ["Relics", "Bosses drop one of four relics: Charm of Might, Charm of Warding, Wind Feather, or Ring of Regeneration. Relics vanish on death."]
        ]
      },
      potion: {
        h2: "Potions & Antidotes",
        leads: [
          "You start with 2 Potions and 1 Antidote. In v0.7.0, Potion healing dropped to 25 HP while regular monster drops rose to 90% (80% Potion / 20% Antidote). Antidotes cure poison, and using an item in combat costs 1 turn."
        ]
      },
      death: {
        h2: "Death & Gear Recovery",
        leads: [
          "On death, bag contents are lost and equipped gear drops on that map's floor 1 death tile (9,6)—even if you died on floor 1.5. Both intact gear and shattered fragments require pressing interact to inspect or recover. The death screen shows only the Restart button."
        ]
      },
      clear: {
        h2: "Final Boss & Clear",
        leads: [
          "Defeating the Fallen Goblin Swordsman at top-right (3,0) clears the stage and displays your final rewards."
        ]
      },
      difficulty: {
        h2: "Difficulty & Damage",
        leads: [
          "Difficulty was tuned upward through higher enemy attack power, smaller potion heals, and floor trap hazards—without inflating monster HP. Across 20,000 fresh auto-play seeds (±0.7 margin), first-run clear rates are 47.0% when avoiding regular monsters and 40.7% when fighting all (compared to 81.3% and 70.6% in v0.6.0). Continuing across runs with gear recovery clears at least once within 5 runs 96.5% and 93.1% of the time."
        ],
        metrics: [
          ["47.0%", "First-run clear (avoiding regular monsters)"],
          ["40.7%", "First-run clear (fighting all monsters)"],
          ["96.5% / 93.1%", "Clear within 5 runs (avoid / fight all)"],
          ["45.8% / 40.4%", "First-run vs. Hobgoblin (avoid / fight)"],
          ["48.2% / 42.4%", "First-run vs. Goblin Rider (avoid / fight)"],
          ["Avg. 18 turns", "Final boss battle length"]
        ],
        tableHead: ["Monster", "Attack (v0.7.0)", "Damage vs. DEF 5 + Shield"],
        tableRows: [
          ["Hobgoblin (Mid-Boss)", "34 (increased)", "15 damage"],
          ["Goblin Rider Melee (Mid-Boss)", "28 (increased, hits twice)", "12 per hit (11 with Iron Shield DEF 6)"],
          ["Goblin Rider Bow (Mid-Boss)", "9 (unchanged)", "2 damage"],
          ["Goblin Archer", "24 (increased)", "10 damage"]
        ]
      },
      updates: {
        h2: "Updates",
        bullets: [
          "Added visible floor traps to regular maps (0–2 per map; none in start or boss maps): stepping on one roots you for 3 seconds and deals 10 damage ignoring defense (leaves at least 1 HP), while monsters can still approach for a surprise attack.",
          "Added a 4-tile glint range on the same floor for consumables, dropped gear, and corpse gear; equipment glints briefly as a small star for 0.5s every 4 seconds.",
          "Added prototype floor map numbers (1–20) at the center of each map so you can verify that restarting shuffles which layout appears in the same stage cell.",
          "Raised enemy attack power to tune roguelike difficulty: Hobgoblin (34), Goblin Rider melee (28, bow stays 9), and Goblin Archer (24).",
          "Lowered Potion healing to 25 HP while increasing regular monster drops to 90% (80% Potion / 20% Antidote).",
          "20,000-seed auto-play benchmark (±0.7): first-run clears are 47.0% avoiding regular monsters and 40.7% fighting all (down from 81.3% and 70.6% in v0.6.0), with 96.5% and 93.1% clearing within 5 runs using gear recovery."
        ]
      }
    },
    captions: {
      "overview-start": "Start map HUD, 4×3 stage map, and floor map number 1",
      "overview-trap": "Rusted iron floor trap visible from the start in a regular map",
      "stage-start-1": "Seed 1: 8 maps, mid-boss at (1,0), north and east exits",
      "stage-start-2": "Seed 2: 9 maps, mid-boss at (2,2), east exit",
      "stage-start-3": "Seed 3: 7 maps, mid-boss at (3,1), north exit",
      "stage-explored-1": "Seed 1: 7 visited maps and connections revealed on the stage map",
      "stage-explored-2": "Seed 2: 8 visited maps and connections revealed on the stage map",
      "stage-explored-3": "Seed 3: 6 visited maps and connections revealed on the stage map",
      "stage-final-boss": "Seed 1: entering the final boss map at top-right (3,0)",
      "stage-blocked-1": "One blocked way (rubble) shown as a broken link on the stage map",
      "stage-blocked-2": "Two blocked ways (both chained gates) shown as broken links on the map",
      "blocked-rubble-up": "North exit sealed by rubble, showing a brief floating notice on push",
      "blocked-rubble-down": "South exit sealed by rubble; the floating notice leaves warrior and rubble unobstructed",
      "blocked-rubble-left": "West exit sealed by collapsed rubble",
      "blocked-rubble-right": "East exit sealed by collapsed rubble",
      "blocked-gate-up": "North exit sealed by a rusted chained gate",
      "blocked-gate-down": "South exit sealed by a chained gate; the floating notice leaves both clearly visible",
      "blocked-gate-left": "West exit sealed by a chained gate",
      "blocked-gate-right": "East exit sealed by a chained gate",
      "map-01": "1 · Start map: supplies and broken pillars",
      "map-02": "2 · Mid-boss arena: locked doors and floating notice on entry",
      "map-03": "3 · Final boss hall of pillars",
      "map-04": "4 · Two rows of pillars with broken stumps",
      "map-05": "5 · Loose boulders around the center",
      "map-06": "6 · Twin iron fences with 40-tile floor 1.5 (8×5)",
      "map-07": "7 · Front corner prison cells",
      "map-08": "8 · Broken walls ringing the center",
      "map-09": "9 · Wide cross passage between walls",
      "map-10": "10 · Caved corner with 40-tile floor 1.5 (8×5)",
      "map-11": "11 · Slanted rows of stakes",
      "map-12": "12 · Stolen goods piled along the back",
      "map-13": "13 · Four turning walls around the center",
      "map-14": "14 · Stalagmite field with 40-tile floor 1.5 bridge (4×10)",
      "map-15": "15 · Back and front prison cells",
      "map-16": "16 · Twin spiked barricades",
      "map-17": "17 · Fallen pillars and stumps",
      "map-18": "18 · Goblin camp with 40-tile floor 1.5 bridge (4×10)",
      "map-19": "19 · Crescent rocks guarding the east exit",
      "map-20": "20 · Walled corridors to north and south exits",
      "number-01": "Map 1 floor number (legible even with the warrior standing in the center)",
      "number-02": "Map 2 floor number (legible even with the mid-boss in the center)",
      "number-03": "Map 3 floor number (legible even with the final boss in the center)",
      "number-04": "Map 4 floor number",
      "number-05": "Map 5 floor number",
      "number-06": "Map 6 floor number",
      "number-07": "Map 7 floor number",
      "number-08": "Map 8 floor number",
      "number-09": "Map 9 floor number",
      "number-10": "Map 10 floor number",
      "number-11": "Map 11 floor number",
      "number-12": "Map 12 floor number",
      "number-13": "Map 13 floor number",
      "number-14": "Map 14 floor number",
      "number-15": "Map 15 floor number",
      "number-16": "Map 16 floor number",
      "number-17": "Map 17 floor number",
      "number-18": "Map 18 floor number",
      "number-19": "Map 19 floor number",
      "number-20": "Map 20 floor number",
      "upper-06-1-floor": "Map 6 · Floor 1: floor 1.5 shows only dim tiles and obstacles; monsters and chest stay hidden",
      "upper-06-2-stair1": "Map 6 · First stair step",
      "upper-06-3-stair2": "Map 6 · Second stair step",
      "upper-06-4-stair3": "Map 6 · Third stair step",
      "upper-06-5-top": "Map 6 · On floor 1.5: monsters and chest appear while floor 1 dims",
      "upper-06-6-below": "Map 6 · Walking under the platform: the upper deck fades to reveal the warrior",
      "upper-06-whole": "Map 6 · Full 40-tile (8×5) floor 1.5 view (Staged: camera centered)",
      "upper-10-1-floor": "Map 10 · Floor 1: dim outline and obstacle on floor 1.5",
      "upper-10-2-stair1": "Map 10 · First stair step",
      "upper-10-3-stair2": "Map 10 · Second stair step",
      "upper-10-4-stair3": "Map 10 · Third stair step",
      "upper-10-5-top": "Map 10 · On floor 1.5: monsters and chest revealed, floor 1 dimmed",
      "upper-10-6-below": "Map 10 · Walking under the platform: upper deck fades",
      "upper-10-whole": "Map 10 · Full 40-tile (8×5) floor 1.5 view (Staged: camera centered)",
      "upper-14-1-floor": "Map 14 · Floor 1: dim outline and stalagmites on floor 1.5",
      "upper-14-2-stair1": "Map 14 · First stair step",
      "upper-14-3-stair2": "Map 14 · Second stair step",
      "upper-14-4-stair3": "Map 14 · Third stair step",
      "upper-14-5-top": "Map 14 · On floor 1.5: monsters and chest revealed, floor 1 dimmed",
      "upper-14-6-below": "Map 14 · Walking under the bridge: upper deck fades",
      "upper-14-whole": "Map 14 · Full 40-tile (4×10) floor 1.5 view (Staged: camera centered)",
      "upper-18-1-floor": "Map 18 · Floor 1: dim outline and obstacles on floor 1.5",
      "upper-18-2-stair1": "Map 18 · First stair step",
      "upper-18-3-stair2": "Map 18 · Second stair step",
      "upper-18-4-stair3": "Map 18 · Third stair step",
      "upper-18-5-top": "Map 18 · On floor 1.5: monsters and chest revealed, floor 1 dimmed",
      "upper-18-6-below": "Map 18 · Walking under the bridge: upper deck fades",
      "upper-18-whole": "Map 18 · Full 40-tile (4×10) floor 1.5 view (Staged: camera centered)",
      "upper-chest-1-closed": "Closed chest on floor 1.5 (map 6) showing the interact prompt",
      "upper-chest-2-open": "Opening the floor 1.5 chest shows the 3×4 chest alongside the bag",
      "upper-battle-1-approach": "Approaching a monster on floor 1.5 (map 6)",
      "upper-battle-2-menu": "Combat action menu triggered on floor 1.5 (HP 92/100)",
      "upper-battle-3-hit": "Landing a sword attack in a floor 1.5 battle (HP 74/100)",
      "trap-1-before": "Before stepping on the trap: the rusted iron trap is visible from the start (HP 100/100)",
      "trap-2-snap": "Triggering the trap: jaws snap shut for 10 damage and root the warrior (HP 90/100)",
      "trap-3-held": "Rooted in place: remaining timer (1.5s) shown; movement disabled (HP 90/100)",
      "trap-4-free": "Released: able to walk again while the shut trap remains inactive for the run (HP 90/100)",
      "trap-raid-1": "A monster closes in (4 tiles away) while the warrior is held in a trap (HP 60/100)",
      "trap-raid-2": "Monster about to reach the rooted warrior (HP 60/100)",
      "trap-raid-3": "Caught in a surprise attack while trapped: Goblin Fighter strikes first (HP 55/100)",
      "shine-item-1-far": "Consumable · 5 tiles away: only an unidentifiable dull bundle appears with no glint",
      "shine-item-2-fading": "Consumable · Just inside 4 tiles: glint fading in smoothly",
      "shine-item-3-near": "Consumable · Stopped at 4 tiles: glint fully lit",
      "shine-gear-1-far": "Dropped sword · 5 tiles away: only the sword is visible with no glint (HP 55/100)",
      "shine-gear-2-fading": "Dropped sword · Just inside 4 tiles: small star glint fading in on the blade",
      "shine-gear-3-near": "Dropped sword · Stopped at 4 tiles: small star clearly glinting on the blade",
      "shine-gear-zoom-1-far": "[Zoomed in] 5 tiles away: no glint on the sword blade",
      "shine-gear-zoom-2-fading": "[Zoomed in] Just inside 4 tiles: small star fading in on the blade",
      "shine-gear-zoom-3-near": "[Zoomed in] Stopped at 4 tiles: small star shining brightly on the blade",
      "shine-corpse-1-far": "Corpse gear · 5 tiles away: dropped sword and shield visible with no glint (HP 53/100)",
      "shine-corpse-2-fading": "Corpse gear · Just inside 4 tiles: small star glint fading in on the fallen sword",
      "shine-corpse-3-near": "Corpse gear · Stopped at 4 tiles: small star clearly glinting on the fallen sword",
      "shine-corpse-zoom-1-far": "[Zoomed in] 5 tiles away: no glint on the fallen gear",
      "shine-corpse-zoom-2-fading": "[Zoomed in] Just inside 4 tiles: small star fading in on the fallen sword",
      "shine-corpse-zoom-3-near": "[Zoomed in] Stopped at 4 tiles: small star shining on the fallen sword",
      "gate-1-locked": "Locked door status shown as brief boxless text on entering the mid-boss map",
      "gate-2-open": "Door unlocked notice after defeating the mid-boss",
      "notice-trace-again": "Re-approaching a discovered boss trace shows the hint as brief floating text",
      "death-5-nothing-left": "Interacting with shattered gear shows a brief notice before clearing the spot",
      "pick-prompt-1-before": "Before interacting: standing near a glint only displays the small 'Inspect (E)' prompt",
      "pick-prompt-2-after": "Immediately after pressing interact: Nearby Items and Bag open side by side",
      "pick-near-bag": "Nearby Items grid displayed alongside the 2×4 bag",
      "pick-room-1-before": "Making space 1: potions occupy both columns, leaving no 1×4 slot for the sword (Staged: cursor drawn in)",
      "pick-room-2-potion": "Making space 2: dragging the Potion from the right column to the left (Staged: cursor drawn in)",
      "pick-room-3-made": "Making space 3: the entire right column (4 tiles) is now free (Staged: cursor drawn in)",
      "pick-room-4-sword": "Making space 4: valid drop slots highlight green while dragging the sword (Staged: cursor drawn in)",
      "pick-room-5-done": "Making space 5: sword placed cleanly into the bag (Staged: cursor drawn in)",
      "pick-no-fit": "Invalid placement: dragging the sword over a potion highlights slots red (Staged: cursor drawn in)",
      "pick-no-fit-2-back": "Releasing over an invalid spot snaps the item back to its original slot (Staged: cursor drawn in)",
      "pick-full": "Bag full (8/8): no valid slots remain (Staged: cursor drawn in)",
      "pick-putdown-1-drag": "Dropping an item: dragging an antidote from the bag to Nearby Items (Staged: cursor drawn in)",
      "pick-putdown-2-done": "Dropped antidote appears in Nearby Items and can be picked back up (Staged: cursor drawn in)",
      "pick-putdown-3-floor": "The dropped antidote glints on the tile where the warrior stood",
      "pick-corpse-1-open": "Corpse recovery: pressing interact reveals fallen gear in Nearby Items",
      "pick-corpse-2-drag": "Dragging the fallen Soldier's Sword into the bag (Staged: cursor drawn in)",
      "pick-corpse-both-1-open": "Interacting with a corpse holding both sword and shield",
      "pick-corpse-both-2-drag": "Dragging the Steel Sword from the corpse into the bag (Staged: cursor drawn in)",
      "walk-1": "Walking east — consecutive frame 1",
      "walk-2": "Walking east — consecutive frame 2",
      "walk-3": "Walking east — consecutive frame 3",
      "walk-4": "Walking east — consecutive frame 4",
      "chase-1": "Chaser monster has not noticed the warrior yet",
      "chase-2": "Chaser spots the warrior and displays '!'",
      "chase-3": "Blocked by an obstacle, the monster begins routing around it",
      "chase-4": "Rounding the obstacle along the shortest path",
      "chase-5": "Closing in on the warrior",
      "chase-6": "Reaching the warrior right before combat starts",
      "action-20-raid-player": "Surprise attack: warrior approaches a stationary Goblin Fighter and hits first (weak-point 13 dmg, HP 100/100)",
      "action-21-raid-monster": "Surprised: a Goblin Fighter walks into the stationary warrior and hits first (HP 94/100)",
      "ambush-1": "Screen darkens mid-walk as an ambush triggers",
      "ambush-2": "Goblin Rogue lunges out with the 'Ambush!' alert",
      "ambush-3": "Torches flare back up as both sides take combat stances",
      "ambush-4": "Choosing an action right after an ambush (HP 100/100)",
      "ambush-5": "Taking a hit from the ambushing Goblin Rogue (8 dmg, HP 92/100)",
      "action-01-sword": "Basic sword attack (10 dmg, HP 100/100)",
      "action-02-strong": "Strong Attack dealing 2× attack power (20 dmg, HP 96/100)",
      "action-03-aim-menu": "Choosing between normal attack and Aim Weak Point with hit chance shown (HP 63/110)",
      "action-04-aim-hit": "Weak-point hit dealing 1.3× damage (13 dmg, HP 63/110)",
      "action-05-aim-miss": "Missed weak-point attempt dealing no damage (HP 61/110)",
      "action-06-break": "Landing the required weak-point hits triggers Break (HP 53/100)",
      "action-07-broken-rest": "Broken enemy loses its turn (HP 63/110)",
      "action-08-broken-double-damage": "Strong Attack on a broken enemy: guaranteed weak-point hit for 2× break damage (56 dmg, HP 63/110)",
      "action-09-double-player": "Warrior triggers a double action (HP 55/110)",
      "action-10-double-enemy": "Enemy triggers a double action (HP 47/110)",
      "action-11-bash": "Shield Bash dealing half attack power (5 dmg, HP 70/100)",
      "action-12-bash-reduced": "Shield Bash halves incoming attack damage on that turn (-4 dmg, HP 66/100)",
      "action-13-guard": "Full Guard (3 uses per run, HP 44/100)",
      "action-14-guard-blocked": "Full Guard blocks incoming attack damage completely (HP 44/100)",
      "action-15-potion-bag": "Opening the bag in combat to select a Potion (HP 42/100)",
      "action-16-potion-drink": "Drinking a Potion (HP 42/100)",
      "action-17-potion-healed": "Potion restores 25 HP (42 → 67/100)",
      "potion-action-17": "Restoring 25 HP in combat with a Potion (42 → 67/100)",
      "action-18-pass-menu": "Turn after Strong Attack: only Pass, Full Guard, or Bag are available (HP 50/110)",
      "action-19-pass": "Passing the turn to catch breath (HP 50/110)",
      "battle-normal-2-aim": "Weak-point success chance displayed in a regular battle (HP 57/110)",
      "battle-normal-3-miss": "Missed weak-point attack in a regular battle (HP 57/110)",
      "battle-normal-4-enemy-hit": "Taking a melee hit from a Goblin Fighter (4 dmg, HP 96/100)",
      "battle-normal-1-menu": "Battle against a Goblin Fighter (HP 100/100)",
      "battle-normal-5-rogue": "Battle against a Goblin Rogue (HP 70/100)",
      "battle-normal-7-archer": "Arrow shot from a Goblin Archer (ATK 24, 10 dmg, HP 90/100)",
      "battle-midboss-hobgoblin-1-menu": "Opening turn against the Hobgoblin mid-boss (HP 100/100)",
      "battle-midboss-hobgoblin-2-hit": "Sword attack hitting the Hobgoblin (10 dmg, HP 100/100)",
      "battle-midboss-hobgoblin-3-enemy-hit": "Hobgoblin's heavy hammer strike (ATK 34, 15 dmg, HP 85/100)",
      "battle-midboss-rider-1-menu": "Opening turn against the Goblin Rider mid-boss (HP 100/100)",
      "battle-midboss-rider-2-bow": "Goblin Rider's bow shot (ATK 9, 2 dmg, HP 98/100)",
      "battle-midboss-rider-3-melee": "Second strike of Goblin Rider's double melee attack (ATK 28, 11 dmg vs. Iron Shield DEF 6, HP 66/100)",
      "battle-finalboss-1-menu": "Opening turn against the Fallen Goblin Swordsman (HP 62/110)",
      "battle-finalboss-2-hit": "Sword attack hitting the Fallen Goblin Swordsman (10 dmg, HP 62/110)",
      "battle-finalboss-3-strong": "Fallen Goblin Swordsman's Strong Attack (19 dmg, HP 32/110)",
      "trace-hobgoblin": "Combat trace hinting at the Hobgoblin in an adjacent map",
      "trace-rider": "Combat trace hinting at the Goblin Rider in an adjacent map",
      "trace-final-boss": "Combat trace hinting at the final boss in an adjacent map",
      "poison-explore": "Exploration poison: -1 HP every 5 steps (HP 45/100)",
      "poison-battle": "Combat poison: 2 damage at turn end (HP 44/100)",
      "battle-normal-6-poison": "Poisoned by a Goblin Rogue's venomous dagger (HP 46/100)",
      "chest-1-closed": "Standing beside a closed chest shows only the interact prompt",
      "pick-chest-bag": "Interacting opens the 3×4 chest side by side with the 2×4 bag",
      "chest-2-open-taken": "After dragging the Steel Sword from the chest into the bag (Staged: cursor drawn in)",
      "chest-3-empty": "Empty chests stay open and remain interactable for storing items",
      "chest-4-open-shield-left": "An Iron Shield left inside an open chest",
      "chest-5-open-sword-left": "A sword left inside an open chest",
      "pick-store-1-drag": "Storing items: dragging a Potion from the bag into the 3×4 chest (Staged: cursor drawn in)",
      "pick-store-2-done": "Stored Potion stays safely in the chest for the rest of the run (Staged: cursor drawn in)",
      "glint-1-before": "Approaching a glint displays the interact prompt without auto-pickup",
      "glint-2a-drag": "Dragging a Potion from Nearby Items into the bag (Staged: cursor drawn in)",
      "glint-2-picked": "Potion placed into the bag (Staged: cursor drawn in)",
      "glint-3-bag-full": "When the bag is full, the item remains on the floor (Staged: cursor drawn in)",
      "drop-1-battle": "Victory notice stating loot dropped on the floor instead of entering the bag (HP 62/100)",
      "drop-2-explore": "Back on the map, the dropped consumable glints with an interact prompt",
      "drop-3-near": "Pressing interact displays the dropped Potion in Nearby Items",
      "bag-1-start": "Starting bag: 2 Potions and 1 Antidote",
      "bag-2-found-sword": "Selecting a Soldier's Sword shows a stat comparison with equipped gear",
      "bag-3-worn-sword": "After equipping the Soldier's Sword, the old sword swaps into that slot",
      "bag-4-found-shield": "Selecting an Iron Shield with stat comparison",
      "bag-5-worn-shield": "After equipping the Iron Shield",
      "relic": "Mid-boss reward: stat growth and Wind Feather relic (HP 53/110)",
      "potion-25-1-before": "Before using a Potion: HP 38/110",
      "potion-25-2-after": "One Potion restores 25 HP: 38 → 63/110",
      "death-1-screen": "Death screen displaying only the Restart button",
      "death-2-sword-intact": "Next run: sword remains intact while the Wooden Shield shattered into fragments",
      "death-3-sword-recovered": "Dragging the recovered sword into the bag (Staged: cursor drawn in)",
      "death-4-both-broken": "Dying with starter gear leaves only shattered fragments",
      "death-6-both-intact": "Both uncommon sword and shield dropped intact on the death tile",
      "death-7-both-recovered": "Equipping the recovered sword and dropping the old one to make room for the shield (Staged: cursor drawn in)",
      "clear": "Clear screen after defeating the Fallen Goblin Swordsman",
      "damage-hobgoblin": "Hobgoblin (ATK 34): 15 damage vs. DEF 5 + shield (HP 55/100)",
      "damage-rider-melee": "Goblin Rider melee (ATK 28): two hits of 12 damage vs. DEF 5 + shield (HP 60/100 after first hit)",
      "damage-rider-bow": "Goblin Rider bow (ATK 9): 2 damage vs. DEF 5 + shield (HP 48/100)",
      "damage-archer": "Goblin Archer arrow (ATK 24): 10 damage vs. DEF 5 + shield (HP 80/100)"
    },
    videos: {
      "clip-restart-number": { duration: "20.93s", caption: "Checking map 6's floor number, dying to a floor 1.5 monster, restarting, and walking back to the same stage cell (col 2, row 3) to see map 12 — unedited single take" },
      "clip-stairs": { duration: "11.07s", caption: "Map 10: climbing the stairs step by step onto floor 1.5, walking around above, and descending as visibility shifts" },
      "clip-below": { duration: "10.13s", caption: "Map 6: walking beneath the floor 1.5 platform as the upper deck fades" },
      "clip-upper-battle": { duration: "8.40s", caption: "Map 6: engaging a Goblin Archer up on floor 1.5" },
      "clip-trap": { duration: "10.40s", caption: "Map 13: stepping on a floor trap, taking 10 damage, staying rooted for 3 seconds, and walking away once freed" },
      "clip-trap-raid": { duration: "11.87s", caption: "While rooted in a trap, a monster approaches for a surprise attack and the warrior strikes back in combat" },
      "clip-shine": { duration: "12.73s", caption: "Map 13: approaching a floor consumable turns its glint on within 4 tiles, backing away fades it out, and returning lights it again" },
      "clip-pick-glint": { duration: "6.47s", caption: "Approaching a glint, opening Nearby Items, dragging the item into the bag, and closing (Staged: cursor drawn in)" },
      "clip-chest-room": { duration: "8.67s", caption: "Opening a chest, moving a Potion to clear a vertical column, and dragging in a sword (Staged: cursor drawn in)" },
      "clip-walk": { duration: "26.13s", caption: "Walking from the start map across maps 19, 10, 16, 4, 18, and 13 as the camera follows and fills in the stage map" },
      "clip-chase": { duration: "12.87s", caption: "Chaser monster routing around obstacles for a surprise attack, followed by the warrior's counterattack" },
      "clip-raid-player": { duration: "6.93s", caption: "Warrior sneaking up on a stationary monster for a surprise attack, followed by a sword strike" },
      "clip-raid-monster": { duration: "7.87s", caption: "Stationary warrior caught in a surprise attack by an approaching monster, then striking back" },
      "clip-ambush": { duration: "7.13s", caption: "Ambush triggering mid-walk and transitioning into combat" },
      "clip-battle": { duration: "7.53s", caption: "Full battle from opening turn through victory and floor loot drop" }
    }
  };
})();
