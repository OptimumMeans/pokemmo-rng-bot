// All the pools the RNG draws from, catered to Pokémon Platinum (Sinnoh).
// Tweak these freely to change your challenges.

// Note: NO Fairy type — it didn't exist until Gen 6. Platinum is Gen 4.
const TYPES = [
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice', 'Fighting', 'Poison',
  'Ground', 'Flying', 'Psychic', 'Bug', 'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel'
];

const NATURES = [
  'Hardy', 'Lonely', 'Brave', 'Adamant', 'Naughty', 'Bold', 'Docile', 'Relaxed',
  'Impish', 'Lax', 'Timid', 'Hasty', 'Serious', 'Jolly', 'Naive', 'Modest',
  'Mild', 'Quiet', 'Bashful', 'Rash', 'Calm', 'Gentle', 'Sassy', 'Careful', 'Quirky'
];

// Sinnoh wild-encounter locations in Platinum, WEIGHTED so early-game spots
// come up more often than post-game ones. weight is relative — tweak freely.
// (3 = early, 2 = mid, 1 = late/post-game)
const AREAS = [
  { name: 'Route 201', weight: 3 }, { name: 'Route 202', weight: 3 },
  { name: 'Route 203', weight: 3 }, { name: 'Route 204', weight: 3 },
  { name: 'Oreburgh Gate', weight: 3 }, { name: 'Oreburgh Mine', weight: 3 },
  { name: 'Ravaged Path', weight: 3 }, { name: 'Route 205', weight: 3 },
  { name: 'Valley Windworks', weight: 3 }, { name: 'Floaroma Meadow', weight: 3 },
  { name: 'Eterna Forest', weight: 3 }, { name: 'Old Chateau', weight: 3 },
  { name: 'Route 206', weight: 2 }, { name: 'Wayward Cave', weight: 2 },
  { name: 'Route 207', weight: 2 }, { name: 'Route 208', weight: 2 },
  { name: 'Mt. Coronet', weight: 2 }, { name: 'Route 209', weight: 2 },
  { name: 'Lost Tower', weight: 2 }, { name: 'Solaceon Ruins', weight: 2 },
  { name: 'Route 210', weight: 2 }, { name: 'Route 211', weight: 2 },
  { name: 'Route 215', weight: 2 }, { name: 'Great Marsh', weight: 2 },
  { name: 'Trophy Garden', weight: 2 }, { name: 'Maniac Tunnel', weight: 2 },
  { name: 'Route 212', weight: 2 }, { name: 'Route 213', weight: 2 },
  { name: 'Route 214', weight: 2 }, { name: 'Fuego Ironworks', weight: 2 },
  { name: 'Route 218', weight: 2 }, { name: 'Iron Island', weight: 2 },
  { name: 'Lake Verity', weight: 2 }, { name: 'Lake Valor', weight: 2 },
  { name: 'Route 216', weight: 1 }, { name: 'Route 217', weight: 1 },
  { name: 'Lake Acuity', weight: 1 }, { name: 'Route 219', weight: 1 },
  { name: 'Route 221', weight: 1 }, { name: 'Route 222', weight: 1 },
  { name: 'Victory Road', weight: 1 }, { name: 'Route 224', weight: 1 },
  { name: 'Route 225', weight: 1 }, { name: 'Route 226', weight: 1 },
  { name: 'Route 227', weight: 1 }, { name: 'Route 228', weight: 1 },
  { name: 'Route 229', weight: 1 }, { name: 'Route 230', weight: 1 },
  { name: 'Stark Mountain', weight: 1 }, { name: 'Sendoff Spring', weight: 1 },
  { name: 'Turnback Cave', weight: 1 }
];

const STARTERS = ['Turtwig', 'Chimchar', 'Piplup'];

// Poké Balls available in Platinum.
const BALLS = [
  'Poké Ball', 'Great Ball', 'Ultra Ball', 'Nest Ball', 'Net Ball',
  'Dusk Ball', 'Quick Ball', 'Timer Ball', 'Repeat Ball', 'Premier Ball'
];

