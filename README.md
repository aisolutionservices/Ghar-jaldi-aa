# Ghar Jaldi Aa! 2.0

A redesigned mobile-first Indian road runner prototype based on the supplied original ZIP and user-provided photo/audio assets.

## Run
Open `index.html` in a modern browser. For best results serve this folder with a local static server because the game uses an ES module (`game-rules.js`).

## Current build
- Two difficulty modes only: Easy and Hard.
- Boy/Girl selection and editable runner, mother and father names.
- Defaults: Rakir, Mummy, Papa. Blank fields fall back to defaults.
- User-provided home, park, ground, event-garden and gate photos used as scene backgrounds.
- User-provided boy, girl, mother and father cutout images.
- User-provided Mummy/Papa MP3 clips used on parent call moments. Old browser speech synthesis is not used.
- Vehicle obstacles: auto-rickshaw, car, scooter, bus, taxi, truck and tractor.
- Keyboard, touch swipe and on-screen controls.

## Important limitations of this prototype
- This is a perspective/2.5D browser runner, not a full 3D engine build. The supplied real location photos and character cutouts provide the visual base.
- The uploaded parent recordings are short sound clips. They are played as supplied; the game does not synthesize new dialogue in those exact voices. Dialogue text uses the chosen names in captions.
- Vehicle obstacles currently use emoji-based visual stand-ins. Dedicated realistic vehicle image assets or 3D models can replace these in a later asset pass.
- No live website deployment or original GitHub Pages changes were made.

## Tests
`node --test game-rules.test.js`


## QA and preview
Open `LIVE-PREVIEW.html` for the self-contained offline preview. See `QA-PLAYTEST-GUIDE.md` for the human test checklist and known limitations. The editable app remains `index.html` and loads the local `assets/` folder and `game-rules.js` when served from a web server (for example GitHub Pages).
