# SixM-ModMenu feature status

Status meanings:
- **Implemented, unverified in-game:** code uses documented ViceHook API but has not been tested on the owner's exact game/runtime setup.
- **Planned:** design only; not advertised as working.
- **Needs compatibility check:** implementation waits for a verified API and build.

| Feature | Status | Notes |
|---|---|---|
| Main menu and subpages | Implemented, unverified in-game | Uses documented `vh.page`, `page:link`, `page:action` |
| F10 menu hotkey | Implemented, unverified in-game | Uses documented `vh.hotkey` |
| Vehicle repair | Implemented, unverified in-game | Uses documented vehicle natives from ViceHook's first-mod guide |
| Vehicle cleaning | Implemented, unverified in-game | Uses documented dirt-level native |
| Vehicle speed HUD | Implemented, unverified in-game | Uses documented `vh.on_frame`, `vh.draw` and speed native |
| Speed units | Implemented, unverified in-game | km/h and mph setting |
| Persistent settings | Implemented, unverified in-game | Uses documented `vh.settings` |
| Original emotes and cosmetic presets | Planned | Original or properly licensed assets only |
| Time and weather options | Needs compatibility check | No guessed native names |
| Saved vehicle presets | Planned | Requires tested storage and vehicle APIs |
| Logo artwork in menu | Pending asset integration | Owner's approved logo file is not in this folder yet |
| YouTube subscribe link | Pending | Exact channel URL must be supplied |

## Out of scope

- Online-session manipulation or multiplayer cheats.
- Weapon-related functions.
- Anti-cheat bypass, DRM circumvention, console jailbreaks or memory patching.
- Unverified save editing or currency modification.

## Test checklist

1. Confirm the exact ViceHook version and supported game build.
2. Back up saves and test only in offline story mode.
3. Confirm the mod appears under ViceMenu > Lua mods.
4. Test F10, vehicle repair, vehicle cleaning and speed HUD.
5. Test settings persistence after restarting the game.
6. Check `ViceHook.log` for errors and record the exact runtime version.
