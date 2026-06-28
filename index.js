require('dotenv').config();
const fs = require('fs');
const path = require('path');
const tmi = require('tmi.js');
const {
  TYPES, NATURES, AREAS, AREA_POKEMON, STARTERS, BALLS, NICKNAMES, GYMS, NUZLOCKE_RULES
} = require('./data');

// --- helpers ---------------------------------------------------------------
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rint = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Weighted pick over [{ name, weight }].
function pickWeighted(items) {
  const total = items.reduce((s, i) => s + (i.weight || 1), 0);
  let n = Math.random() * total;
  return (items.find((i) => (n -= i.weight || 1) < 0) || items[items.length - 1]).name;
}

// A random Pokémon catchable at the given area (null if the area has none).
function speciesAt(area) {
  const list = AREA_POKEMON[area];
  return list && list.length ? pick(list) : null;
}

// Resolve a free-text area argument (e.g. "route 210") to a real area name.
function matchArea(query) {
  const q = query.toLowerCase();
  return AREAS.map((a) => a.name).find((n) => n.toLowerCase() === q)
    || AREAS.map((a) => a.name).find((n) => n.toLowerCase().includes(q));
}

// Append every roll to a log file so you have a record for the VOD / disputes.
const ROLL_LOG = path.join(__dirname, 'rolls.log');
function logRoll(user, text) {
  fs.appendFile(ROLL_LOG, `${new Date().toISOString()} <${user}> ${text}\n`, () => {});
}

// --- config ----------------------------------------------------------------
// Commands only mods / the broadcaster may use (run-defining rolls + raffle /
// prediction control). To let viewers use one, just delete it from this set.
const MOD_ONLY = new Set([
  'challenge', 'roll', 'nuzlocke', 'starter', 'levelcap', 'ban', 'gym',
  'raffle', 'draw', 'predict', 'reveal', 'drawchallenge'
]);

// High-frequency viewer commands that bypass the cooldown (so many viewers can
// fire them at once). Everything else is rate-limited for non-mods.
const NO_COOLDOWN = new Set(['yes', 'no', 'join', 'enter', 'suggest']);
const COOLDOWN_MS = 4000;

const isMod = (tags) =>
  Boolean(tags.mod) ||
  tags.badges?.broadcaster === '1' ||
  tags.username === (process.env.CHANNEL || '').toLowerCase();

