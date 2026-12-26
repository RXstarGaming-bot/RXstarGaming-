# SixM-ModMenu

An original RXstarGaming Lua mod for compatible ViceHook runtimes.

**Release:** 0.3.1  
**Scope:** offline story-mode utilities, vehicle appearance and diagnostics.

## Features

- Dedicated menu pages and Page Up quick-open hotkey.
- Vehicle repair and cleaning.
- Six body-paint presets using ViceHook's documented nearest-colour API.
- Configurable speed HUD with km/h and mph.
- Persistent settings for the HUD and RXstarGaming label.
- Runtime/API information.
- Planned Style & Emotes and World sections, clearly marked as unfinished.

## Compatibility

The manifest requires ViceHook 0.27.0 or newer and Lua API level 2 because this release uses the documented vehicle paint API.

The official ViceHook documentation lists Xbox Series build 1.0.2.1 as a supported framework target. This describes the framework, not a tested result for SixM-ModMenu or every launcher and installation. SixM-ModMenu itself has not yet been verified in a live game session.

- [ViceHook compatibility](https://github.com/0x000NULL/vicehook/blob/main/docs/COMPAT.md)
- [ViceHook Lua API](https://github.com/0x000NULL/vicehook/blob/main/docs/lua-api.md)
- [First Lua mod guide](https://github.com/0x000NULL/vicehook/blob/main/docs/wiki/first-lua-mod.md)
- [Vehicle Lua API](https://github.com/0x000NULL/vicehook/blob/main/docs/wiki/lua-vehicles.md)
- [Test a mod without the game](https://github.com/0x000NULL/vicehook/blob/main/docs/wiki/test-a-mod.md)
- [Package and share guide](https://github.com/0x000NULL/vicehook/blob/main/docs/wiki/package-and-share.md)

## Folder layout

Place the folder in the ViceHook mods folder:

~~~text
scripts/
  SixM-ModMenu/
    main.lua
    manifest.ini
~~~

Use the framework's Reload Lua mods option after adding the folder. Open SixM-ModMenu from the Lua Mods page or press Page Up while the menu is closed.

## Test status

The source has been reviewed against the published ViceHook Lua API, including the documented vh.api, vh.has, vh.version, vh.platform, settings, menu, drawing and vehicle-paint interfaces. The native names used by the vehicle tools are present in ViceHook's published native list.

An offline test suite is included at [tests/test_main.lua](tests/test_main.lua). To run it, create a project with ViceHook's Lua template, copy this mod's main.lua and manifest.ini into the template's mod/ folder, copy tests/test_main.lua into the template's tests/ folder, and run the documented vh test command. The suite has been added but has **not yet been executed** in this environment. It cannot replace live-game testing. Treat every in-game feature as unverified until tests are run and results are recorded with the exact ViceHook version, compatibility layer and game build.

See [FEATURES.md](FEATURES.md) and [TESTING.md](TESTING.md).

## Branding

The mod currently uses RXstarGaming text branding. The approved logo asset and exact YouTube channel URL have not yet been supplied, so logo/subscribe integration remains pending.

## Safety and scope

- Offline story mode only.
- No online-session manipulation or multiplayer cheats.
- No weapon-related functions.
- No anti-cheat bypass, DRM circumvention, console jailbreak or memory patching.
- Do not install unknown binaries or unreviewed repackaged launchers.
- SixM-ModMenu is independent and is not affiliated with Rockstar Games, Take-Two, Microsoft or Sony.

## License

The original SixM-ModMenu source is intended to be MIT-licensed. This does not grant rights to GTA VI assets, third-party framework code, trademarks or user-submitted material.
