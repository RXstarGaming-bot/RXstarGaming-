# SixM-ModMenu — community submission draft

**Project:** SixM-ModMenu  
**Author/brand:** RXstarGaming  
**Current source version:** 0.3.1  
**Source repository:** https://github.com/smileyplaymemes-bot/RXstarGaming-/tree/main/SixM-ModMenu  
**Release status:** Development preview — not a verified game-ready release  
**Distribution:** Source repository only; no packaged release asset is currently published.

## Short description

SixM-ModMenu is an original RXstarGaming Lua project for compatible ViceHook runtimes. It focuses on offline story-mode vehicle utilities, appearance presets, a speed HUD and runtime diagnostics.

## Current source features

- Menu pages with a Page Up quick-open hotkey.
- Vehicle repair and cleaning actions.
- Six body-paint colour presets.
- Speed HUD with km/h and mph settings.
- Saved HUD preferences.
- Runtime/API diagnostics.

All listed features are implemented in source but remain **unverified in a live game session**.

## Compatibility statement

The project manifest requires ViceHook 0.27.0 or newer and Lua API level 2.

The intended research target is the Xbox Series build 1.0.2.1 on environments that the ViceHook framework itself documents as supported. This is **not a claim that SixM-ModMenu has been tested** on every runner, game installation or launcher. Exact runtime compatibility must be confirmed by testing.

## Requirements and scope

- Compatible ViceHook runtime meeting the manifest requirements.
- Offline story mode only.
- No online-session or multiplayer features.
- No anti-cheat bypass, DRM circumvention, console jailbreak or memory patching.
- Do not bundle game files, repacks, third-party launchers or unverified executables.

## Testing disclosure

The source has been reviewed against the published ViceHook Lua API and native-name list, but no offline harness run or live in-game verification has been recorded by the project maintainer. See TESTING.md for the test matrix. Do not label this project as stable or fully compatible until tests are completed and documented.

## Credits and ownership

Original SixM-ModMenu source and documentation are maintained in the RXstarGaming repository. ViceHook is a separate third-party framework and remains under its own license. No code or assets from Grand Theft Menu or other third-party mods are included intentionally.

## Changelog

### 0.3.1 — development preview
- Changed the quick-open key to Page Up to match the documented test harness key set.
- Clarified source-review status and official API references.
- Kept all live-game features marked as unverified.

### 0.3.0 — development preview
- Added six vehicle paint presets.
- Added runtime/API diagnostics.
- Retained vehicle repair, cleaning and speed HUD source.
- Updated compatibility and testing documentation.

## Submission checklist

- [ ] Run the offline Lua test harness and record results.
- [ ] Complete a live offline story-mode test matrix.
- [ ] Review all source files and third-party dependencies.
- [ ] Add the final license file and verify rights to every included asset.
- [ ] Create a clean source ZIP or packaged release asset.
- [ ] Scan the final archive and publish a checksum.
- [ ] Add original screenshots from an actual supported game runtime.
- [ ] Submit from the author's own account and confirm the site accepts the project.
