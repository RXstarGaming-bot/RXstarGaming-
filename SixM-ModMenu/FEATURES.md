# SixM-ModMenu feature status — 0.3.1

Status meanings:
- **Implemented, unverified in-game:** source uses documented APIs; no live game test has been recorded.
- **Planned:** design only; not advertised as working.
- **Pending:** requires an owner-provided asset or detail.

| Feature | Status | Notes |
|---|---|---|
| Main menu and subpages | Implemented, unverified in-game | Documented page, link and action APIs |
| Page Up quick-open | Implemented, unverified in-game | Uses ViceHook's documented hotkey API |
| Vehicle repair | Implemented, unverified in-game | Native name exists in ViceHook's published native list |
| Vehicle cleaning | Implemented, unverified in-game | Native name exists in ViceHook's published native list |
| Speed HUD | Implemented, unverified in-game | km/h and mph |
| Persistent HUD settings | Implemented, unverified in-game | Documented settings API |
| Six body-paint presets | Implemented, unverified in-game | Documented nearest-colour API, available since ViceHook 0.27.0 |
| Runtime/API diagnostics | Implemented, unverified in-game | Reports ViceHook version, API level and platform when available |
| Original emotes/cosmetic presets | Planned | Must use documented animation APIs and licensed/original assets |
| Time/weather options | Planned | Add only after each API and native is verified |
| Saved vehicle profiles | Planned | Requires tested vehicle-parts and storage implementation |
| Logo artwork | Pending | Owner-approved logo asset required |
| YouTube subscribe link | Pending | Exact channel URL required |

## Out of scope

- Online-session manipulation or multiplayer cheats.
- Weapon-related features.
- Anti-cheat bypass, DRM circumvention, console jailbreaks or memory patching.
- Unverified save editing or currency modification.

## Test checklist

1. Record the exact ViceHook version and compatibility-layer version.
2. Confirm the game build is listed as supported by ViceHook.
3. Back up saves and test only in offline story mode.
4. Confirm SixM-ModMenu appears under ViceMenu > Lua mods.
5. Test Page Up, repair, cleaning, each paint preset and the speed HUD.
6. Test settings persistence after restarting the game.
7. Test runtime/API diagnostics.
8. Check ViceHook.log for errors.
9. Record results before changing any status to verified.
