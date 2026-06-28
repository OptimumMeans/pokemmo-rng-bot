# PokeMMO / Pokémon Platinum RNG Twitch Bot

A Twitch chat bot that rolls random catch challenges and runs viewer games for
Pokémon Platinum (Sinnoh) runs.

## Setup

1. **Install Node.js** (https://nodejs.org) if you don't have it.
2. In this folder, install dependencies:
   ```
   npm install
   ```
3. Get an OAuth token for your bot account at https://twitchtokengenerator.com
   (choose "Bot Chat Token"). It looks like `oauth:abcd1234...`.
4. Copy `.env.example` to `.env` and fill in your three values:
   ```
   cp .env.example .env
   ```
5. Start the bot:
   ```
   npm start
   ```

When it prints "Bot connected", type `!help` in your Twitch chat.

> **Mod the bot:** in your chat, run `/mod <bot_username>`. This raises the
> rate limit (so replies aren't dropped as "sent too quickly") and lets the
> bot's mod-only commands work.

## Command cheat sheet

`*` = mods / broadcaster only. Non-mods have a 4-second cooldown per command
(mods bypass it).

### 🎲 Rolls
| Command        | What it does                                                        |
|----------------|--------------------------------------------------------------------|
| `!challenge` * | Full challenge: type + Sinnoh area + encounter number              |
| `!nuzlocke` *  | Full random ruleset (encounter + faint + battle mode + a twist)    |
| `!starter` *   | Rolls a starter (Turtwig / Chimchar / Piplup)                     |
| `!type`        | A random type you must catch                                        |
| `!area`        | A random Sinnoh area (early-game spots weighted higher)            |
| `!nature`      | A random target nature                                             |
| `!encounter`   | Which encounter # (1–10) you must catch on                         |
| `!ball`        | Which Poké Ball you must use                                       |
| `!ban` *       | Bans a random type for the segment                                |
| `!levelcap` *  | Rolls a level cap until the next badge                             |
| `!gym` *       | Which Sinnoh gym to challenge next                                 |
| `!rarity`      | Weighted rarity tier (Common 50 / Uncommon 30 / Rare 15 / Leg. 5) |
| `!shiny`       | 50/50 shiny-required roll                                          |
| `!nickname`    | A silly nickname the catch must wear                               |
| `!dice [n]`    | Roll a die (default d6, e.g. `!dice 20`)                           |

### 🎟️ Raffle
| Command          | What it does                                            |
|------------------|--------------------------------------------------------|
| `!raffle` *      | Opens a raffle (clears previous entrants)              |
| `!raffle close` *| Locks entries so you can draw later                   |
| `!join`          | Enters the active raffle (silent, no spam)            |
| `!entries`       | Shows how many people have joined                      |
| `!draw` *        | Picks a random winner (past winners skipped)          |

### 🔮 Predictions
| Command              | What it does                                       |
|----------------------|---------------------------------------------------|
| `!predict <question>`*| Opens a yes/no prediction (defaults to shiny)    |
| `!yes` / `!no`       | Vote on the open prediction (silent)              |
| `!reveal <yes\|no>` * | Closes it and announces who was right            |

### 💡 Viewers & info
| Command           | What it does                                          |
|-------------------|------------------------------------------------------|
| `!suggest <idea>` | Adds a challenge idea to the pool (silent)            |
| `!drawchallenge` *| Draws a random viewer suggestion                     |
| `!lastroll`       | Repeats the most recent `!challenge` / `!nuzlocke`   |
| `!help [command]` | Shows the menu, or details + example for one command |

## Customizing

Everything you roll lives in `data.js`:
- **`TYPES`** — the type pool (no Fairy; Platinum is Gen 4)
- **`AREAS`** — Sinnoh locations with `weight` values (3 = early, 1 = late)
- **`STARTERS`, `BALLS`, `NICKNAMES`, `GYMS`, `NUZLOCKE_RULES`** — the other pools

Behavior is configured at the top of `index.js`:
- **`MOD_ONLY`** — which commands are mod-restricted (remove `'challenge'` to
  let viewers roll the main challenge)
- **`COOLDOWN_MS`** — the non-mod cooldown
- **`NO_COOLDOWN`** — commands exempt from the cooldown

Every roll is logged with a timestamp to `rolls.log`.

## Hosting

Just run `npm start` on your streaming PC while you're live — that's free and
all you need. For 24/7 hosting, Oracle Cloud "Always Free" or Fly.io work.
