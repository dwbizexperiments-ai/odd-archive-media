# r3d KIT — reusable 3D library for Odd Archive + the Transportation / Infrastructure channels

Everything lives in `r3d/kit/`. Real-world metres, Y up, vehicles face **+x**. Every builder returns a `THREE.Group`.
Most new shorts need **no new JavaScript**: write `spec.json` (narration + sets + actors + one shot per beat) and run
`~/tools/kitshort.sh <videodir> --preview` (stills contact sheet in ~20 s) then `~/tools/kitshort.sh <videodir> <mp3>` (24 fps final).

## Files
| file | what |
|---|---|
| kit_base.js | `K` namespace: noise, materials, canvas textures `K.T.*`, lighting presets `K.env()`, terrain, animated sea, auto-framing `K.fit`, geometry helpers, instancing, x-ray / cutaway, tickers |
| kit_vehicles.js | road, rail, air, sea, submarine, rocket (`K.veh.*`) + smoke, wakes, `K.follow` |
| kit_structures.js | people, nature, roads/rail/rivers, buildings (`K.bld.*`), bridges (`K.bridge.*`), power + industry, construction, street furniture |
| kit_sets.js | 16 complete, animated environments (`K.set.*`) |
| runner.js | turns `spec.json` into shots (camera templates, motion, fx, overlays) |
| gallery.js + gal_*.js | QA contact sheets: `~/tools/gal.sh kit/gal_sets.js sets` → /tmp/gal_sets.jpg |

## Lighting presets — `K.env(name)`
day · golden · dusk · night · overcast · storm · dawn · studio · xray · blueprint · underwater · space

## Sets — `K.set.<name>(opts)` (16)
Each has `userData.anchors` (camera targets, use as `"@name"`), `userData.paths` (motion curves, `"@name"`), and named objects (use as `"$name"` / `"$name.2"`).
| set | contents | anchors / objects / paths |
|---|---|---|
| ocean `{coast, ships, amp, clouds}` | animated sea, clouds, gulls, coastline, passing ships | `$sea` |
| port | quay, 5 STS cranes (animated), container ship, ~900 stacked boxes, trucks, warehouses, tugs, skyline | `@ship @cranes @stacks @city`, `$ship $cranes.N` |
| airport | runway (lights), taxiways, terminal + jet bridges + parked jets, tower, hangars, car park, city, forest | `@runway @terminal @tower`, `$planes.N $taker`, path `@takeoff`, fx `takeoff:[a,b]` |
| railway `{electric}` | 4 curved tracks, train shed station, catenary, signals, town, forest, road | `@station @line`, paths `@main @lines` (use `i`) |
| highway | 4-ramp cloverleaf, elevated road, sign gantries, 70 moving cars/trucks, suburbs, offices | `@interchange`, paths `ew ns ramps` |
| city `{n, block, hMax, river, lit}` | grid of towers (height falls off from centre), park, moving traffic, river | `@center @river` |
| town19 | 1890s main street: shop signs, plank walks, gas lamps, telegraph poles, horse carts, walking period crowd, churches | `@street` |
| damValley | canyon, arch dam, reservoir, river, pylons + power line, powerhouse, crest road | `@dam @reservoir @downstream`, `$dam` |
| countryside | rolling patchwork fields, road, railway, 9 spinning wind turbines, farms, woods, birds | `@fields @wind`, paths `@road @rail` |
| mountains | snowy valley, tunnel portal, road, pine forest | `@peak @portal` |
| desert | dunes + mesas, highway, telegraph poles | `@road` |
| launch | pad, rocket, service tower, lightning masts, water tower, palms, beach, sea | `@pad`, `$rocket` |
| underwater | sea floor, rocks, coral, swaying kelp, 4 fish schools, light shafts | `@floor` |
| globe | textured Earth + atmosphere; `pin(lat,lon)`, `arc(a,b)` (grow), `ll()` | use shot `globe` |
| interior `{style: victorian|modern|factory, w, d, h}` | panelled study / modern office / brick factory hall: windows with light, desk, chair, bookshelf, lamp, rug, machines, roof trusses, workers | `@center @desk` |
| stage `{plinth, grid, col}` | neutral floor + grid for object explainers (studio / blueprint / xray) | `@center` |

