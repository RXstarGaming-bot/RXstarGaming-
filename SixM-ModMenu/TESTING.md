# SixM-ModMenu test plan

## Current verification state

The source has been reviewed against the official ViceHook Lua documentation and native-name list. The mod has not yet been run through ViceHook's offline test harness or in a live game session. A source-level review is not proof of runtime compatibility.

## Recommended first test: ViceHook offline harness

The official ViceHook tool supports testing Lua mods without starting the game. A test suite is included at [tests/test_main.lua](tests/test_main.lua). Create a project with ViceHook's Lua template, copy this mod's main.lua and manifest.ini into the template's mod/ folder, copy tests/test_main.lua into the template's tests/ folder, then run vh test <project-folder> and record its output. The suite has been committed but has not yet been executed in this environment. The harness checks API usage and native calls, but it cannot prove that vehicle repair, paint or HUD effects work in the actual game.

Official guide: https://github.com/0x000NULL/vicehook/blob/main/docs/wiki/test-a-mod.md

## Test matrix

| Item | Expected result | Status |
|---|---|---|
| Mod discovery | SixM-ModMenu appears in Lua Mods | Not tested |
| Menu open | Page Up opens the mod's first page while the menu is closed | Not tested |
| Vehicle repair | Current vehicle is repaired | Not tested |
| Vehicle cleaning | Current vehicle dirt is cleared | Not tested |
| Paint presets | Closest body paint is applied | Not tested |
| Speed HUD | Correct speed and selected unit appear while driving | Not tested |
| HUD settings | Visibility and brand toggles persist | Not tested |
| Runtime diagnostics | Reports ViceHook version/API and platform when available | Not tested |

## Record a test

For each test, record:
- Date:
- ViceHook version:
- Game build:
- Compatibility layer and version:
- Result:
- Relevant ViceHook.log lines:
- Screenshot/video evidence (optional):

Do not mark a feature verified based only on source review or a matching executable name.