// --- help text -------------------------------------------------------------
// group drives the grouped !help overview; long + example drive "!help <cmd>".
const COMMANDS = {
  challenge: { group: 'Rolls', mod: true, long: '!challenge — the main one: rolls a real catchable Pokémon, its Sinnoh area, AND the encounter number to catch on.', example: 'catch Bibarel at Route 210 — on encounter #8!' },
  wild: { group: 'Rolls', long: '!wild [area] — spins a Pokémon you can actually catch at a random area, or a specific one (e.g. "!wild route 210").', example: 'at Route 210, catch: Bibarel!' },
  nuzlocke: { group: 'Rolls', mod: true, long: '!nuzlocke — rolls a full random ruleset (encounter rule + faint rule + battle mode + a twist).', example: 'first encounter per area only | faint = release | Set mode | nickname every Pokémon' },
  starter: { group: 'Rolls', mod: true, long: '!starter — rolls one of the three Sinnoh starters (Turtwig, Chimchar, Piplup).', example: 'your starter is Chimchar!' },
  type: { group: 'Rolls', long: '!type — rolls a single random type you must catch.', example: 'must catch a Water-type Pokémon!' },
  area: { group: 'Rolls', long: '!area — rolls a random Sinnoh area to hunt in.', example: 'go catch at: Eterna Forest' },
  nature: { group: 'Rolls', long: '!nature — rolls a target nature to hunt for.', example: 'target nature: Adamant' },
  encounter: { group: 'Rolls', long: '!encounter — rolls which encounter number (1–10) you must catch on, no resets.', example: 'catch encounter #4 — no resets!' },
  ball: { group: 'Rolls', long: '!ball — rolls which Poké Ball you must use for the catch.', example: 'use a Dusk Ball for the catch!' },
  ban: { group: 'Rolls', mod: true, long: '!ban — bans a random type from your team for this segment.', example: 'BANNED this segment: Fire-type!' },
  levelcap: { group: 'Rolls', mod: true, long: '!levelcap — rolls a level cap your team must stay under until the next badge.', example: 'level cap: Lv. 32 until the next badge.' },
  gym: { group: 'Rolls', mod: true, long: '!gym — rolls which Sinnoh gym to challenge next.', example: 'next gym: Maylene — Veilstone (Fighting)' },
  rarity: { group: 'Rolls', long: '!rarity — rolls a weighted rarity tier (Common 50/Uncommon 30/Rare 15/Legendary 5).', example: 'rarity roll: Rare! 🔵' },
  shiny: { group: 'Rolls', long: '!shiny — 50/50 roll for whether a shiny is required this round.', example: 'SHINY HUNT: shiny required!' },
  nickname: { group: 'Rolls', long: '!nickname — rolls a silly nickname the caught Pokémon must wear.', example: 'nickname it: Doomslug' },
  dice: { group: 'Rolls', long: '!dice [n] — rolls a die. Defaults to d6; "!dice 20" rolls a d20.', example: 'rolled a 17 (d20)' },

  raffle: { group: 'Raffle', mod: true, long: '!raffle — (mods) opens a raffle. "!raffle close" locks entries so you can draw later.', example: '🎟️ A viewer raffle is OPEN! Type !join to enter.' },
  join: { group: 'Raffle', long: '!join — enters you into the active viewer raffle. Entry is silent (no spam).', example: '(you are entered!)' },
  entries: { group: 'Raffle', long: '!entries — shows how many people have joined the raffle.', example: '12 people have entered the raffle.' },
  draw: { group: 'Raffle', mod: true, long: '!draw — (mods) picks a random winner. Past winners are skipped until the next raffle.', example: '🎉 The winner is @SomeViewer!' },

  predict: { group: 'Predictions', mod: true, long: '!predict <question> — (mods) opens a yes/no prediction. Defaults to a shiny question.', example: '🔮 PREDICTION OPEN: will the catch be shiny? Vote !yes / !no' },
  yes: { group: 'Predictions', long: '!yes — votes YES on the open prediction.', example: '(vote counted)' },
  no: { group: 'Predictions', long: '!no — votes NO on the open prediction.', example: '(vote counted)' },
  reveal: { group: 'Predictions', mod: true, long: '!reveal <yes|no> — (mods) closes the prediction and announces who was right.', example: '🔮 Result: YES! 5 got it right.' },

  suggest: { group: 'Viewers', long: '!suggest <idea> — adds a challenge idea to the pool for the streamer to draw.', example: '(idea added!)' },
  drawchallenge: { group: 'Viewers', mod: true, long: '!drawchallenge — (mods) draws a random viewer-suggested challenge.', example: '🎯 Viewer challenge from @Name: catch a shiny Bidoof' },

  lastroll: { group: 'Info', long: '!lastroll — repeats the most recent !challenge / !nuzlocke roll.', example: '(repeats the last roll)' },
  help: { group: 'Info', long: '!help [command] — shows this menu, or details + an example for one command.', example: '(you are reading it!)' },
};

const GROUP_ORDER = ['Rolls', 'Raffle', 'Predictions', 'Viewers', 'Info'];
const GROUP_EMOJI = { Rolls: '🎲', Raffle: '🎟️', Predictions: '🔮', Viewers: '💡', Info: 'ℹ️' };

// Roll generators (so !lastroll can re-announce the exact same text).
function rollRarity() {
  const RARITY = [
    { tier: 'Common', emoji: '⚪', weight: 50 },
    { tier: 'Uncommon', emoji: '🟢', weight: 30 },
    { tier: 'Rare', emoji: '🔵', weight: 15 },
    { tier: 'Legendary', emoji: '🟡', weight: 5 },
  ];
  const total = RARITY.reduce((s, r) => s + r.weight, 0);
  let n = Math.random() * total;
  return RARITY.find((r) => (n -= r.weight) < 0) || RARITY[RARITY.length - 1];
}

// --- twitch client ---------------------------------------------------------
const client = new tmi.Client({
  options: { debug: true },
  connection: { reconnect: true, secure: true },
  identity: {
    username: process.env.BOT_USERNAME,
    password: process.env.BOT_OAUTH,
  },
  channels: [process.env.CHANNEL],
});

client.connect();
client.on('connected', (addr, port) => {
  console.log(`Bot connected to ${addr}:${port} — joining #${process.env.CHANNEL}`);
});
// Heartbeat so you can see it's alive during long unattended streams.
setInterval(
  () => console.log(`[heartbeat] alive — raffle:${raffleOpen} entrants:${entrants.size} predict:${predictOpen}`),
  5 * 60 * 1000
).unref?.();

// --- session state ---------------------------------------------------------
let lastRoll = null;                 // last !challenge / !nuzlocke text
const cooldowns = new Map();         // command -> last-used timestamp

let raffleOpen = false;
const entrants = new Set();
const pastWinners = new Set();

let predictOpen = false;
let predictLabel = '';
const votes = new Map();             // user -> 'yes' | 'no'

