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

module.exports = {
  TYPES, NATURES, AREAS, STARTERS, BALLS, NICKNAMES, GYMS, NUZLOCKE_RULES
};
