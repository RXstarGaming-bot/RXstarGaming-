# SixM-ModMenu

An original RXstarGaming menu mod for compatible ViceHook Lua runtimes.

**Current scope:** offline story-mode utility and customization menu. The first implementation includes a menu with subpages, an F10 hotkey, vehicle repair/cleaning, a configurable speed HUD and saved settings.

## Compatibility

This project uses documented ViceHook Lua APIs. It is not guaranteed to work on every unofficial PC port, framework version or game build. Check the framework's current compatibility notes before use.

- [ViceHook project and compatibility notes](https://github.com/0x000NULL/vicehook)
- [ViceHook Lua API](https://github.com/0x000NULL/vicehook/blob/main/docs/lua-api.md)
- [First Lua mod guide](https://github.com/0x000NULL/vicehook/blob/main/docs/wiki/first-lua-mod.md)
- [Menu API guide](https://github.com/0x000NULL/vicehook/blob/main/docs/wiki/lua-menu.md)

## Install structure

Copy the folder into the framework's Lua scripts directory:

```
scripts/
  SixM-ModMenu/
    main.lua
    manifest.ini
    config.ini
```

Then use the framework's documented **Reload Lua mods** action. The menu can be opened with F10 after it loads.

## Current functions

- Vehicle repair and cleaning.
- Speed display in km/h or mph.
- Show/hide the speed HUD and RXstarGaming label.
- Menu pages for vehicle tools, style/emotes, world tools and project information.
- Settings stored by ViceHook.

These functions are implemented against the published API but still need in-game verification on the exact runtime and game build.

## Planned

Original emotes, cosmetic presets, saved vehicle profiles, and compatible time/weather options. Each will be added only after its API and compatibility are verified.

## Branding

The in-menu title is SixM-ModMenu. The logo file and YouTube Subscribe URL are still pending. The repository currently contains a placeholder path in `config.ini`; no channel URL has been invented.

## Safety and scope

- Offline story mode only.
- No online-session manipulation, weapon-related functions, anti-cheat bypass, DRM circumvention, console jailbreak or memory patching.
- Do not install unreviewed binaries or repackaged installers.
- SixM-ModMenu is independent and is not affiliated with Rockstar Games, Take-Two, Microsoft or Sony.

## License

Original SixM-ModMenu code is intended to be MIT-licensed. This does not grant rights to GTA VI assets, third-party framework code, trademarks or user-submitted material.