const suggestions = [];              // { user, text }

// Twitch has no in-message line breaks, so a multi-line reply = multiple
// messages. Stagger them so Twitch doesn't reject the burst as "too quickly".
function sayLines(channel, lines, gapMs = 450) {
  lines.forEach((line, i) => setTimeout(() => client.say(channel, line), i * gapMs));
}

// --- command handling ------------------------------------------------------
client.on('message', (channel, tags, message, self) => {
  if (self) return;
  const parts = message.trim().split(/\s+/);
  if (!parts[0].startsWith('!')) return;

  const name = parts[0].slice(1).toLowerCase();
  const args = parts.slice(1);
  const user = tags['display-name'] || tags.username;
  const mod = isMod(tags);
  const say = (m) => client.say(channel, m);
  const announce = (m) => { say(m); logRoll(user, m); };

  // Permission gate: non-mods can't fire run-defining commands (silent).
  if (MOD_ONLY.has(name) && !mod) return;

  // Cooldown gate: non-mods are rate-limited on everything except the
  // high-frequency viewer commands (silent drop).
  if (!mod && !NO_COOLDOWN.has(name)) {
    const now = Date.now();
    if (now - (cooldowns.get(name) || 0) < COOLDOWN_MS) return;
    cooldowns.set(name, now);
  }

  switch (name) {
    // --- Rolls ---
    case 'challenge':
    case 'roll': {
      const area = pickWeighted(AREAS);
      const mon = speciesAt(area);
      const target = mon ? `${mon}` : `a ${pick(TYPES)}-type`;
      lastRoll = `🎲 @${user} CHALLENGE: catch ${target} at ${area} — on encounter #${rint(1, 10)}!`;
      announce(lastRoll);
      break;
    }

    // The route spin: pick a Pokémon you can actually catch at an area.
    // "!wild" rolls a random area; "!wild route 210" spins a specific one.
    case 'wild':
    case 'catch': {
      if (args.length) {
        const area = matchArea(args.join(' '));
        if (!area) { say(`@${user} I don't know that area. Try !area for examples.`); break; }
        const mon = speciesAt(area);
        announce(mon ? `🎯 @${user} at ${area}, catch: ${mon}!` : `@${user} ${area} has no wild Pokémon.`);
      } else {
        const area = pickWeighted(AREAS);
        const mon = speciesAt(area);
        announce(`🎯 @${user} go catch ${mon} at ${area}!`);
      }
      break;
    }
    case 'nuzlocke': {
      const ruleset = [
        pick(NUZLOCKE_RULES.encounter),
        pick(NUZLOCKE_RULES.faint),
        pick(NUZLOCKE_RULES.battle),
        pick(NUZLOCKE_RULES.extra),
      ].join(' | ');
      lastRoll = `📜 @${user} NUZLOCKE RULESET: ${ruleset}`;
      announce(lastRoll);
      break;
    }
    case 'starter':
      announce(`🌱 @${user} your starter is ${pick(STARTERS)}!`);
      break;
    case 'type':
      announce(`🔥 @${user} must catch a ${pick(TYPES)}-type Pokémon!`);
      break;
    case 'area':
      announce(`🗺️ @${user} go catch at: ${pickWeighted(AREAS)}`);
      break;
    case 'nature':
      announce(`🧬 @${user} target nature: ${pick(NATURES)}`);
      break;
    case 'encounter':
      announce(`👀 @${user} catch encounter #${rint(1, 10)} — no resets!`);
      break;
    case 'ball':
      announce(`🔴 @${user} use a ${pick(BALLS)} for the catch!`);
      break;
    case 'ban':
      announce(`🚫 @${user} BANNED this segment: ${pick(TYPES)}-type — can't use it!`);
      break;
    case 'levelcap':
      announce(`📈 @${user} level cap: Lv. ${rint(15, 60)} until the next badge.`);
      break;
    case 'gym':
      announce(`🏅 @${user} next gym: ${pick(GYMS)}`);
      break;
    case 'rarity': {
      const r = rollRarity();
      announce(`${r.emoji} @${user} rarity roll: ${r.tier}!`);
      break;
    }
    case 'shiny':
      announce(`✨ @${user} ${Math.random() < 0.5 ? 'SHINY HUNT: shiny required!' : 'no shiny needed this round.'}`);
      break;
    case 'nickname':
      announce(`🏷️ @${user} nickname it: ${pick(NICKNAMES)}`);
      break;
    case 'dice':
    case 'd': {
      const sides = Math.max(2, parseInt(args[0], 10) || 6);
      announce(`🎲 @${user} rolled a ${rint(1, sides)} (d${sides})`);
      break;
    }

    // --- Info ---
    case 'lastroll':
      say(lastRoll ? `🔁 ${lastRoll}` : `@${user} no challenge rolled yet — try !challenge.`);
      break;

    // --- Raffle ---
    case 'raffle': {
      if (args[0]?.toLowerCase() === 'close') {
        raffleOpen = false;
        say(`🔒 Raffle entries are CLOSED (${entrants.size} entered). Mods: !draw to pick a winner.`);
      } else {
        raffleOpen = true;
        entrants.clear();
        pastWinners.clear();
        say('🎟️ A viewer raffle is OPEN! Type !join to enter. (Mods: !raffle close, then !draw.)');
      }
      break;
    }
    case 'join':
    case 'enter':
      if (raffleOpen) entrants.add(user);   // silent entry to avoid spam
      break;
    case 'entries':
      say(`🎟️ @${user} ${entrants.size} ${entrants.size === 1 ? 'person has' : 'people have'} entered${raffleOpen ? ' (still open!)' : ' (closed)'}.`);
      break;
    case 'draw': {
      const eligible = [...entrants].filter((u) => !pastWinners.has(u));
      if (entrants.size === 0) { say(`@${user} no entrants yet — viewers, type !join!`); break; }
      if (eligible.length === 0) { say(`@${user} everyone has already won — start a fresh !raffle.`); break; }
      const winner = pick(eligible);
      pastWinners.add(winner);
      announce(`🎉 The winner is @${winner}! (${entrants.size} entrant${entrants.size === 1 ? '' : 's'}) Congrats! 🎉`);
      break;
    }

    // --- Predictions ---
    case 'predict':
      predictOpen = true;
      votes.clear();
      predictLabel = args.length ? args.join(' ') : 'will the next catch be SHINY?';
      say(`🔮 PREDICTION OPEN: ${predictLabel} — vote !yes or !no!`);
      break;
    case 'yes':
    case 'no':
      if (predictOpen) votes.set(user, name);   // silent vote
      break;
    case 'reveal': {
      const outcome = (args[0] || '').toLowerCase();
      if (outcome !== 'yes' && outcome !== 'no') { say(`@${user} usage: !reveal yes  (or)  !reveal no`); break; }
      predictOpen = false;
      const winners = [...votes].filter(([, v]) => v === outcome).map(([u]) => u);
      const sample = winners.slice(0, 5).map((u) => '@' + u).join(', ');
      announce(`🔮 Result: ${outcome.toUpperCase()}! ${winners.length} got it right${winners.length ? ': ' + sample + (winners.length > 5 ? '…' : '') : '.'}`);
      break;
    }

    // --- Viewer suggestions ---
    case 'suggest': {
      const text = args.join(' ').slice(0, 120);
      if (!text) break;
      if (suggestions.length < 100) suggestions.push({ user, text });  // silent add
      break;
    }
    case 'drawchallenge': {
      if (suggestions.length === 0) { say(`@${user} no viewer suggestions yet — chat, use !suggest <idea>.`); break; }
      const idx = rint(0, suggestions.length - 1);
      const [s] = suggestions.splice(idx, 1);
      announce(`🎯 Viewer challenge from @${s.user}: ${s.text}`);
      break;
    }

    // --- Help ---
    case 'commands':
    case 'help': {
      const topic = (args[0] || '').replace(/^!/, '').toLowerCase();

      // No topic: grouped overview (one line per group, * marks mod-only).
      if (!topic) {
        const lines = [`👋 @${user} How to play: type a command, I roll your rule! Use "!help <command>" for details. 🎲`];
        for (const g of GROUP_ORDER) {
          const names = Object.entries(COMMANDS)
            .filter(([, c]) => c.group === g)
            .map(([n, c]) => '!' + n + (c.mod ? '*' : ''))
            .join(' ');
          if (names) lines.push(`${GROUP_EMOJI[g]} ${g}: ${names}`);
        }
        lines.push('(* = mods only)');
        sayLines(channel, lines);
        break;
      }

      // Known topic: full explanation + a sample of the output.
      if (COMMANDS[topic]) {
        say(`@${user} ${COMMANDS[topic].long}  ▶ Example: ${COMMANDS[topic].example}`);
        break;
      }

      // Unknown topic: guess what they meant.
      const guess = Object.keys(COMMANDS).find((c) => c.startsWith(topic) || c.includes(topic));
      say(guess
        ? `@${user} No command "!${topic}". Did you mean !${guess}? Try "!help ${guess}".`
        : `@${user} No command "!${topic}". Type !help to see them all.`);
      break;
    }
  }
});
