# Ghar Jaldi Aa! 3D – Home Run

A fast **3D** endless-runner for mobile and desktop (Three.js) with a steel HUD look. Dodge Indian street traffic and reach home before Mummy-Papa lose their patience.

**▶ Play now:** https://aisolutionservices.github.io/Ghar-jaldi-aa/

Built by [AI Solution Services](https://aisolutionservices.in). Available in **Hindi** and **English**.

## How to play
Enter your player name (2–12 letters or numbers), pick **Easy** or **Hard**, and run 1000 m to reach home before the timer ends.

| Obstacle / Item | What to do |
|---|---|
| Rickshaw, Cow | Change lane to dodge. A hit costs 1 life and 4 seconds |
| Pit | Jump over it |
| Wire | Slide under it |
| Coin | +10 score. Every 12 coins gives +1 life (if hearts are not full) |
| Key | 5-second speed boost; obstacles can't hurt you |
| Map | Shortcut: 150 m closer to home |

## Thrills
| Feature | What happens |
|---|---|
| Close call | Leave a rickshaw, cow, dog or bike lane at the last moment: +25, chained +50 (x2) and +75 (x3) |
| Dog, Bike | After 150 m: a warning, then it changes lane about 1 second later |
| Rain | 400 to 600 m (visual and sound only) |
| Papa's scooter | From 500 m, 6 seconds: no hits, faster, coins in the road |
| Power cut | 600 to 800 m: the city goes dark and you get a torch |
| Final 200 m | Heartbeat, faster music, red edges and Papa's countdown |

## Modes
| Mode | Lives | Time to reach home |
|---|---|---|
| Easy | 5 | 80 s |
| Hard | 3 | 62 s |

Reach home and you earn a bonus of 100 points per life left plus 5 points per second left.

## Leaderboard and time
- Separate **Top 10** for Easy and Hard: player name, score, run time and date.
- Ranking: higher score first; if the score is the same, the **faster run time** ranks higher.
- ✔ marks a run that reached home.
- The HUD shows the countdown timer and your running time (T+).
- Scores are saved **only on your device (not online)**. Move them to another device with the copy-paste code (Leaderboard → Move scores to another device → Import).

Version note: the leaderboard starts fresh with these rules. Older scores stay in the browser but are not shown.

## Controls
- **Touch:** swipe ← → to change lane, ↑ to jump, ↓ to slide
- **Keyboard:** Arrow keys or A / D / W / S (Space = jump), **P** or **Esc** = pause, **I** = announce status
- **Mouse (desktop):** drag/swipe on the game area, or click the on-screen ◀ ▲ ▼ ▶ buttons
- **⏸ button** (top-left) pauses; the game also pauses automatically when you switch apps or tabs

## Features
- Full 3D world: low-poly runner, 3D rickshaws, cows, pits and wires, coins, keys and maps on a night-city road, with a behind-the-runner chase camera
- Steel / gunmetal HUD with live score, countdown timer, running time, lives and a progress bar to home
- Player name screen with validation, leaderboard with Easy and Hard tabs
- Boy or girl armoured runner, with a live 3D preview of the real in-game character on the menu
- Hindi / English language switch
- Mummy-Papa phone calls with voice, plus a heart-warming ending scene
- Five level themes (dawn, day, sunset, dusk, night) with lit 3D buildings, sun/moon, clouds and stars
- Automatic quality drop on slow phones to keep the game smooth
- 3D reunion scene: Mummy-Papa at the door, hearts and confetti
- Practice mode: a short guided run with no timer or life loss that names each obstacle as it appears
- 3-step quick intro on first launch (also in Settings & Help)
- Fair collisions on slow phones: obstacles can't be skipped between frames
- Game-over summary: score, rank, run time, distance, coins, levels, hits, obstacles dodged, power-ups and best score
- Separate volume sliders for music, sound effects and voice

## Accessibility
- Screen-reader announcements (status every few seconds, upcoming obstacles with lane, hits and level-ups) through a live region outside the canvas
- Keyboard-focusable on-screen controls, on by default on desktop, switchable in the menu
- Visible focus outlines, focus management in dialogs, `lang` switches with the Hindi/English toggle

## Voice compatibility
Voice uses the browser's built-in speech engine. Settings & Help lists how many Hindi/English voices the device has and has **Mummy** / **Papa** test buttons. Captions always show on screen if a voice is missing.

## Run locally
It is a single `index.html`. Serve it from any static host (for example GitHub Pages) or open it in a modern browser with WebGL. The 3D engine (Three.js 0.188.0) loads from the jsDelivr CDN, so an internet connection is needed on first load. The Orbitron and Rajdhani fonts load from Google Fonts when online and fall back to system fonts.

## Notes
- This is the 3D version (v3). The earlier 2D version is kept as `ghar-jaldi-aa-code-v2.zip`.
- Old scores saved by the previous version (no player names, included a Normal mode) are not shown in the new leaderboard. They are not deleted from the browser.
