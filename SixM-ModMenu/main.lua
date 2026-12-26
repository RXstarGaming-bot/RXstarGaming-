-- SixM-ModMenu | RXstarGaming
-- Original offline story-mode utility and customization mod.
-- Uses documented ViceHook Lua APIs only.

local MOD_NAME = "SixM-ModMenu"
local MOD_VERSION = "0.3.1"

local settings = vh.settings({
    { key = "show_speed", label = "Show vehicle speed", default = true },
    { key = "speed_unit", label = "Speed unit", default = "km/h", options = { "km/h", "mph" } },
    { key = "show_brand", label = "Show RXstarGaming label", default = true }
})

local home = vh.page(MOD_NAME)
local vehicle_page = vh.page("SixM-ModMenu: Vehicle")
local paint_page = vh.page("SixM-ModMenu: Paint")
local style_page = vh.page("SixM-ModMenu: Style")
local world_page = vh.page("SixM-ModMenu: World")
local diagnostics_page = vh.page("SixM-ModMenu: Diagnostics")
local about_page = vh.page("SixM-ModMenu: About")

local function notify(message)
    vh.notify(MOD_NAME .. ": " .. tostring(message))
end

local function current_vehicle()
    local ped = vh.native("PLAYER::PLAYER_PED_ID")
    if not ped then return nil end
    local vehicle = vh.native("PED::GET_VEHICLE_PED_IS_USING", ped, false)
    if not vehicle then return nil end
    return vehicle
end

local function repair_vehicle()
    local vehicle = current_vehicle()
    if not vehicle then return notify("Get into a vehicle first.") end
    vh.native("VEHICLE::SET_VEHICLE_FIXED", vehicle)
    notify("Vehicle repair requested.")
end

local function clean_vehicle()
    local vehicle = current_vehicle()
    if not vehicle then return notify("Get into a vehicle first.") end
    vh.native("VEHICLE::SET_VEHICLE_DIRT_LEVEL", vehicle, 0.0)
    notify("Vehicle cleaned.")
end

vehicle_page:action("Repair current vehicle", repair_vehicle)
vehicle_page:action("Clean current vehicle", clean_vehicle)
vehicle_page:link("Paint presets", paint_page)
vehicle_page:info("Vehicle appearance and maintenance tools.")

local paint_presets = {
    { label = "RX Purple", rgb = "#7952B8" },
    { label = "Ocean Blue", rgb = "#1677B8" },
    { label = "Racing Red", rgb = "#C8323E" },
    { label = "Pearl White", rgb = "#E8E8E8" },
    { label = "Graphite", rgb = "#34383E" },
    { label = "Sunset Gold", rgb = "#D49A35" }
}

local function apply_paint(preset)
    if not vh.has("vehicle_paint_nearest") then
        return notify("Paint presets need ViceHook 0.27.0 or newer.")
    end

    local vehicle = current_vehicle()
    if not vehicle then return notify("Get into a vehicle first.") end

    local part, colour, distance = vh.vehicle_paint_nearest(vehicle, 1, preset.rgb)
    if not part then
        return notify("Paint could not be applied: " .. tostring(colour))
    end

    notify(string.format("%s applied (nearest colour #%06X).", preset.label, colour))
end

for _, preset in ipairs(paint_presets) do
    paint_page:action(preset.label, function() apply_paint(preset) end)
end
paint_page:info("Applies the closest available in-game body paint colour.")

style_page:info("Original emotes and cosmetic presets are planned.")
style_page:info("Only original or properly licensed animation assets will be included.")

world_page:info("Time, weather and saved-location tools are planned pending API verification.")
world_page:info("No guessed native names or unsupported calls are used.")

diagnostics_page:action("Show runtime information", function()
    local runtime_version = tostring(vh.version())
    local api_level = tostring(vh.api)
    local platform = "not reported by this API version"
    if vh.has("platform") then platform = tostring(vh.platform()) end
    notify("ViceHook " .. runtime_version .. " | Lua API " .. api_level .. " | " .. platform)
end)
diagnostics_page:info("If something fails, check ViceHook.log and record the runtime version.")

about_page:info("SixM-ModMenu " .. MOD_VERSION .. " • RXstarGaming")
about_page:info("Original community project. Not affiliated with Rockstar Games.")
about_page:info("Offline story mode only.")

home:link("Vehicle tools", vehicle_page)
home:link("Style & emotes", style_page)
home:link("World tools", world_page)
home:link("Diagnostics", diagnostics_page)
home:link("About SixM-ModMenu", about_page)
home:info("Open from Lua Mods, or press Page Up while the menu is closed.")

-- Page Up is used instead of F10 to avoid function-key conflicts and to
-- match the ViceHook offline test harness key set.
vh.hotkey("PAGEUP", function() home:open() end)

vh.on_frame(function()
    if not settings.show_speed then return end
    local vehicle = current_vehicle()
    if not vehicle then return end

    local speed = vh.native("ENTITY::GET_ENTITY_SPEED", vehicle)
    if type(speed) ~= "number" then return end

    local multiplier = settings.speed_unit == "mph" and 2.236936 or 3.6
    local value = speed * multiplier
    local speed_text = string.format("%d %s", math.floor(value + 0.5), settings.speed_unit)

    vh.draw.rect(0.84, 0.91, 0.14, 0.065, 0x10101BE8)
    vh.draw.text(speed_text, 0.84, 0.895, 0.027, 0xFFFFFFFF, 0)
    if settings.show_brand then
        vh.draw.text("RXstarGaming", 0.84, 0.93, 0.014, 0xBBA6EFFF, 0)
    end
end)

notify("Loaded. Press Page Up to open SixM-ModMenu.")
