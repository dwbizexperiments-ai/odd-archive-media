# r3d: Odd Archive 3D explainer framework

This is the animated, three.js-based style used for every Odd Archive short since Dec 15 2026. Each video is a vertical 1080x1920 scene rendered headless in Chromium with SwiftShader WebGL, then muxed with the ElevenLabs "Adam" narration and the engine's quiet music bed.

## Setup (fresh cloud session)

```bash
git clone --depth 1 https://github.com/dwbizexperiments-ai/odd-archive-media /tmp/oam
bash /tmp/oam/tools/setup.sh                 # installs engine deps into ~/channel (whisper, soundfile, fonts...)
mkdir -p ~/channel/r3d ~/tools
cp -r /tmp/oam/tools/r3d/* ~/channel/r3d/
cp ~/channel/r3d/bin/* ~/tools/ && chmod +x ~/tools/*.sh
cp ~/channel/r3d/bin/check.py ~/channel/ 2>/dev/null || true
# three.js 0.170 module build is included as three.module.min.js. If it is missing:
#   npm i three@0.170.0 && cp node_modules/three/build/three.module.min.js ~/channel/r3d/
```

Paths are absolute (`/root/channel/...`), so keep that layout. The fonts are referenced from `/usr/share/fonts/...` (Inter and Anton), which setup.sh installs. Playwright and Chromium are preinstalled in the cloud container; do not reinstall them.

## Files

- **core_head.html / core_tail.html:** the page shell.
  - core_head sets up the renderer, scene `S`, camera `cam` and lights (`hemi`, `sun`, `rim`).
  - Helpers: `clamp`, `sm`, `ease`, `lerp`, `hash`, `gradTex`, `radialTex`, `dotTex`, the ocean (`surfTop`, `surfUnder`, `waves`), `snow`, `shafts`, `bubbles`/`emit`, and camera helpers `look(px,py,pz,tx,ty,tz,fov)` and `orb(tx,ty,tz,dist,az,el,fov)`. In `orb`, az is measured from +x toward +z, in degrees.
  - `baseEnv(mode)` takes 'above', 'under', 'xray' or 'bp'.
  - core_tail draws the overlay: tags, 3D-anchored pins, stat boxes, word-by-word captions and the title on beat 0. It also defines `window.frame(t)`, which calls `resetScene(t)` and then every function in `window.preHooks`.
- **lib_world.js:** a globe with an Earth texture (`assets/earth.jpg`, NASA, public domain), `llv(lat,lon,r)`, `setArc`, `globePins`, storks and small birds, ground, trees, `landEnv()` and `worldReset()`.
- **lib_env.js:** set-dressing helpers.
  - Sky and nature: `makeClouds`, `makeMoon`, `makeCoast`, `makeLights`, `makeBirds`/`flapBirds`, `makePine`, `makePalm`, `makeBush`.
  - Buildings and textures: `winTex`, `makeCottage`, `makeSteeple`, `makeSign`/`makeSignTex`.
  - Vehicles and vessels: `makeSailboat`, `makeSteamer`, `makeCar`, `makeCart` (with a horse).
  - Street and industrial props: `makeLampPost`, `makePoleLine`, `makeLightTower`, `makeWaterTower`, `makeLattice`, `makeFence`.
  - `M(color, opts)` is a shorthand for MeshStandardMaterial.
- **scene_<topic>.js:** one per video. Each defines:
  - `TITLE {top, big}`.
  - The models.
  - `env(mode)`.
  - `shots[]`, one per narration beat. A shot is `(u, D, t) => ({tag, pins:[{text,pos}], stat:{big,sub,t0,tt}})`, where u is beat progress 0..1, D is the beat duration and t is global time.
  - Optionally `resetScene(t)`.
- **env_<topic>.js:** the surroundings layer for a scene. It wraps `env` with `const _e = env; env = function(m){ _e(m); ... }` and pushes animation into `window.preHooks`. **Every shot must have surroundings (Daniel's rule):** buildings with detail, streets, props, people, vegetation, coast or skyline, clouds, birds, and other ships or machines.
- **build.py:** `python3 build.py lib_env.js [lib_world.js] scene_x.js env_x.js out.html` concatenates head + files + tail.
- **render.js:** `node render.js page.html timing.json out.mp4 [--stills dir]`. Stills grabs one frame per beat at 60%, which is useful for checking framing before the full render. A full render runs at about 0.2 to 0.4 s per frame on 2 CPUs.

## Pipeline per video (bin/)

1. Write `~/channel/videos/<v>/spec.json` as `{slug, title{top,big}, beats:[{say, show?, img:"x"}]}`. `say` has numbers spelled out; `show` has digits for the captions.
2. Voice: ElevenLabs `creative_generate_speech`.
   - Voice: Adam (voice_id pNInz6obpgDQGcFmaJgB), model eleven_multilingual_v2, generations_count 1.
   - Prompt: the whole script, which is all the `say` lines joined.
   - Download the mp3 at once to `~/voices/<v>.mp3`, because the links expire in about 2 hours.
3. Write scene_<v>.js and env_<v>.js. Check stills with a fake timing file: `{"durs":[5,5,...],"words":[[],[],...]}`.
4. `~/tools/make3d.sh <v> "<scene files>" file:///root/voices/<v>.mp3` runs these steps:
   - atempo 1.12.
   - `align_audio.py`, which uses the engine's whisper aligner to produce build/narration.wav and timing.json.
   - build, render, and `mux3d.py` (music bed + narration).
   - Output: `videos/<v>/<slug>.mp4`.
   - Run one render at a time, serialized with flock; two at once run out of memory.
5. `~/tools/rerender.sh <v> "<scene files>"` re-renders visuals only, reusing the existing narration.
6. Checks:
   - `python3 ~/channel/check.py videos/<v>/spec.json` gives the whisper diff for the whole video.
   - `python3 ~/tools/beatcheck.py <build dir> 3,7` transcribes single beats.
   - `~/tools/finish.sh <v> <outname>` waits, checks, makes a contact sheet and copies the result to ~/out.
   - Reword and re-voice any garbled line.

## Story arc (standing rule)

- Hook in the first 3 s: the strangest fact plus an open question.
- One or two lines of stakes.
- Escalation, with a re-hook every ~10 s.
- The payoff saved for the last 10 to 15 s.
- End on the payoff line so it loops back to the start. Never end with "follow for more".
- Aim for 75 to 95 s.

## KIT (Dec 2026) — reusable library + spec-only shorts
`kit/` holds a reusable library of high-detail sets, vehicles, structures and camera templates for Odd Archive and the
planned Transportation and Infrastructure channels. **Read `kit/CATALOG.md` first.** New videos should normally be
written as `spec.json` only (narration + `sets` + `actors` + a `shot` per beat) and built with:

    bin/kitshort.sh <videodir> --preview        # one still per beat -> /tmp/prev_<dir>.jpg (check framing; no voice spent)
    bin/kitshort.sh <videodir> <adam.mp3>       # 1.12x speed-up, align, 24 fps render, music mux

Only write new JS when the library lacks something; add it to the kit (not to a one-off scene file) so later videos reuse it,
and add a gallery line (`kit/gal_*.js`, `bin/gal.sh`) to QA it. Length: MIN_LEN (default 0 for kitshort) and TAIL env vars.