## Vehicles — `K.veh.*`
- **Road** `car(col, sedan|suv|hatch|van|taxi|police|vintage)` · `bus(col)` · `truck(semi|box|tanker|dump|flatbed, col)` · `container(col)`
- **Rail** `railcar(passenger|boxcar|hopper|tank|flat|container|loco|hst|hstEnd|steam|tender)` · `train([types])` → `userData.place(curve, s)`, `spin(t)`
- **Air** `airliner(narrow|wide|jumbo, {tail, stripe})` → `setGear(0..1)`, `groundY`, `len` · `propPlane()` · `helicopter()`
- **Sea** `ship(container|tanker|bulk|cruise|ferry|tug|liner|clipper|warship|carrier|fishing|yacht|lake, {seed, wake})`
- **Special** `submarine({internals})` (ballast tanks + compartments for x-ray) · `rocket(saturn|modern|small)` (flame)
- helpers `K.smoke`, `K.wake`, `K.lattice(h, w, col)`, `K.follow(obj, curve, u, y, bank)`

## Structures
- **People/nature** `K.person({hat: hard|top|bowler|cap, vest, dress, child, top, bottom})` (walk/wave) · `K.crowd(n, area)` · `K.forest(items, decid|pine|autumn|dry)` · `K.scatter(n, [w,d], avoidFn, seed)` · `K.palm`
- **Linear** `K.road(curve, lanesEachWay)` · `K.rail(curve)` · `K.river(curve, w)` · `K.ribbon`
- **Buildings** `K.bld.tower(w,d,h,{crown: flat|setback|spire, lit})` · `house` · `historic(floors,w,d,{sign})` · `warehouse` · `hangar` · `factory` · `church` · `station` · `terminal` · `controlTower` · `lighthouse` · `K.cityBlock(w,d,{hMax,lot,density})`
- **Bridges** `K.bridge.suspension | cableStayed | arch | truss | viaduct({stone}) | bascule` (`userData.open(k)`)
- **Power/industry** `K.dam` · `K.windTurbine` (spin) · `K.pylon` + `K.powerLine` · `K.coolingTower` · `K.powerPlant` · `K.tank` · `K.silo` · `K.oilRig`
- **Construction/street** `K.towerCrane` · `K.gantryCrane` · `K.excavator` · `K.trafficLight` (set) · `K.streetLight` · `K.signGantry` · `K.tunnelPortal` · `K.helipad`


## Military + infrastructure extras — `kit_military.js` (added Dec 15 2026)
General shapes only, for history and how-it-works explainers (no weapons detail).
- Vehicles: `K.veh.fighter({col, burner, twinTail})` (setGear, burner) · `K.veh.warbird({col})` (spin prop) · `K.veh.tank({col, len, barrel})` (`userData.aim(rad)`) · `K.veh.jeep()`
- Structures: `K.bld.starFort({r, points, moat, flag})` · `K.bld.bunker()` · `K.bld.castle({w, h})` · `K.bld.shelter()` (hardened aircraft shelter)
- Sets:
  - `airbase` — runway, shelters with jets, hangars, tower, fence, pine forest; `$taker` + fx `takeoff:[a,b]` (afterburner); anchors `@runway @shelters @tower`
  - `navalBase` — piers with warships and a carrier, warehouses, cranes; `@carrier @piers`
  - `fortress` — star fort on a coast, sailing ships, town; `@fort`
  - `bridgeBay {type: suspension|cableStayed|arch|truss, span}` — big bridge over a strait, hills, city, moving traffic, ships; `@bridge @tower @city`, `$bridge`
  - `tunnelSection {r, depth}` — cut-away ground layers with a tunnel boring machine (rotating cutter head) under a river; `@tunnel @river @face`, `$tbm`

