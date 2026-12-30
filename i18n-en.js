(function () {
  "use strict";

  window.REVIEW_I18N_EN = {
    title: "Roguelike Game Review v0.6.0",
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
        h2: "v0.6.0 Overview & Controls",
        leads: [
          "A dark roguelike set in a Goblin Den stage. In v0.6.0, items are no longer picked up automatically—approach an object and press the interact key to open nearby items or a 3×4 chest alongside your 2×4 bag, then drag items into place. Floor 1.5 platforms doubled to 40 tiles, the opposite floor dims out smoothly, floor labels were removed, short notices now float without boxes, and the warrior was redrawn in muted, realistic tones. (Screenshots show the in-game Korean UI.)"
        ],
        cards: [
          ["Controls", "Move with Arrow keys or WASD, press E to inspect nearby items, chests, or fallen gear, and press B to open your bag. Drag with the mouse or use the keyboard to arrange items. Choose battle actions with number keys or clicks."],
          ["Manual Pickup & Sorting", "Glints, chests, monster drops, and fallen gear all open the pickup screen when you press interact nearby. Items in your bag do not shift out of the way automatically, so you rearrange them to fit larger gear."],
          ["Movement & Ambush", "You walk at 4 tiles per second. In regular maps, every step has a 2% chance to trigger an ambush (up to 5 per stage), including steps on stairs and floor 1.5."]
        ]
      },
      map: {
        h2: "Stage Layout & Map",
        leads: [
          "Each stage is a 4×3 grid holding 7 to 9 connected maps. The start map is fixed at the bottom-left (0,2) and the final boss map at the top-right (3,0). The mid-boss map spawns with equal probability on one of the 8 cells not adjacent to the start map.",
          "The stage map reveals the final boss and mid-boss maps from the start and marks blocked ways discovered in visited maps as broken paths. Regular map numbers, monsters, and death locations remain hidden."
        ],
        tableHead: ["Rule", "v0.6.0 Value"],
        tableRows: [
          ["Stage grid", "4 wide × 3 tall"],
          ["Maps per stage", "7–9 maps"],
          ["Fixed maps", "Start at bottom-left (0,2) · Final boss at top-right (3,0)"],
          ["Mid-boss placement", "Uniform random among 8 cells not adjacent to start"],
          ["Forced mid-boss rate", "Approx. 52% of stages require passing the mid-boss to reach the final boss"],
          ["Floor 1.5 maps", "4 of 17 regular maps (6, 10, 14, 18), all 40 tiles; at least 1 per stage"],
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
          "1 start map, 1 mid-boss map, 1 final boss map, and 17 regular maps (IDs 1–20). Every map is 17×11 tiles with no duplicates or mirrored copies. Regular maps 6, 10, 14, and 18 include a 40-tile floor 1.5 platform.",
          "Wide overview captured by centering the camera and hiding the HUD so the full 17×11 layout is visible. Monsters, items, and floor 1.5 occlusion are untouched.",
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
          "Regular maps block 8 to 12 tiles on floor 1 (stairs included), plus 1 to 2 separate obstacles up on floor 1.5. Pillars, boulders, and iron bars block movement, while floor props like bones and debris are walkable. Monsters can walk over dropped items and only avoid standing on chest tiles."
        ]
      },
      "floor-15": {
        h2: "Floor 1.5",
        leads: [
          "Four of the 17 regular maps (6, 10, 14, and 18) feature a 40-tile elevated platform reached by stairs. At least one appears in every stage, even when a carried-over death map takes a slot. The old floating floor labels were removed."
        ],
        cards: [
          ["Layout & Obstacles", "All four platforms span 40 tiles (8×5 in maps 6 and 10; 4×10 bridges in maps 14 and 18), hold 1–2 obstacles, and connect via 3 stair tiles. You can walk underneath supported spans."],
          ["Sight Between Floors", "From floor 1, floor 1.5 shows only its dim floor and obstacles—monsters, chests, and items stay hidden. Up on floor 1.5, floor 1 darkens heavily so monsters and items below appear only as faint silhouettes. Visibility transitions smoothly on each stair step, and the platform fades when walking beneath it."],
          ["Monsters & Chests", "Floor 1.5 always holds 1–2 monsters (equal odds) and 1 guaranteed chest. No other chest spawns on floor 1 of these maps, and glints appear only on floor 1 tiles not hidden by the platform. Total monsters stay capped at 5."],
          ["Movement, Combat & Death", "Monsters never cross between floor 1 and floor 1.5, and contact, chases, and surprise attacks only happen on the same level. While on stairs, you cannot be chased, attacked, or pick up items. Dying on floor 1.5 still drops your gear at the map's floor 1 death tile (9,6)."]
        ]
      },
      warrior: {
        h2: "Warrior Before & After",
        leads: [
          "The warrior and equipment sprites were desaturated with a tighter palette for worn iron, aged leather, and faded cloth across exploration, combat hands, dropped gear, and the victory screen—while remaining legible against the dark dungeon."
        ],
        pairs: [
          ["Before · v0.5.0 exploration (Staged: v0.5.0 screenshot)", "Before: warrior in v0.5.0 exploration", "After · v0.6.0 exploration", "After: warrior in v0.6.0 exploration"],
          ["Before · v0.5.0 combat hands & gear (Staged: v0.5.0 screenshot)", "Before: warrior hands and gear in v0.5.0 combat", "After · v0.6.0 combat hands & gear", "After: warrior hands and gear in v0.6.0 combat"],
          ["Before · v0.5.0 fallen gear (Staged: v0.5.0 screenshot)", "Before: fallen gear in v0.5.0", "After · v0.6.0 fallen gear", "After: fallen gear in v0.6.0"],
          ["Before · v0.5.0 clear screen (Staged: v0.5.0 screenshot)", "Before: warrior on v0.5.0 clear screen", "After · v0.6.0 clear screen", "After: warrior on v0.6.0 clear screen"]
        ]
      },
      notices: {
        h2: "Floating Status Notices",
        leads: [
          "Short status messages during exploration and combat now appear as small outlined text without a background box and fade out smoothly, so they never obscure the warrior, monsters, or blocked passages."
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
          "Drag items inside your bag to clear room for larger weapons or shields—potions no longer scoot aside automatically. Valid drop slots highlight green, invalid ones highlight red, and mismatched drops snap back to their original spot."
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
          "If either the warrior or a monster stands still for at least 1 second on the same floor and the other walks into them, the approaching side opens combat with a free basic hit (20% chance for a 1.3× weak-point hit). Surprise attacks cannot deal a lethal blow, and never trigger against bosses or on stairs."
        ]
      },
      ambush: {
        h2: "Ambush While Moving",
        leads: [
          "Each step in a regular map has a 2% chance to trigger an ambush, capped at 5 per stage, including steps on stairs and floor 1.5. Entering a map and colliding with a monster do not count, and the first 10 steps after map entry or battle are safe. Winning an ambush on stairs drops loot on the floor 1 tile at the foot of the stairs."
        ]
      },
      battle: {
        h2: "Combat Rules & Actions",
        leads: [
          "Both sides pick an action, then resolve simultaneously: Full Guard and items act before attacks, and ties break by agility. Aiming for a weak point deals 1.3× damage and reduces remaining hits to break by 1, but misses deal no damage. Strong Attack strikes immediately for 2× damage and spends next turn's attack. All combat UI now uses consistent break terminology."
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
          ["Goblin Archer", "HP 36 · ATK 18 · DEF 0 · AGI 12", "Fast ranged attacker firing arrows."]
        ]
      },
      bosses: {
        h2: "Bosses, Traces & Locked Doors",
        leads: [
          "Entering the mid-boss map locks the exits until the boss is defeated. Adjacent maps connected by open paths display combat traces at (5,5) and (11,5)—clear of floor 1.5 platforms—hinting at the boss's moves. Blocked ways never generate traces."
        ],
        cards: [
          ["Hobgoblin · Mid-Boss", "HP 100 · ATK 22 · DEF 0 · AGI 3. Attacks twice (the second is a Strong Attack), then rests for two turns."],
          ["Goblin Rider · Mid-Boss", "HP 82 · ATK 18 · DEF 0 · AGI 8. Alternates bow shots and double melee strikes."],
          ["Fallen Goblin Swordsman · Final Boss", "HP 280 · ATK 22 · DEF 2 · AGI 7. Mixes normal attacks, Strong Attacks, and intentional passes."]
        ]
      },
      poison: {
        h2: "Poison",
        leads: [
          "Poison persists after combat until cured with an antidote. It deals 2 damage at the end of each combat turn and 1 damage every 5 steps while exploring, ignoring defense and shield. Exploration poison never drops HP below 1."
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
          "A floor glint spawns in 40% of regular maps (only on uncovered floor 1 tiles in floor 1.5 maps), yielding a Potion (70%) or Antidote (30%). Interact nearby to drag it into your bag; anything left behind remains on the floor."
        ]
      },
      drops: {
        h2: "Monster Drops",
        leads: [
          "Regular monsters have a 65% chance to drop a consumable on the battle tile. Loot no longer enters your bag automatically—interact with the glint after combat to pick it up. Only the final boss drops a weapon."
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
          "You start with 2 Potions (restore 30 HP) and 1 Antidote (cures poison). Use them directly from your bag; using an item in combat costs 1 turn."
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
        h2: "Difficulty Metrics",
        leads: [
          "First-run benchmark across 20,000 fresh seeds using manual pickup and bag sorting, with unchanged monster stats (±0.6 margin)."
        ],
        metrics: [
          ["81.3%", "Avoiding regular monsters"],
          ["70.6%", "Fighting all regular monsters"],
          ["1.20 / 1.16", "Avg. ambushes per run (avoid / fight)"],
          ["190 / 275", "Avg. steps per run (avoid / fight)"],
          ["2.66", "Avg. chests opened per run"],
          ["~52%", "Stages requiring the mid-boss"]
        ]
      },
      updates: {
        h2: "Updates",
        bullets: [
          "Replaced auto-pickup with manual interaction (E): glints, chests (3×4), monster drops, and fallen gear open side by side with your 2×4 bag for drag-and-drop sorting.",
          "Removed automatic potion shifting in the bag; you can now rearrange items manually, drop items on the floor, or store items inside chests.",
          "Doubled floor 1.5 platforms to 40 tiles (8×5 in maps 6 & 10; 4×10 in maps 14 & 18) with 1–2 obstacles each, and moved boss traces to (5,5) and (11,5) so platforms never hide them.",
          "Added two-way dimming between floor 1 and floor 1.5 and removed floating floor-number labels.",
          "Changed short exploration and combat notices to boxless fading text, and unified combat break terminology.",
          "Redrawn warrior and equipment art in darker, lower-saturation realistic tones.",
          "Updated 20,000-seed first-run clear rates (±0.6): 81.3% avoiding regular monsters, 70.6% fighting all."
        ]
      }
    },
    captions: {
      "stage-start-1": "Start map HUD and 4×3 stage map (start bottom-left, final boss top-right)",
      "map-01": "17×11 start map with the darker, desaturated warrior sprite",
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
      "upper-battle-1-approach": "Approaching a monster on floor 1.5 (map 14)",
      "upper-battle-2-menu": "Combat action menu triggered on floor 1.5",
      "upper-battle-3-hit": "Landing a sword attack in a floor 1.5 battle",
      "gate-1-locked": "Locked door status shown as brief boxless text on entering the mid-boss map",
      "gate-2-open": "Door unlocked notice after defeating the mid-boss",
      "notice-trace-again": "Re-approaching a discovered boss trace shows the hint as brief floating text",
      "death-5-nothing-left": "Interacting with shattered gear shows a brief notice before clearing the spot",
      "pick-prompt-1-before": "Before interacting: standing near a glint only displays the small 'Inspect (E)' prompt",
      "pick-prompt-2-after": "Immediately after pressing interact: Nearby Items and Bag open side by side",
      "pick-near-bag": "Nearby Items grid displayed alongside the 2×4 bag",
      "pick-room-1-before": "Making space 1: potions occupy both columns, leaving no 1×4 slot for the sword (Staged: cursor drawn in)",
      "pick-room-2-potion": "Making space 2: dragging the antidote from the right column to the left (Staged: cursor drawn in)",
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
      "action-20-raid-player": "Surprise attack: warrior approaches a stationary Goblin Fighter and strikes first",
      "action-21-raid-monster": "Surprised: a Goblin Fighter walks into the stationary warrior and hits first",
      "ambush-1": "Screen darkens mid-walk as an ambush triggers",
      "ambush-2": "Goblin Rogue lunges out with the 'Ambush!' alert",
      "ambush-3": "Torches flare back up as both sides take combat stances",
      "ambush-4": "Choosing an action right after an ambush",
      "ambush-5": "Taking a hit from the ambushing Goblin Rogue",
      "action-01-sword": "Basic sword attack",
      "action-02-strong": "Strong Attack dealing 2× attack power",
      "action-03-aim-menu": "Choosing between normal attack and Aim Weak Point with hit chance shown",
      "action-04-aim-hit": "Weak-point hit dealing 1.3× damage",
      "action-05-aim-miss": "Missed weak-point attempt dealing no damage",
      "action-06-break": "Landing the required weak-point hits triggers Break",
      "action-07-broken-rest": "Broken enemy loses its turn",
      "action-08-broken-double-damage": "Strong Attack on a broken enemy: guaranteed weak-point hit for 2× break damage",
      "action-09-double-player": "Warrior triggers a double action",
      "action-10-double-enemy": "Enemy triggers a double action",
      "action-11-bash": "Shield Bash dealing half attack power",
      "action-12-bash-reduced": "Shield Bash halves incoming attack damage on that turn",
      "action-13-guard": "Full Guard (3 uses per run)",
      "action-14-guard-blocked": "Full Guard blocks incoming attack damage completely",
      "action-15-potion-bag": "Opening the bag in combat to select a Potion",
      "action-16-potion-drink": "Drinking a Potion",
      "action-17-potion-healed": "Restoring 30 HP",
      "action-18-pass-menu": "Turn after Strong Attack: only Pass, Full Guard, or Bag are available",
      "action-19-pass": "Passing the turn to catch breath",
      "battle-normal-2-aim": "Weak-point success chance displayed in a regular battle",
      "battle-normal-3-miss": "Missed weak-point attack in a regular battle",
      "battle-normal-4-enemy-hit": "Taking a melee hit from a Goblin Fighter",
      "battle-normal-1-menu": "Battle against a Goblin Fighter",
      "battle-normal-5-rogue": "Battle against a Goblin Rogue",
      "battle-normal-7-archer": "Arrow shot from a Goblin Archer",
      "battle-midboss-hobgoblin-1-menu": "Opening turn against the Hobgoblin mid-boss",
      "battle-midboss-hobgoblin-2-hit": "Sword attack hitting the Hobgoblin",
      "battle-midboss-hobgoblin-3-enemy-hit": "Hobgoblin's heavy hammer strike",
      "battle-midboss-rider-1-menu": "Opening turn against the Goblin Rider mid-boss",
      "battle-midboss-rider-2-bow": "Goblin Rider's bow shot",
      "battle-midboss-rider-3-melee": "Goblin Rider's double melee strike",
      "battle-finalboss-1-menu": "Opening turn against the Fallen Goblin Swordsman",
      "battle-finalboss-2-hit": "Sword attack hitting the Fallen Goblin Swordsman",
      "battle-finalboss-3-strong": "Fallen Goblin Swordsman's Strong Attack",
      "trace-hobgoblin": "Combat trace hinting at the Hobgoblin in an adjacent map",
      "trace-rider": "Combat trace hinting at the Goblin Rider in an adjacent map",
      "trace-final-boss": "Combat trace hinting at the final boss in an adjacent map",
      "poison-explore": "Exploration poison: -1 HP every 5 steps",
      "poison-battle": "Combat poison: 2 damage at turn end",
      "battle-normal-6-poison": "Poisoned by a Goblin Rogue's venomous dagger",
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
      "drop-1-battle": "Victory notice stating loot dropped on the floor instead of entering the bag",
      "drop-2-explore": "Back on the map, the dropped consumable glints with an interact prompt",
      "drop-3-near": "Pressing interact displays the dropped Potion in Nearby Items",
      "bag-1-start": "Starting bag: 2 Potions and 1 Antidote",
      "bag-2-found-sword": "Selecting a Soldier's Sword shows a stat comparison with equipped gear",
      "bag-3-worn-sword": "After equipping the Soldier's Sword, the old sword swaps into that slot",
      "bag-4-found-shield": "Selecting an Iron Shield with stat comparison",
      "bag-5-worn-shield": "After equipping the Iron Shield",
      "relic": "Mid-boss reward: stat growth and Charm of Warding relic",
      "death-1-screen": "Death screen displaying only the Restart button",
      "death-2-sword-intact": "Next run: sword remains intact while the Wooden Shield shattered into fragments",
      "death-3-sword-recovered": "Dragging the recovered sword into the bag (Staged: cursor drawn in)",
      "death-4-both-broken": "Dying with starter gear leaves only shattered fragments",
      "death-6-both-intact": "Both uncommon sword and shield dropped intact on the death tile",
      "death-7-both-recovered": "Equipping the recovered sword and dropping the old one to make room for the shield (Staged: cursor drawn in)",
      "clear": "Clear screen after defeating the Fallen Goblin Swordsman"
    },
    videos: {
      "clip-stairs": { duration: "9.00s", caption: "Map 10: climbing the stairs step by step onto floor 1.5, exploring above, and descending as visibility shifts" },
      "clip-below": { duration: "5.20s", caption: "Map 6: walking beneath the floor 1.5 platform as the upper deck fades" },
      "clip-upper-battle": { duration: "5.27s", caption: "Map 14: engaging a Goblin Archer up on floor 1.5" },
      "clip-pick-glint": { duration: "6.20s", caption: "Approaching a glint, opening Nearby Items, dragging the Potion into the bag, and closing (Staged: cursor drawn in)" },
      "clip-chest-room": { duration: "8.67s", caption: "Opening a chest, moving an Antidote to clear a vertical column, and dragging in a Steel Sword (Staged: cursor drawn in)" },
      "clip-walk": { duration: "11.80s", caption: "Walking across the start map and exiting north into the next map with camera follow" },
      "clip-chase": { duration: "6.60s", caption: "Chaser Goblin Fighter routing around obstacles to engage the warrior" },
      "clip-raid-player": { duration: "8.73s", caption: "Warrior sneaking up on a stationary Goblin Fighter for a surprise attack, followed by combat" },
      "clip-raid-monster": { duration: "5.20s", caption: "Stationary warrior caught in a surprise attack by an approaching Goblin Fighter" },
      "clip-ambush": { duration: "6.93s", caption: "Ambush triggering mid-walk with a Goblin Fighter" },
      "clip-battle": { duration: "11.00s", caption: "Full battle against a Goblin Rogue through victory and floor loot drop" }
    }
  };
})();
