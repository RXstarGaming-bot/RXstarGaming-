extends Node2D
const STAGES = [
 ["Starfall Meadow", Color("#71d7b0"), 5200], ["Moonlit Village", Color("#8e9be8"), 5600],
 ["Crimson Keep", Color("#b95775"), 6100], ["Whispering Woods", Color("#4dba83"), 5900],
 ["Frostbite Peaks", Color("#9bd9ed"), 6300], ["Sunken Kingdom", Color("#48b8c8"), 6600],
 ["Clockwork City", Color("#d9a84f"), 6800], ["Witchlight Swamp", Color("#8c75bd"), 7000],
 ["Dragonbone Desert", Color("#e69a58"), 7300], ["Vampire Nocturne", Color("#743c78"), 7600],
 ["Skyrail Frontier", Color("#65a8db"), 7900], ["Celestial Garden", Color("#e58fb9"), 8200],
 ["Eclipse Citadel", Color("#4d477d"), 9000]
]
const HEROES = ["Akira","Ren","Kaito","Noah","Dante","Lucien","Kai","Riven","Ash","Viktor","Yuna","Mika","Sora","Hana","Aiko","Rei","Nami","Emi","Rin","Kaori","Vesper","Luna","Mira","Freya","Nyx"]
const GRAVITY = 1500.0
const SPEED = 330.0
const JUMP = -620.0
var stage_index = 0
var world_width = 5200.0
var player
var camera
var hp = 100
var coins = 0
var shards = 0
var attack_timer = 0.0
var skill_timer = 0.0
var touch = {}
var items = []
var hud
var coin_label
var info_label

func _ready():
 var save = ConfigFile.new()
 if save.load("user://anime_realms.cfg") == OK:
  stage_index = clampi(int(save.get_value("progress", "stage", 0)), 0, STAGES.size()-1)
 world_width = STAGES[stage_index][2]
 _build_world()
 _build_player()
 _build_hud()
 _build_touch_controls()
 queue_redraw()

func _build_world():
 var ground = StaticBody2D.new()
 var shape = CollisionShape2D.new()
 var rect = RectangleShape2D.new()
 rect.size = Vector2(world_width, 90)
 shape.shape = rect
 shape.position = Vector2(world_width/2, 650)
 ground.add_child(shape)
 add_child(ground)
 for i in range(int(world_width/440)):
  var x = 220 + i*440
  var platform = ColorRect.new()
  platform.color = STAGES[stage_index][1].darkened(0.24)
  platform.size = Vector2(230, 22)
  platform.position = Vector2(x, 470-(i%3)*55)
  add_child(platform)
  _add_pickup(Vector2(x+90, platform.position.y-34), "coin")
 for i in range(18):
  _add_enemy(Vector2(350+i*270, 570))
 for i in range(9):
  _add_pickup(Vector2(600+i*520, 570), "shard")
 _add_pickup(Vector2(world_width-280, 570), "portal")

func _build_player():
 player = CharacterBody2D.new()
 player.position = Vector2(160, 560)
 var col = CollisionShape2D.new()
 var capsule = CapsuleShape2D.new()
 capsule.radius = 19
 capsule.height = 74
 col.shape = capsule
 player.add_child(col)
 var body = Polygon2D.new()
 body.color = Color("#f4d7ff")
 body.polygon = PackedVector2Array([Vector2(-19,-32),Vector2(19,-32),Vector2(16,18),Vector2(0,34),Vector2(-16,18)])
 player.add_child(body)
 var hair = Polygon2D.new()
 hair.color = Color("#4c2c79")
 hair.polygon = PackedVector2Array([Vector2(-20,-27),Vector2(-15,-43),Vector2(12,-43),Vector2(21,-24),Vector2(9,-30),Vector2(-4,-25)])
 player.add_child(hair)
 add_child(player)
 camera = Camera2D.new()
 camera.position_smoothing_enabled = true
 camera.position_smoothing_speed = 5
 camera.limit_left = 0
 camera.limit_right = int(world_width)
 camera.limit_bottom = 720
 player.add_child(camera)

func _add_enemy(pos):
 var enemy = Area2D.new()
 enemy.position = pos
 enemy.set_meta("hp", 2)
 var col = CollisionShape2D.new()
 var circle = CircleShape2D.new()
 circle.radius = 25
 col.shape = circle
 enemy.add_child(col)
 var art = Polygon2D.new()
 art.color = Color("#9c4d75")
 art.polygon = PackedVector2Array([Vector2(-23,-20),Vector2(23,-20),Vector2(18,20),Vector2(-18,20)])
 enemy.add_child(art)
 add_child(enemy)
 enemy.add_to_group("enemies")

func _add_pickup(pos, kind):
 var item = Area2D.new()
 item.position = pos
 item.set_meta("kind", kind)
 var col = CollisionShape2D.new()
 var circle = CircleShape2D.new()
 circle.radius = 22
 col.shape = circle
 item.add_child(col)
 var art = Polygon2D.new()
 art.color = Color("#ffe27a") if kind == "coin" else (Color("#79f0ed") if kind == "shard" else Color("#eaa2ff"))
 art.polygon = PackedVector2Array([Vector2(0,-18),Vector2(14,0),Vector2(0,18),Vector2(-14,0)])
 item.add_child(art)
 add_child(item)
 items.append(item)