## spec.json (scene part)
```json
{"slug": "how_x_works", "title": {"top": "HOW IT WORKS", "big": "Short Title"},
 "sets":   {"port": ["port", {"env": "golden"}]},
 "actors": {"truck": {"make": "K.veh.truck('semi', 0xc0392b)", "set": "port", "p": [-250, 0, -75], "ry": 0},
            "sub":   {"make": "K.veh.submarine({internals: true})", "set": "*"}},
 "beats": [
  {"say": "narration…", "set": "port", "env": "golden", "shot": {"t": "reveal", "at": "$ship"}},
  {"say": "…", "tag": "LABEL", "stat": {"big": "30 / HOUR", "sub": "PER CRANE"},
   "pins": [{"text": "SPREADER", "at": "$cranes.2", "top": false, "off": [0, -8, 40]}],
   "move": {"truck": {"from": [-300,0,-75], "to": [-200,0,-75]}},
   "fx": {"xray": {"sub": [0, 1]}, "cut": {"sub": {"axis": "x", "from": 60, "to": -60}}, "gear": {"plane": [1, 0]}},
   "shot": {"t": "track", "at": "truck", "off": [-18, 7, 14]}}]}
```
`set` / `env` carry over from the previous beat. Beat 0 never shows a stat box (title is there). `fog` (number) thins or thickens haze per beat.
`code` (string) = escape hatch JS run every frame with `(u, t, A, B, SETS, K, THREE)`.

### Targets (`at`)
`"actorId"` · `"@anchor"` (set anchor) · `"$object"` / `"$object.N"` (set object) · `[x, y, z, radius]` · `["a", "b"]` (frame several actors).

### Camera templates (`shot.t`) — any numeric param may be `[from, to]`
| t | does | key params |
|---|---|---|
| orbit | auto-framed orbit | `az el fill fov r off` |
| push / pull | slow push-in / pull-out | same |
| reveal | tight → wide crane-up (great hook / payoff) | same |
| low | hero low angle | same |
| top | overhead | same |
| dolly | explicit camera path (2 pts = line, 3+ = curve) | `p:[[..],[..]] l: target or [[..],[..]] fov linear` |
| track | rides with a moving actor | `at off:[back, up, side] az lookOff r` |
| chase | behind a moving actor | `at r` |
| flyby | slides past a target | `at az d len h` |
| still | locked-off | `p l` or `az el fill` |
| globe | fly between two lat/lon | `a:[lat,lon] b d:[3,2.2] tilt` |

### Motion (`move`)
`{"path": "@takeoff" | [[x,y,z],…], "u": [0,1], "y": 0, "bank": 0, "i": lineIndex}` or `{"from": [..], "to": [..]}`; `"rise": [a, b]` adds height.

### FX (`fx`)
`xray {id:[a,b]}` · `cut {id:{axis, from, to}}` · `gear {id:[a,b]}` · `open {id:[a,b]}` (bascule bridge) · `grow {id:[a,b]}` (globe arcs) · `takeoff [a,b]` (airport set).

## Speed / cost notes
- Final renders at **24 fps** (`FPS=30` to override). 60 s short ≈ 1,440 frames.
- `--preview` renders one still per beat: check framing before spending a voice generation.
- Big sets are instanced (containers, cars, trees, crowds, fish) so the scene count stays low.


