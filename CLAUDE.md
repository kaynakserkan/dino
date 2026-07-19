# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

This repository is currently empty except for the design document `dino_donanim_kosusu.md`. No code, build tooling, or tests exist yet. Once an implementation is started (e.g. an `index.html` + JS canvas game), this file should be updated with real build/run/test commands and a description of the actual code architecture.

## Design source of truth

`dino_donanim_kosusu.md` (Turkish) is the design document for "Dino: Donanım Peşinde", an educational Chrome Dino (T-Rex Runner) clone for a middle-school Information Technologies course covering hardware components. Read it in full before implementing game logic — it defines the mechanics summarized below. When in doubt about a mechanic, the design doc is authoritative.

## Core game concept

- Single-axis runner: fixed camera, ground and obstacles scroll right-to-left, speed increases parabolically over time, day/night background inversion over time.
- Two controls: Jump (Space/Up, variable height based on hold duration) and Duck (Down, shrinks hitbox).
- A hardware-definition question is shown with letter-blank placeholders (`_ _ _ _ _`) that the player fills by collecting correct floating letters while running.
- Obstacles replace cacti/pterodactyls thematically: ground obstacles = broken RAM/cables/overheated CPUs (jump over), air obstacles = winged computer viruses/Trojans (duck under).
- Collectibles are letters floating in jumpable/duckable trajectories: correct letters fill the answer blanks (+100 pts, "ding" sound); wrong/trap letters must be avoided like obstacles.
- Player starts with 3 lives instead of classic one-hit-death: hitting an obstacle or wrong letter triggers a "bzzt" sound, 1s flashing/ghost invincibility, -1 life, and the run continues without stopping.
- Completing a word triggers the classic Dino "milestone" notification sound, pauses the game, and shows an info card about the hardware component.

## Spawner algorithm (must be implemented faithfully)

1. Periodically (frame/time based) spawn a group of objects from the right edge.
2. ~50% of spawned items are obstacles (ground/air), ~50% are letters (correct/wrong).
3. When spawning a letter: 60% weight toward a correct letter the player still needs, 40% weight toward a wrong/trap letter.
4. If an obstacle and a letter would land at the same x-coordinate, position the letter's y-coordinate along the jump arc so it's collectible exactly while jumping over that obstacle (avoid unintended overlaps).

## Visual/audio constraints

- No external image assets — render everything with Canvas primitives (`fillRect`, `lineTo`) for an 8-bit/pixel-art silhouette look.
- Letters/text use a blocky monospace look (e.g. "Courier New" or "Press Start 2P").
- Sounds are synthesized at runtime via the Web Audio API (oscillators) — no audio files.
- Score is a 6-digit zero-padded counter ("00000"-style) in the top-right, incrementing faster as game speed increases.
