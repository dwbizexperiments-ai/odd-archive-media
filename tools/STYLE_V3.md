# Odd Archive v3 style (Dec 10, 2026) — read this before writing any spec

Modeled on @OddFrameFilms67 (218K subs): viewers watch the thing *work*, cuts every 2–3 s, no intro.
Our old videos averaged ~9 s watch time — the opening and the motion are the fix.

## Topics
Concrete machines, military and aviation, Cold War, engineering megaprojects, clever heists — anything with a
visual "why/how it works" answer. Prefer topics with public-domain MOVING footage on Wikimedia Commons
(NASA, US military, NARA, old newsreels). Check `python3 commons_search.py "<topic>" 10 video` before committing.

## Titles
"Why [specific thing] [did surprising thing]" or "How X becomes Y" — short, object first.
Examples: "Why the SR-71 Leaked Fuel on the Runway", "Why the Navy Pushed Its Own Helicopters Into the Sea".
Description = 6–9 specific hashtags (#shorts first) + image/clip credits line if any CC BY / CC BY-SA.

## Script
- NO title card (leave spec["title"] out). Beat 1 says the surprising thing in one sentence, mid-action.
- 160–200 spoken words, 61+ s. Short sentences. Explain the mechanism step by step, then a payoff line.
- End with just "Follow for more."

## Visuals (engine v3)
- Give most beats 2 `shots` so the picture changes every 2–3 s.
- Moving footage: download with `fastclip.py` (lines `name|File title|license|author` into clips/), then
  `{"clip": "clips/x.webm", "clip_start": 12, "mode": "card"}`. Low-res (<1080 wide) footage → mode "card"
  (full-width on blurred copy). Only ≥1080p footage → mode "full". Scan a long film with ffmpeg frame grabs
  every ~25 s to find good shots and their start times; avoid title cards and close-ups of identifiable people.
- Stills: `fastdl.py` (1280px thumbs straight from upload.wikimedia.org — the Commons API 429s).
  Big stills → `"mode": "full", "move": "parallax"` (2.5D depth move). Small/old ones → "card".
- `label` {"text","at":[x,y],"t"} and `arrow` {"from","to","t"} point at the part being explained.
- `stat` on 2–4 beats.

## Build
```
python3 engine.py videos/<n>/spec.json --stills   # voice + timing + one still per shot (~6 min)
python3 frames.py videos/<n>/spec.json            # frames from the existing voice, no re-voicing (~3 min)
python3 check.py videos/<n>/spec.json             # duration + whisper diff vs script
```
Look at the stills contact sheet before frames.py. For any non-number word diff, re-transcribe that beat with
faster-whisper small.en; if the narration really garbled it, reword the line and re-run --stills.
