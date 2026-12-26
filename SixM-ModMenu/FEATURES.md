# Feature compatibility roadmap

Status labels mean:
- **Implemented:** original code is present, but still needs in-game testing on the exact supported build.
- **Blocked pending API verification:** no implementation is shipped until a documented API is confirmed.
- **Planned:** design only; not represented as working functionality.

| Feature | Status | Notes |
|---|---|---|
| God Mode | Implemented, needs in-game verification | Offline story mode only; guarded native call |
| Restore health | Implemented, needs in-game verification | Reads max health and restores it |
| Clear wanted level | Implemented, needs in-game verification | Uses player wanted-level natives |
| Money options | Blocked pending API verification | No guessed offsets or save-file tampering |
| Unlock wardrobe/cosmetics | Blocked pending API verification | Must preserve save integrity |
| Original dances/emotes | Planned | Original or properly licensed animations only |
| Vehicle spawn/repair/customization | Planned | Verify model and vehicle APIs first |
| Teleports | Planned | Verify coordinate/world API first |
| Weather/time controls | Planned | Verify world natives first |
| Saved profiles/favourites | Planned | Use framework's documented storage API |
| Controller navigation | Framework-dependent | Verify exact ViceHook menu input support |

## Test checklist

1. Confirm exact game build and framework version.
2. Test only in offline story mode with a backed-up save.
3. Confirm each native exists before enabling its menu item.
4. Test enabling and disabling toggles, including reload and game exit.
5. Verify unsupported functions fail safely and show a notification.
6. Do not test in online sessions or with other players.
