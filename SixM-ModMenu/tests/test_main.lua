-- SixM-ModMenu tests for ViceHook's official Lua test harness.
-- Copy SixM-ModMenu/main.lua and manifest.ini into a template project's mod/ folder,
-- then copy this file to that project's tests/test_main.lua and run: vh test <project-folder>.

test("main page and navigation entries are present", function()
  fake.load("mod")
  local labels = fake.labels("SixM-ModMenu")
  eq(labels[1], "Vehicle tools")
  eq(labels[2], "Style & emotes")
  eq(labels[3], "World tools")
  eq(labels[4], "Diagnostics")
  eq(labels[5], "About SixM-ModMenu")
end)

test("Page Up opens the mod page", function()
  fake.load("mod")
  eq(fake.press("PAGEUP"), true, "Page Up hotkey registered")
  ok(fake.opened, "Page Up should open the mod page")
end)

test("repair asks ViceHook to repair the current vehicle", function()
  fake.load("mod")
  fake.enter(fake.vehicle(0x1234))
  fake.select("SixM-ModMenu: Vehicle", "Repair current vehicle")
  eq(#fake.called("VEHICLE::SET_VEHICLE_FIXED"), 1, "repair native calls")
end)

test("clean asks ViceHook to clear vehicle dirt", function()
  fake.load("mod")
  fake.enter(fake.vehicle(0x1234))
  fake.select("SixM-ModMenu: Vehicle", "Clean current vehicle")
  eq(#fake.called("VEHICLE::SET_VEHICLE_DIRT_LEVEL"), 1, "clean native calls")
end)

test("paint page exposes six cosmetic presets", function()
  fake.load("mod")
  local labels = fake.labels("SixM-ModMenu: Paint")
  eq(#labels, 7, "six presets and one information row")
  eq(labels[1], "RX Purple")
  eq(labels[6], "Sunset Gold")
end)

test("paint preset applies a cosmetic body colour to the current vehicle", function()
  fake.load("mod")
  local car = fake.vehicle(0x1234)
  fake.enter(car)
  fake.select("SixM-ModMenu: Paint", "RX Purple")
  ok(car.paint and car.paint[1], "body paint slot should receive a preset")
end)

test("speed HUD draws a km/h readout while in a vehicle", function()
  fake.natives["ENTITY::GET_ENTITY_SPEED"] = function() return 10 end
  fake.load("mod")
  fake.enter(fake.vehicle(0x1234))
  fake.frame()
  local found = false
  for _, draw in ipairs(fake.draws) do
    if draw.kind == "text" and draw.text == "36 km/h" then found = true end
  end
  ok(found, "expected 36 km/h HUD text")
end)