// Silly nicknames the caught Pokémon must wear. Add your own / chat's favorites.
const NICKNAMES = [
  'Sir Derp', 'Noodle', 'Chonky', 'Pixel', 'Goblin', 'Biscuit', 'Doomslug',
  'Sparky', 'Tiny', 'Beefcake', 'Gizmo', 'Waffles', 'Pickle', 'Smol',
  'Captain', 'Nugget', 'Zoinks', 'Mothman', 'Lil Guy', 'BigChungus'
];

// Sinnoh gym leaders, in order, with city + type.
const GYMS = [
  'Roark — Oreburgh (Rock)', 'Gardenia — Eterna (Grass)',
  'Maylene — Veilstone (Fighting)', 'Crasher Wake — Pastoria (Water)',
  'Fantina — Hearthome (Ghost)', 'Byron — Canalave (Steel)',
  'Candice — Snowpoint (Ice)', 'Volkner — Sunyshore (Electric)'
];

// Building blocks for !nuzlocke — one rule pulled from each category.
const NUZLOCKE_RULES = {
  encounter: [
    'first encounter per area only',
    'first encounter + dupes clause',
    'first encounter, no dupes clause (brutal)'
  ],
  faint: [
    'faint = release (hardcore)',
    'faint = permanent box',
    'faint = benched until the next badge'
  ],
  battle: ['Set battle mode', 'Shift battle mode allowed'],
  extra: [
    'nickname every Pokémon',
    'no items in battle',
    'no healing items in battle',
    'no legendaries',
    'level cap at each gym leader',
    'no duplicate types on the team',
    'no using the same type as your starter'
  ]
};

