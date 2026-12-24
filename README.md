# Sona

An English-language fork of [Sona](https://github.com/WJZ-P/sona) — a League of Legends client enhancement plugin for [Pengu Loader](https://pengu.lol/).

- **Original project:** [WJZ-P/sona](https://github.com/WJZ-P/sona) by WJZ_P
- **This fork:** [0e8/sona](https://github.com/0e8/sona) by [0e8](https://github.com/0e8)
- **Language:** English only

## Features

### Match & Champion Select

- **Auto Accept** — accepts ready checks automatically, with an optional random delay and the option to still decline after accepting
- **Auto Pick / Auto Ban** — priority lists of champions for picking (lock or hover) and banning
- **Teammate Analysis** — recent-match win rate, KDA, and an overall rating for teammates and opponents, shown in champion select, the lobby, and a post-enter game analysis popup
- **Champion Select Enhancement** — tier badges on the champion grid, bench, and teammate portraits (OP.GG data, ARAM.GG for Hextech ARAM), plus portrait effects based on teammate performance
- **Blue/Red Side Indicator** — announces your side in team chat when champion select starts
- **Champion Select Quit Button** — leave a non-custom champion select and return to the lobby
- **Auto Return to Lobby** — returns to the lobby after a match, with auto-queue support
- **Balance Buff Tooltips** — hover a champion portrait to see mode-specific balance adjustments
- **Auto Honor** — honors a teammate after a match
- **Lobby Enhancement** — view lobby members' match history and recent stats at a glance

### Builds

- **OP.GG / ARAM.GG Build Panel** — core items, runes, summoner spells, skill order, and augments for the current champion and mode, with an in-game build view
- **Smart Role Detection** — uses your assigned role in ranked and the most common role in Normal games, with manual switching
- **Auto Runes & Summoner Spells** — remembers and restores your saved rune pages and summoner spells per champion and mode
- **Auto Item Sets** — writes client item sets from recommendation data

### Match History

- Look up any player by `Name#Tag`
- Filter by game mode (SGP API with client fallback)
- Detailed per-match breakdown and one-click Game ID copy for replays

### Social

- Unlock custom status messages and extra availability states (Mobile, Invisible)
- Custom profile backgrounds and challenge banners (local display)
- Premade friend markers and enhanced in-game friend status
- One-click remove avatar border, challenge badges, or restore the default avatar

### Beautify

- Custom home wallpaper (images or videos) with framing, blur, and tint controls
- Wallpaper mode, scene and friends-list frosted glass, and navbar styling
- Collapsible friends list
- Custom avatars and animated summoner name effects, synced between friends who both use Sona
- Built-in asset manager for the plugin's `assets` folder

### Tools & Interface

- Replay viewing by Game ID
- Client settings backup and restore
- Pass reward claiming
- Window effects and global particle background
- Quick Lobby mode and PvP game mode filtering
- Hide the TFT/Classic home entries, right-navbar labels, or esports popup
- Restore the Chromas tab on CN Collection pages
- Sona entry next to **Play** and a configurable panel hotkey (**F1–F5**)
- Automatic background updates from this repository's GitHub Releases
- Developer Debug panel (enable Developer Mode in Settings)

## Installation

### Requirements

- [Pengu Loader](https://pengu.lol/) v1.1.0 or later (latest recommended)
- League of Legends client

### Steps

1. Download the latest `sona-vX.Y.Z.zip` from [Releases](https://github.com/0e8/sona/releases).
2. Extract it to get a `sona` folder containing `index.js` and `assets/`.
3. In Pengu Loader, open **Plugins → Open plugins folder** and place the `sona` folder inside.
4. Click **Refresh** in Pengu Loader and make sure `sona` is enabled.
5. Start (or restart) the League client.

> **Upgrading:** extract the new release over the existing `sona` folder instead of deleting it first, so your custom wallpapers, avatars, and other files in `assets/` are preserved. Plugin settings live in Pengu Loader's DataStore and are kept across upgrades.

## Usage

1. Open the panel with the **Sona icon** next to the Play button, or press **F1** (configurable to F1–F5 in Settings).
2. Switch pages from the sidebar:
   - **Home** — welcome screen
   - **Tools** — match, builds, match history, social, and interface toggles
   - **Rewards** — claim pending pass rewards
   - **Beautify** — wallpapers, glass, navbar, avatars, summoner name effects, and assets
   - **Settings** — hotkey, hiding the entry icon, global particles, Auto Update, and Developer Mode
   - **About** — version, links, and credits
3. Settings are saved automatically and restored on the next launch.

## Notes

- **Pengu Loader is required.** Sona runs inside the League client's built-in browser and cannot be used standalone.
- **LCU + DOM only.** It talks to the client through the LCU API and page injections; it does not touch game files or inject into the game process.
- **Third-party data.** Build and tier data comes from OP.GG and ARAM.GG; match history uses the SGP API with a client fallback.
- **Friend sync.** Custom avatars and summoner name effects use hidden status message payloads and are only visible between friends who both run Sona.
- **Updates.** Auto Update checks [0e8/sona releases](https://github.com/0e8/sona/releases) in the background and downloads new cores; restart the client to apply.
- **English-only fork.** The Simplified Chinese locale, language selector, Rank Disguise, ARAM Bench No Cooldown, and the 2026 Year in Review page have been removed.

## Development

```bash
npm ci            # install dependencies
npm run dev       # Vite dev server (https://localhost:3000) + dev entry in the Pengu plugins folder
npm run build     # tsc + vite build; outputs core.js, index.js, core-manifest.json
npm run update-balance  # sync champion balance data from the LoL Wiki
```

`config.loaderPath` in `package.json` tells dev/build where Pengu Loader's plugins folder lives (default `../../`, which expects this repository at `<Pengu>/plugins/sona`).

Release builds are produced by pushing a `vX.Y.Z` tag; the GitHub Actions workflow builds, zips, and publishes the release.

### Project layout

```text
src/
  components/   React UI (pages + shared components)
  i18n/         English string dictionary
  lib/          LCU client, store, features, updates
  shell/        Hot-update shell entry (index.js wrapper)
  styles/       CSS
  types/        LCU / SGP type definitions
assets/         Icons and static images
scripts/        Champion balance data updater
```

## License

[AGPL-3.0](LICENSE). Original Sona © WJZ_P; English fork maintained by 0e8.
