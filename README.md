# JetRushX — RXstarGaming

**JetRushX** is an original, free-to-play HTML5 arcade flight game by RXstarGaming. This repository contains the game's source code and version experiments.

- **Live project website:** https://rxstargaming.blogspot.com/
- **Repository:** https://github.com/smileyplaymemes-bot/RXstarGaming-
- **Current documented build:** root version (the `index.html` entry point)
- **Older experiments:** `v2/` through `v6/` (kept for development history; they are not all the same build).

## Game features

The root build includes:
- A browser-based 3D flight scene rendered with Three.js.
- Six unlockable aircraft and four upgrade paths.
- Multiple destination phases, hazards, score progression and flight history.
- Fictional points earned through gameplay and spent on in-game aircraft/upgrades.
- Browser-local progress saving with `localStorage`.
- Keyboard and touch controls.

The V6 experiment is a separate interface/build with a hangar, aircraft selection, cosmetic paint/trail options, flight screen and records. It contains ten aircraft entries.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser, or serve the repository with a local static HTTP server.
3. The root build loads Three.js 0.160.0 from jsDelivr, so that dependency requires an internet connection unless you deliberately vendor and document it.

No build step or package manager is required for the current static builds.

## Project map

| Path | Purpose |
|---|---|
| `index.html` | Root game page |
| `styles.css` | Root game styling |
| `src/game.js` | Root Three.js game logic |
| `v2/`–`v6/` | Earlier/separate game iterations |
| `docs/WEBSITE-POLICY-DRAFTS.md` | Starter policy text to review before publishing on Blogger |
| `THIRD_PARTY_NOTICES.md` | Third-party dependency and attribution register |

## Points, payments and safety

JetRushX is intended as a casual arcade game. Its points are fictional, non-transferable, have no cash or real-world value, cannot be purchased or redeemed, and are not wagered. The project does not provide deposits, betting, cash-out or cash prizes.

Do not add payment, wagering, cash-prize or redeemable-value features without a separate legal and safety review.

## Licensing and brand

- Original source code in this repository is offered under the **MIT License** in `LICENSE`.
- Original visual/design assets explicitly added to this repository may be shared under **CC BY 4.0** only where marked; see `DESIGN-LICENSE.md`.
- RXstarGaming names, logos and brand identifiers are **not** licensed by the code license.
- Third-party libraries, fonts, images, sounds and other assets remain under their own licenses. See `THIRD_PARTY_NOTICES.md`.
- The MIT and CC BY licenses do not grant rights to third-party game content or trademarks.

Only apply these licenses to material the project owner has the rights to license. If a file has a separate license or attribution notice, that notice takes precedence for that file.

## Contributing and reporting

Read `CONTRIBUTING.md` before submitting changes. Please report security issues privately where GitHub's private vulnerability reporting is enabled; otherwise contact the repository owner through a private channel. Do not publish secrets, personal data or exploit details in public issues. See `SECURITY.md`.

## Blogger integration

The intended publishing destination is the RXstarGaming Blogger site. The game can be hosted as static files and embedded in a Blogger page using an iframe, subject to Blogger's current embedding/security behaviour. A GitHub commit does **not** automatically publish or update Blogger; a separate deployment bridge or manual upload is required.

## YouTube Playables

The code is platform-neutral HTML5. No YouTube Playables SDK or approval is included. Consider platform-specific integration only after access is officially granted and current requirements are reviewed.

## Project status

This is an actively evolving personal project, not a security-audited or legally certified product. Test each release on desktop and mobile browsers before publishing.