## Additions Dec 15 2026 (evening) - `kit_rail_bridge.js`, `kit_batch2.js`, `kit_batch3.js`
Each set/vehicle below is driven from a beat's `code` string. Call `SETS.<id>.userData.st({t, ...})` every beat; anything left out returns to its default.
See the matching spec in `specs/` for working camera positions.
| piece | what | controls |
|---|---|---|
| `K.veh.brakeTrain([types], cols)` | freight or steam train with working air-brake gear under each car | `A.tr.userData.at(SETS.rail, s)` places it; `.ghost(0..1)` x-rays the bodies; `.brk({p, tank, b, flow, dist})` (numbers or `i => n`) |
| `K.railDressing()` | hills, trees, poles, grain elevators, workers for the `railway` set | actor, always visible |
| `K.puffs()` `K.rain()` | steam/dust burst, rain around the camera | `.userData.upd(p, k, t)` / `.userData.fall(t)` |
| set `strait {cut}` | Akashi-style suspension bridge; `cut` shows water, rock and a fault | `stage: none, towers, cables, girder, full`, `grow, shift, quake, fault, shake, amp, swing` |
| set `ice {cut}` + `K.veh.icebreaker()` | ice sheet that breaks as the ship moves | `K.B2.ride(ship, set, x, climb, t, {bub, roll})`; use env `arctic` |
| `K.veh.heliPro()` | helicopter with working swashplate, rods and blade pitch | `.userData.st({psi, coll, tilt, disc, blur, color, vis})` |
| set `barrier` | Maeslant-style storm gates, port, polder | `close, sink, surge, amp, ships` |
| set `flood` | flooded village, 1953 style | none |
| set `islandAirport {cut}` | island airport; `cut` shows fill, clay, sand drains | `sink, drains, dk, drops, amp` |
| set `jackHall` | basement hall of columns on jacks | `lift: i => 0..1`, `plates: i => n` |
| `K.veh.c54()`, set `airlift` | 4-engine transport; city airfield with children at the fence | `cheer, candy` |
| set `mapTable` | 1948 Germany map with land routes and air corridors | `cut, cor` |
| `K.veh.dazzleShip(seed, cols, plain)`, `K.veh.uboat()`, `K.periscope()`, set `dazzleStudio` | dazzle-painted ships, submarine, periscope view, model studio | call `.userData.sync()` on a dazzle ship after moving it |
| shot `car` | camera locked to one train car | `at, car, off, look, fov`; pins can use `"tr#5"` |

Fixes: `env` and `set` now carry over between beats; a beat's caption `show` text no longer reaches the runner as a list of actors; `fog` per beat works.
Notes: call `K.near(20)` in aerial shots to stop flicker. Run one render at a time; two large sets plus a render can run out of memory.
setup.sh prints a chatterbox error on new containers. It is harmless: that voice engine is no longer used.

## WWII + Spain extras — `kit_batch4.js` (added Dec 15 2026)
- `K.set.medTable` — Mediterranean campaign map (real coastline, `assets/med_map.jpg`) with tank markers, boats and arrows. `SETS.m.userData.st({t, mv:0..1 (tanks to Sardinia/Greece), real:0..1 (blue arrow to Sicily), fake:0..1, ring:bool, boats:0..1})`. Units: map is 200 wide; Sicily (19,12), Sardinia (-4.5,-3), Greece (54,4), Huelva (-77,14).
- `K.set.warOffice` — 1940s office: wall map, desk, typewriter, phone, lamps, officers, uniform on a dress form; `@map @form @desk`. Use `K.near(0.1)`.
- `K.set.pocketLitter` — desk top in cm: belongings at x=0, briefcase + letters at x=300, letter + eyelash + magnifier at x=600. `st({mag, lash, ring})`.
- `K.set.spanishCoast {env, d}` — fishing village, beach, pines, boats. `K.B4.seaY(t,x,z)+0.05` keeps small floating props on the waves near the origin.
- `K.set.cemetery` — white walls, cypresses, headstone; `st({add:0..1})` reveals the second inscription.
- Props: `K.B4.case(upright)` · `K.B4.cap()` · `K.B4.chain(pts)` · `K.B4.skiff({man, sail, col})` · `K.B4.flotsam()` · `K.B4.deckParty()` · `K.B4.paper(w,h,draw)`