// Wild Pokémon catchable per Sinnoh location in Platinum (all methods combined:
// grass, surf, fishing, swarms, Radar, etc.). Pulled from Bulbapedia Platinum
// columns. Static legendaries excluded. Edit freely to match how you play.
const AREA_POKEMON = {
  "Route 201": ["Bidoof", "Doduo", "Kricketot", "Starly"],
  "Route 202": ["Bidoof", "Kricketot", "Shinx", "Starly", "Zigzagoon"],
  "Route 203": ["Abra", "Bidoof", "Cubone", "Goldeen", "Golduck", "Gyarados", "Kricketot", "Magikarp", "Psyduck", "Seaking", "Shinx", "Starly", "Zubat"],
  "Route 204": ["Bidoof", "Budew", "Goldeen", "Golduck", "Gyarados", "Kricketot", "Magikarp", "Psyduck", "Seaking", "Shinx", "Starly", "Wurmple", "Zubat"],
  "Oreburgh Gate": ["Barboach", "Geodude", "Golbat", "Golduck", "Gyarados", "Magikarp", "Psyduck", "Whiscash", "Zubat"],
  "Oreburgh Mine": ["Geodude", "Onix", "Zubat"],
  "Ravaged Path": ["Barboach", "Geodude", "Golbat", "Golduck", "Gyarados", "Magikarp", "Psyduck", "Whiscash", "Zubat"],
  "Route 205": ["Barboach", "Beautifly", "Bidoof", "Budew", "Buizel", "Cascoon", "Dustox", "Finneon", "Gastrodon", "Golduck", "Gyarados", "Hoothoot", "Kricketot", "Lumineon", "Magikarp", "Pachirisu", "Psyduck", "Shellder", "Shellos", "Silcoon", "Tentacool", "Tentacruel", "Whiscash", "Wurmple"],
  "Valley Windworks": ["Aipom", "Bidoof", "Buizel", "Burmy", "Cascoon", "Cherubi", "Combee", "Electrike", "Finneon", "Gastrodon", "Gyarados", "Heracross", "Lumineon", "Magikarp", "Pachirisu", "Pelipper", "Shellder", "Shellos", "Shinx", "Silcoon", "Tentacool", "Tentacruel", "Wingull", "Wurmple"],
  "Floaroma Meadow": ["Aipom", "Burmy", "Cascoon", "Cherubi", "Combee", "Heracross", "Silcoon", "Wurmple"],
  "Eterna Forest": ["Aipom", "Beautifly", "Bidoof", "Budew", "Buneary", "Burmy", "Cascoon", "Cherubi", "Combee", "Dustox", "Gastly", "Heracross", "Hoothoot", "Kricketot", "Misdreavus", "Murkrow", "Silcoon", "Slakoth", "Wurmple"],
  "Old Chateau": ["Gastly"],
  "Route 206": ["Aipom", "Bronzor", "Burmy", "Cascoon", "Cherubi", "Combee", "Geodude", "Gligar", "Heracross", "Kricketot", "Kricketune", "Larvitar", "Machop", "Ponyta", "Silcoon", "Stunky", "Wurmple", "Zubat"],
  "Wayward Cave": ["Bronzor", "Geodude", "Gible", "Onix", "Zubat"],
  "Route 207": ["Aipom", "Burmy", "Cascoon", "Cherubi", "Combee", "Geodude", "Heracross", "Kricketot", "Machop", "Phanpy", "Ponyta", "Silcoon", "Wurmple", "Zubat"],
  "Route 208": ["Aipom", "Barboach", "Bibarel", "Bidoof", "Budew", "Burmy", "Cascoon", "Cherubi", "Combee", "Dunsparce", "Golduck", "Goldeen", "Gyarados", "Heracross", "Machop", "Magikarp", "Meditite", "Psyduck", "Roselia", "Seaking", "Silcoon", "Whiscash", "Wurmple", "Zubat"],
  "Mt. Coronet": ["Barboach", "Bronzong", "Bronzor", "Chingling", "Clefairy", "Cleffa", "Feebas", "Geodude", "Golbat", "Graveler", "Gyarados", "Machoke", "Machop", "Magikarp", "Magneton", "Magnezone", "Medicham", "Meditite", "Nosepass", "Onix", "Rhyhorn", "Steelix", "Whiscash", "Zubat"],
  "Route 209": ["Bibarel", "Bonsly", "Chansey", "Duskull", "Gastly", "Goldeen", "Golduck", "Gyarados", "Kirlia", "Magikarp", "Mime Jr.", "Miltank", "Psyduck", "Ralts", "Roselia", "Seaking", "Snubbull", "Starly", "Staravia", "Tauros", "Zubat"],
  "Lost Tower": ["Duskull", "Gastly", "Golbat", "Misdreavus", "Murkrow", "Zubat"],
  "Solaceon Ruins": ["Unown"],
  "Route 210": ["Bagon", "Barboach", "Bibarel", "Chansey", "Geodude", "Golduck", "Gyarados", "Hoothoot", "Kecleon", "Kricketune", "Machoke", "Machop", "Magikarp", "Meditite", "Miltank", "Noctowl", "Pineco", "Ponyta", "Psyduck", "Roselia", "Scyther", "Staravia", "Swablu", "Tauros", "Whiscash"],
  "Route 211": ["Bidoof", "Bronzor", "Chingling", "Geodude", "Graveler", "Hoothoot", "Machoke", "Machop", "Meditite", "Noctowl", "Ponyta", "Swablu", "Tyrogue", "Zubat"],
  "Route 215": ["Abra", "Drowzee", "Geodude", "Kadabra", "Kricketune", "Lickitung", "Marill", "Ponyta", "Scyther", "Staravia"],
  "Great Marsh": ["Azurill", "Barboach", "Bibarel", "Bidoof", "Budew", "Carnivine", "Carvanha", "Croagunk", "Drapion", "Exeggcute", "Gulpin", "Gyarados", "Hoothoot", "Kangaskhan", "Kecleon", "Magikarp", "Marill", "Noctowl", "Paras", "Psyduck", "Quagsire", "Roselia", "Shroomish", "Skorupi", "Starly", "Tangela", "Toxicroak", "Tropius", "Whiscash", "Wooper", "Yanma"],
  "Trophy Garden": ["Azurill", "Bonsly", "Castform", "Chansey", "Clefairy", "Cleffa", "Ditto", "Eevee", "Happiny", "Igglybuff", "Jigglypuff", "Kricketune", "Marill", "Meowth", "Mime Jr.", "Minun", "Pichu", "Pikachu", "Plusle", "Porygon", "Roselia", "Staravia"],
  "Maniac Tunnel": ["Geodude", "Hippopotas"],
  "Route 212": ["Barboach", "Bibarel", "Budew", "Buizel", "Croagunk", "Ekans", "Gastrodon", "Golduck", "Grimer", "Gyarados", "Kirlia", "Kricketune", "Lombre", "Lotad", "Magikarp", "Marill", "Octillery", "Psyduck", "Quagsire", "Ralts", "Remoraid", "Roselia", "Shellos", "Staravia", "Tentacool", "Tentacruel", "Whiscash", "Wooper"],
  "Route 213": ["Absol", "Buizel", "Chatot", "Floatzel", "Gastrodon", "Gyarados", "Magikarp", "Octillery", "Pelipper", "Remoraid", "Sharpedo", "Shellos", "Swellow", "Tentacool", "Tentacruel", "Wingull"],
  "Route 214": ["Geodude", "Goldeen", "Golduck", "Graveler", "Gyarados", "Houndoom", "Houndour", "Kricketune", "Magikarp", "Mightyena", "Ponyta", "Poochyena", "Psyduck", "Rhyhorn", "Seaking", "Spoink", "Sudowoodo", "Zubat"],
  "Fuego Ironworks": ["Aron", "Finneon", "Floatzel", "Gastrodon", "Gyarados", "Hoppip", "Lumineon", "Magikarp", "Magmar", "Magnemite", "Pelipper", "Shellder", "Shellos", "Skiploom", "Tentacool", "Tentacruel", "Wingull"],
  "Route 218": ["Chatot", "Ditto", "Finneon", "Floatzel", "Gastrodon", "Gyarados", "Lumineon", "Magikarp", "Mr. Mime", "Pelipper", "Shellos", "Tentacool", "Tentacruel", "Voltorb", "Wingull"],
  "Iron Island": ["Finneon", "Geodude", "Golbat", "Graveler", "Gyarados", "Lumineon", "Magikarp", "Mawile", "Onix", "Pelipper", "Qwilfish", "Sableye", "Steelix", "Tentacool", "Tentacruel", "Wingull", "Zubat"],
  "Lake Verity": ["Bidoof", "Goldeen", "Golduck", "Gyarados", "Magikarp", "Psyduck", "Seaking", "Starly", "Surskit"],
  "Lake Valor": ["Bibarel", "Goldeen", "Golduck", "Gyarados", "Lickitung", "Magikarp", "Psyduck", "Seaking", "Staravia"],
  "Lake Acuity": ["Bibarel", "Goldeen", "Golduck", "Gyarados", "Magikarp", "Psyduck", "Seaking", "Smoochum", "Sneasel", "Snorunt", "Snover"],
  "Route 216": ["Delibird", "Graveler", "Meditite", "Sneasel", "Snover", "Zubat"],
  "Route 217": ["Delibird", "Sneasel", "Snorunt", "Snover", "Swinub"],
  "Route 219": ["Clamperl", "Finneon", "Gyarados", "Lumineon", "Magikarp", "Pelipper", "Tentacool", "Tentacruel", "Wingull"],
  "Route 221": ["Clamperl", "Farfetch'd", "Finneon", "Floatzel", "Girafarig", "Gyarados", "Lumineon", "Magikarp", "Pelipper", "Roselia", "Sudowoodo", "Tentacool", "Tentacruel", "Wingull"],
  "Route 222": ["Chatot", "Electabuzz", "Floatzel", "Gastrodon", "Glameow", "Gyarados", "Luxio", "Magikarp", "Magnemite", "Magneton", "Mr. Mime", "Octillery", "Pelipper", "Purugly", "Remoraid", "Sharpedo", "Skitty", "Tentacool", "Tentacruel", "Wingull"],
  "Victory Road": ["Floatzel", "Gabite", "Golbat", "Graveler", "Gyarados", "Machoke", "Magikarp", "Medicham", "Onix", "Rhydon", "Rhyhorn", "Steelix"],
  "Route 224": ["Beautifly", "Bellsprout", "Chatot", "Dusclops", "Duskull", "Dustox", "Floatzel", "Gastrodon", "Gloom", "Gyarados", "Luvdisc", "Magikarp", "Natu", "Octillery", "Oddish", "Pelipper", "Remoraid", "Roselia", "Tentacruel", "Weepinbell"],
  "Route 225": ["Banette", "Barboach", "Fearow", "Golduck", "Graveler", "Gyarados", "Machoke", "Magikarp", "Makuhita", "Mankey", "Poliwag", "Poliwhirl", "Primeape", "Psyduck", "Raticate", "Rattata", "Roselia", "Spearow", "Whiscash"],
  "Route 226": ["Banette", "Dewgong", "Fearow", "Golduck", "Graveler", "Gyarados", "Horsea", "Krabby", "Machoke", "Magikarp", "Mankey", "Pelipper", "Primeape", "Raticate", "Rattata", "Relicanth", "Seadra", "Sealeo", "Seel", "Spearow", "Spheal", "Tentacruel", "Wingull"],
  "Route 227": ["Banette", "Barboach", "Camerupt", "Fearow", "Golbat", "Graveler", "Gyarados", "Magikarp", "Numel", "Poliwag", "Poliwhirl", "Rhydon", "Rhyhorn", "Skarmory", "Spinda", "Torkoal", "Weezing", "Whiscash"],
  "Route 228": ["Barboach", "Beldum", "Cacnea", "Cacturne", "Diglett", "Dugtrio", "Gyarados", "Hippowdon", "Magikarp", "Poliwag", "Poliwhirl", "Rhydon", "Sandslash", "Trapinch", "Vibrava", "Whiscash"],
  "Route 229": ["Ariados", "Beautifly", "Bellsprout", "Dustox", "Gloom", "Goldeen", "Gyarados", "Illumise", "Ledian", "Magikarp", "Masquerain", "Oddish", "Pelipper", "Pidgey", "Purugly", "Roselia", "Scyther", "Seaking", "Surskit", "Venomoth", "Venonat", "Volbeat", "Weepinbell", "Wingull"],
  "Route 230": ["Beautifly", "Bellsprout", "Corsola", "Dewgong", "Dustox", "Floatzel", "Gastrodon", "Gloom", "Golduck", "Gyarados", "Magikarp", "Octillery", "Oddish", "Pelipper", "Remoraid", "Roselia", "Sealeo", "Seel", "Spheal", "Tentacruel", "Togepi", "Wailmer", "Wailord", "Weepinbell", "Wingull"],
  "Stark Mountain": ["Banette", "Camerupt", "Fearow", "Geodude", "Golbat", "Graveler", "Koffing", "Machoke", "Magcargo", "Numel", "Onix", "Rhydon", "Rhyhorn", "Skarmory", "Slugma", "Weezing"],
  "Sendoff Spring": ["Bibarel", "Chimecho", "Chingling", "Dusclops", "Goldeen", "Golbat", "Golduck", "Graveler", "Gyarados", "Magikarp", "Seaking", "Staravia"],
  "Turnback Cave": ["Bronzong", "Bronzor", "Chimecho", "Chingling", "Dusclops", "Duskull", "Gastly", "Golbat", "Haunter"],
};

module.exports = {
  TYPES, NATURES, AREAS, AREA_POKEMON, STARTERS, BALLS, NICKNAMES, GYMS, NUZLOCKE_RULES
};
