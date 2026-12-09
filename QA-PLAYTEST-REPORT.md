# Ghar Jaldi Aa! 2.0 — QA Playtest Report

**Build:** 2.0 standalone browser preview + editable source bundle  
**Test date:** 2026-12-09

## Automated / browser smoke results

| Check | Result | Evidence |
|---|---|---|
| Node game-rule tests | PASS (4/4) | `node --test game-rules.test.js` |
| Standalone preview loads | PASS | Chromium loaded the HTML preview |
| Menu displays | PASS | Menu visible on 390×844 mobile viewport |
| Boy/Girl image selection | PASS | Embedded image sources loaded; both selection states checked |
| Custom name inputs | PASS | Aarav / Neha / Raj entered and game started |
| Easy / Hard selection | PASS | Both modes selected during smoke testing |
| Game starts and HUD appears | PASS | Distance, lives, score and progress displayed |
| Pause / resume | PASS | Pause panel opened and resumed |
| Touch controls | PARTIAL | Buttons are wired; manual physical-device touch test still required |
| Return to menu | PASS | Menu returned without script errors |
| Browser JS/page errors | PASS | None observed in smoke run |
| Complete win/lose cycle | NOT VERIFIED | Must be completed in manual playtest |
| Android/iOS physical devices | NOT VERIFIED | Human device testing still required |
| GitHub Pages deployment | NOT DONE | No deployment authorization/action was given |

## Important correction made during QA

The previous standalone preview referenced `assets/boy.png` and `assets/girl.png` from JavaScript, although it was distributed as a single HTML file. This caused the runner sprite to be missing in the standalone preview. The final preview now embeds both character images and maps them to the canvas renderer. The mobile Chromium screenshot confirmed the selected character is visible in gameplay.

## Manual human playtest checklist

- [ ] Complete a full Easy run and reach the win screen.
- [ ] Complete a full Hard run and reach either win or lose screen.
- [ ] Confirm collisions reduce lives and invulnerability prevents repeated instant hits.
- [ ] Test lane changes and jumping using touchscreen swipes/buttons.
- [ ] Test keyboard controls: Left/Right/Up, A/D/W, Space, P/Escape.
- [ ] Test pause, resume, restart and return to menu.
- [ ] Confirm custom names appear in messages and end screen.
- [ ] Confirm Mummy and Papa audio clips play after a user gesture.
- [ ] Test on a real Android phone and desktop browser.

## Known limitations

- This is a **2.5D Canvas runner**, not a full 3D game engine.
- Vehicle models are canvas-drawn illustrations, not 3D models or photorealistic animated vehicles.
- The provided Mummy/Papa recordings are short audio cues, not complete dialogue voice banks.
- Human playtesting on physical devices has not yet been carried out. Do not interpret the automated smoke test as a full release certification.
