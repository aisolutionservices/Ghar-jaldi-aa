# QA Playtest Guide — Ghar Jaldi Aa! 2.0

## Automated checks performed
- Node rule tests: 4/4 passed.
- Chromium desktop/mobile viewport smoke test: menu loads, character selection, custom names, Hard mode, game start, HUD, pause/resume, and return-to-menu passed.
- Browser console/page errors: none observed in smoke test.
- Character sprites: offline preview embed mapping corrected and re-tested.

## Human playtest checklist
1. Open LIVE-PREVIEW.html (or the supplied standalone preview).
2. Select Boy, start Easy, and play a complete 1000 m run.
3. Repeat with Girl and Hard.
4. Test lane buttons, keyboard arrows/A-D, jump/up/space, touch swipe, pause/resume, restart and home.
5. Confirm the custom runner/mother/father names in all visible messages.
6. Confirm Mummy and Papa audio clips play after the game has started; mobile browsers may require a tap before audio.
7. Test collisions, lives decrement, win/lose screens and repeat play.
8. Test on at least one Android phone and one desktop browser.

## Known scope / limits
- This is a 2.5D Canvas runner, not a full 3D engine.
- The supplied short voice clips are used as short audio cues; they do not provide full spoken dialogue.
- Human playtesting on physical devices has not been performed by this build process.
- GitHub Pages deployment is not performed.

## Feedback template
Device/browser: 
Mode (Easy/Hard): 
Character (Boy/Girl): 
Steps to reproduce: 
Expected result: 
Actual result: 
Screenshot/video: 