func _build_hud():
 hud = CanvasLayer.new()
 add_child(hud)
 var panel = PanelContainer.new()
 panel.position = Vector2(18,16)
 panel.custom_minimum_size = Vector2(420,100)
 hud.add_child(panel)
 var box = VBoxContainer.new()
 panel.add_child(box)
 var title = Label.new()
 title.text = "WORLD 01 • " + STAGES[stage_index][0]
 box.add_child(title)
 coin_label = Label.new()
 box.add_child(coin_label)
 info_label = Label.new()
 info_label.text = "Explore, defeat shadowlings and collect glowing drops."
 box.add_child(info_label)
 var hint = Label.new()
 hint.text = "A/D move • Shift run • Space jump • J hit • K/L skills • E interact"
 hint.position = Vector2(18,124)
 hud.add_child(hint)

func _build_touch_controls():
 var layer = CanvasLayer.new()
 add_child(layer)
 var left = ["←","→","RUN","JUMP"]
 var right = ["HIT","SKILL 1","SKILL 2","TAKE"]
 for i in range(4):
  _add_button(layer,left[i],Vector2(20+(i%2)*82,555+int(i/2)*76))
  _add_button(layer,right[i],Vector2(925+(i%2)*150,555+int(i/2)*76))

func _add_button(layer,label,pos):
 var b = Button.new()
 b.text = label
 b.position = pos
 b.size = Vector2(132,62)
 b.button_down.connect(func(): touch[label] = true)
 b.button_up.connect(func(): touch[label] = false)
 layer.add_child(b)

func _down(key):
 return Input.is_key_pressed(key)

func _process(delta):
 attack_timer = maxf(0,attack_timer-delta)
 skill_timer = maxf(0,skill_timer-delta)
 if not is_instance_valid(player): return
 var dir = 0.0
 if _down(KEY_A) or _down(KEY_LEFT) or touch.get("←",false): dir -= 1
 if _down(KEY_D) or _down(KEY_RIGHT) or touch.get("→",false): dir += 1
 var run = _down(KEY_SHIFT) or touch.get("RUN",false)
 player.velocity.x = dir*SPEED*(1.5 if run else 1.0)
 if (_down(KEY_SPACE) or touch.get("JUMP",false)) and player.is_on_floor():
  player.velocity.y = JUMP
 if not player.is_on_floor(): player.velocity.y += GRAVITY*delta
 player.move_and_slide()
 player.position.x = clampf(player.position.x,35,world_width-35)
 if (_down(KEY_J) or touch.get("HIT",false)) and attack_timer <= 0:
  _attack(1)
  attack_timer = 0.32
 if (_down(KEY_K) or touch.get("SKILL 1",false)) and skill_timer <= 0:
  _attack(2)
  skill_timer = 1.8
 if (_down(KEY_L) or touch.get("SKILL 2",false)) and skill_timer <= 0:
  _attack(3)
  skill_timer = 2.4
 if _down(KEY_E) or touch.get("TAKE",false): _interact()
 camera.global_position.x = lerpf(camera.global_position.x,player.global_position.x+170,0.08)
 coin_label.text = "♥ %d     ✦ %d     Shards %d" % [hp,coins,shards]

func _attack(power):
 var radius = 110.0 if power == 1 else 220.0
 var damage = 1 if power == 1 else 2
 for enemy in get_tree().get_nodes_in_group("enemies"):
  if is_instance_valid(enemy) and enemy.global_position.distance_to(player.global_position) < radius:
   var remaining = int(enemy.get_meta("hp"))-damage
   if remaining <= 0:
    _add_pickup(enemy.global_position,"coin")
    enemy.queue_free()
   else:
    enemy.set_meta("hp",remaining)
    enemy.modulate = Color("#ffb1d2")

func _interact():
 for item in items:
  if is_instance_valid(item) and item.global_position.distance_to(player.global_position)<105:
   var kind = item.get_meta("kind","coin")
   if kind == "coin": coins += 10
   elif kind == "shard": shards += 1
   elif kind == "portal":
    if stage_index < STAGES.size()-1:
     stage_index += 1
     var save = ConfigFile.new()
     save.set_value("progress", "stage", stage_index)
     save.save("user://anime_realms.cfg")
     get_tree().reload_current_scene()
    else: info_label.text = "All 13 realms cleared!"
   item.queue_free()
   info_label.text = "Collected: " + str(kind).capitalize()
   return

func _draw():
 var theme = STAGES[stage_index][1]
 draw_rect(Rect2(Vector2.ZERO,Vector2(world_width,650)),theme.lightened(0.25))
 for i in range(int(world_width/360)+1):
  var x = i*360
  draw_circle(Vector2(x+100,390),95+(i%3)*18,theme.darkened(0.12))
  draw_rect(Rect2(x,605,360,45),theme.darkened(0.35))
 draw_rect(Rect2(0,650,world_width,70),Color("#302c4b"))
