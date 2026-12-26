# SixM-ModMenu

An original, offline single-player GTA VI story-mode menu project by RXstarGaming.

> **Compatibility notice:** This project targets the documented ViceHook Lua 5.4 mod interface. It does not claim compatibility with every unofficial PC port, game build, launcher, or console. Check the framework's compatibility notes before use.

## Features

- Branded in-game menu with player controls.
- God Mode toggle, health restore, and wanted-level reset (offline story mode only).
- Feature roadmap for vehicle tools, time/weather, teleport presets, animation/emotes, cosmetic unlocks and save profiles.
- Future money and unlock features are deliberately gated until a documented, build-compatible API is verified. No fake buttons or guessed memory offsets.
- Controller support and the exact menu API depend on the installed framework version.

## Requirements

- A legally obtained game installation and an offline story-mode environment.
- A compatible ViceHook release and its Lua 5.4 mod support.
- The framework's own installation and security instructions.

ViceHook is an independent third-party framework. SixM-ModMenu is not affiliated with Rockstar Games, Take-Two, Epic Games, Microsoft or Sony.

## Install

Copy the `SixM-ModMenu` folder into the framework's Lua scripts directory, preserving this structure:

```
scripts/
  SixM-ModMenu/
    main.lua
    config.ini
```

Use the framework's own documented mod reload/install method. Do not run unknown repackaged installers.

## Branding

The in-menu header is **SixM-ModMenu**. The logo image supplied by the project owner and the official RXstarGaming subscribe URL are pending addition to the repository. Set the channel URL in `config.ini` once confirmed.

## Safety and scope

- Offline single-player only.
- No online-session manipulation, anti-cheat bypass, account tampering, DRM circumvention, console jailbreak, or memory-offset patching.
- Never install code from unreviewed mod bundles.
- Third-party game assets and trademarks remain owned by their respective holders.

## License

Original project code is intended to be MIT-licensed. This does not grant rights to GTA VI assets, third-party framework code, trademarks, or user-submitted material.
