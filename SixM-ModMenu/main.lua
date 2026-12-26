-- SixM-ModMenu
-- Original offline single-player menu for a compatible ViceHook Lua runtime.
-- API calls are guarded; unsupported functions are not guessed or silently invoked.

local MOD_NAME = "SixM-ModMenu"
local state = {
    god_mode = false,
    wanted_zero = false,
}

local function notify(message)
    if vh and vh.notify then
        vh.notify("SixM-ModMenu: " .. tostring(message))
    end
end

local function native(name, ...)
    if not (vh and vh.native) then
        notify("Native API unavailable in this runtime.")
        return nil
    end

    local ok, result = pcall(vh.native, name, ...)
    if not ok then
        notify("This game build does not expose " .. name)
        return nil
    end
    return result
end

local function player_ped()
    return native("PLAYER::PLAYER_PED_ID")
end

local function set_god_mode(enabled)
    local ped = player_ped()
    if not ped then return end

    local result = native("ENTITY::SET_ENTITY_INVINCIBLE", ped, enabled == true)
    if result == nil then
        notify("God Mode could not be applied on this build.")
        return
    end

    state.god_mode = enabled == true
    notify(state.god_mode and "God Mode ON (offline)" or "God Mode OFF")
end

local function restore_health()
    local ped = player_ped()
    if not ped then return end

    local max_health = native("ENTITY::GET_ENTITY_MAX_HEALTH", ped)
    if type(max_health) ~= "number" then
        notify("Health restore is not available on this build.")
        return
    end

    native("ENTITY::SET_ENTITY_HEALTH", ped, max_health, 0)
    notify("Health restored")
end

local function clear_wanted_level()
    local player = native("PLAYER::PLAYER_ID")
    if player == nil then return end

    native("PLAYER::SET_PLAYER_WANTED_LEVEL", player, 0, false)
    native("PLAYER::SET_PLAYER_WANTED_LEVEL_NOW", player, false)
    state.wanted_zero = true
    notify("Wanted level cleared")
end

local function build_menu()
    if not (vh and vh.page) then
        return
    end

    local page = vh.page(MOD_NAME)

    page:action("God Mode: ON", function()
        set_god_mode(true)
    end)

    page:action("God Mode: OFF", function()
        set_god_mode(false)
    end)

    page:action("Restore Health", restore_health)
    page:action("Clear Wanted Level", clear_wanted_level)

    page:action("Money Options (not ready)", function()
        notify("Disabled: no verified supported money API for this build yet.")
    end)

    page:action("Unlock Everything (not ready)", function()
        notify("Disabled: requires a verified wardrobe/unlock API and save-safety tests.")
    end)

    page:action("Dances & Emotes (coming soon)", function()
        notify("Original/authorized animation pack is being prepared.")
    end)

    page:action("Vehicle Tools (coming soon)", function()
        notify("Vehicle API compatibility is being checked.")
    end)

    page:action("World & Teleports (coming soon)", function()
        notify("World API compatibility is being checked.")
    end)
end

local ok, err = pcall(build_menu)
if not ok then
    notify("Menu failed to initialize: " .. tostring(err))
end
