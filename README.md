# JetRushX

A free, mobile-first HTML5 arcade flight game for RXstarGaming.

## Run locally
Open `index.html` in a modern browser. Phaser 3.80.1 is loaded from jsDelivr, so an internet connection is needed for the game engine.

## Gameplay
- Start a flight without spending points.
- The multiplier and current flight score increase while airborne.
- Land to add the current flight score to your saved virtual points.
- If the flight ends first, only the unbanked round score is lost.
- Progress is saved locally in the browser with localStorage.

## Controls
- Touch: tap the game area or the Start/Land buttons.
- Desktop: click the game area or the Start/Land buttons.

## Project structure
- `index.html` — page shell and interface
- `styles.css` — responsive visual design
- `src/game.js` — Phaser scene, flight loop, scoring and local save

## Blogger embedding
After hosting this repository as a static site, embed the hosted game URL in a Blogger page using an iframe. Keep the game on its own hosted origin rather than pasting the full game engine into a Blogger post.

## Safety and scope
JetRushX is an arcade score game only. Points are fictional, non-transferable, have no cash value, and cannot be purchased, wagered, or cashed out. No payment or account system is included.

## Future compatibility
The game logic is kept separate from platform-specific integrations. A future YouTube Playables adapter can be considered if access is approved; no Playables SDK is included at this stage.