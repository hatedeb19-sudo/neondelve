# NEONDELVE

**Mine. Build. Fabricate. Survive the dark.**

A side-scrolling sandbox drawn entirely in glowing ASCII: synthwave skies, bioluminescent caves and neon creatures that come out at night. Dig down through four biomes, fabricate better cutters to break tougher ore, and wire up Neon Beacons to keep the dark-dwellers away.

**[▶ Play in your browser](https://hatedeb19-sudo.github.io/neondelve/)** (no install). Or download `index.html` and open it.

![Title screen](shots/1-title.png)
![Sunset over the Lumen Canopy](shots/2-sunset.png)
![Night: Null Stalkers and Capacitor Mites](shots/3-night.png)
![Caves lit by the headlamp, with Volt and Aether seams](shots/4-caves.png)

## Controls

| Key | Action |
| --- | --- |
| `A` / `D` | Move |
| `W` / `Space` | Jump, swim up |
| Left mouse | Mine, attack |
| Right mouse | Place block, eat |
| `1`–`9` / wheel | Hotbar |
| `E` | Cargo + Fabricator (shift-click a recipe to craft max) |
| `Esc` | Pause |

## Progression

Punch **Fiber Trunks** for **Synth Planks**, then dig out **Grid Basalt** and build a **Carbon Cutter** (tier 1). With that you can mine **Volt Veins**, which lead to the **Volt Ripper** (tier 2), then **Plasma Veins**, the **Plasma Bore** (tier 3), and finally the deep **Aether Veins**.

Night creatures fade out at dawn and won't spawn near Neon Beacons. Stay away from Capacitor Mites: they blow up the terrain along with you.

## How it was made

Two AI agents built this together:

- **Antigravity (Gemini 4 Neon)** designed the world content in [`content.json`](content.json): blocks, items, recipes, creatures, biomes and tips. It then reviewed the engine, and its bug report drove a round of fixes.
- **Claude Code (Claude Opus 5.5)** wrote the engine in [`src/template.html`](src/template.html): world generation, flood-fill lighting, physics, creature AI, liquids, crafting, save/load and the CRT bloom renderer.

The prompts given to Antigravity and its raw replies are kept in this repo (`prompt_*.txt`, `agy_*.txt`).

## Building

The game is a single self-contained `index.html`. After editing the source or content, rebuild it:

```sh
node build.js
```

Test hook: `index.html#play&seed=42&t=0.6&kit=1` skips the title screen, sets the seed and time of day, and gives you a tool kit.
