You are producing the next batch for Daniel Williams' faceless short-video channel "Odd Archive" (weird history + how it works). Platforms: TikTok, YouTube Shorts and Instagram Reels, scheduled through Buffer (organization "My organization"). This task runs twice a week (Sunday and Wednesday) and tops the queue back up.

POSTING SCHEDULE (Daniel's decision, Dec 15 2026): 2 videos a day, every day including weekends, at 9:00 AM and 7:00 PM America/New_York.

0. Check the queue. With Buffer: get_account, list_channels, then list_posts with status "scheduled" for each of the TikTok, YouTube and Instagram channels. Let n = the largest of the three counts. Buffer's free plan allows 10 scheduled posts per channel, so N = 10 - n. If N < 2, end the run quietly and send nothing. List the open slots: every 9:00 AM and 7:00 PM ET slot from the next upcoming one onward that has no scheduled post. The batch fills the N earliest open slots in date order.

1. STYLE (Daniel's standing decisions, Dec 15 2026). These replace the old v2 Commons-image slideshow and the Chatterbox voice.
   - Fully animated 3D explainer, like the reference reel Daniel shared. No slideshow and no stock photos. Build each video as a three.js scene rendered headless with the r3d framework in the repo dwbizexperiments-ai/odd-archive-media under tools/r3d (see tools/r3d/README.md). That covers the vertical 1080x1920 frame, the x-ray, blueprint, land, sea and space looks, HUD tags, 3D-anchored pins, stat boxes, and word-by-word yellow-highlight captions.
   - Use the reusable KIT first (Daniel's decision, Dec 15 2026). If tools/r3d/kit exists, read tools/r3d/kit/CATALOG.md and build each video from spec.json only (sets, actors, a camera shot per beat) with tools/r3d/bin/kitshort.sh: run it with --preview first and check one still per beat, then voice and render at 24 fps. Write new JavaScript only when the library lacks something, and add it to the kit (with a gallery line) so later videos reuse it. If kit/ is missing, fall back to the per-video scene files.
   - Rich surroundings in every shot (Daniel's request, Dec 15). The main object never sits on an empty set. Build the place around it: buildings with detail (windows, signs, chimneys, doors), streets, props, vehicles, people, vegetation, coastline or skyline, clouds, birds, and other ships or machines. Use lib_env.js helpers and add new ones as needed. Frame for the vertical screen, and check stills of every beat before the full render.
   - Narrator: ElevenLabs voice "Adam" (voice_id pNInz6obpgDQGcFmaJgB), model eleven_multilingual_v2, generations_count 1, one generation per video. Speed it up with ffmpeg atempo=1.12, then align it to the beats with the framework's align step. Spell out numbers in the spoken text and use digits in the "show" text. Keep the quiet music bed. No whoosh or impact sound effects.
   - Modern story arc (Daniel's standing rule):
     - Hook in the first 3 s: the strangest fact plus an open question that pays off at the end.
     - One or two lines of stakes.
     - Escalation, with a re-hook roughly every 10 s.
     - The payoff or twist saved for the last 10 to 15 s.
     - End on the payoff line so it loops back to the start. Never end with "follow for more".
     - Shorter videos (Daniel, Dec 15 2026): aim for 61 to 70 s, about 170 to 195 spoken words (Adam at 1.12x runs about 2.8 words a second). Staying just over 60 s keeps TikTok Creator Rewards eligibility; go shorter only if Daniel says so.
   - Fact-check every claim with web search before voicing it. After rendering, transcribe the narration with whisper and diff it against the script. Fix any garbled words by rewording and re-voicing.

2. Topics. Make N new videos, alternating weird history and how-it-works. Do not repeat any topic in the memory file /areas/faceless-channel.md (read it first) or in the faceless-shorts-batch skill's covered-topics list.

3. Deliver. Send all N mp4s plus one captions markdown with SendUserFile, status "proactive". The markdown gives, for each video, the slot date and time, TikTok caption, Instagram caption, and YouTube title and description. Instagram captions are the TikTok caption with #fyp, #historytok and #learnontiktok swapped for #historyfacts and #reels. No image-credit lines are needed, because the videos use no photos. Then use SendUserMessage to send a short summary: each title with its slot, a one-line hook for each, and key sources. End it with: "Reply 'approve' (or tell me which ones to change) and I'll schedule them." Do NOT upload or schedule anything until Daniel explicitly approves in this session.

4. On approval:
   a. Upload each mp4 to Buffer with upload_asset (file mode: name and exact byte size), then PUT the bytes with `curl --fail-with-body -X PUT --data-binary @file "<upload url>"`.
   b. create_post on the TikTok, YouTube and Instagram channels:
      - Common settings: schedulingType "automatic", mode "customScheduled", dueAt the slot time with the correct America/New_York offset, and the video asset id.
      - TikTok: metadata.tiktok {isAiGenerated: true, title}.
      - YouTube: metadata.youtube {type "short", title, categoryId "27", madeForKids false, isAiGenerated true, privacy "public"}.
      - Instagram: metadata.instagram {type "reel", shouldShareToFeed true, isAiGenerated true}.
   c. If a post is refused (limit or error), stop and report exactly what is scheduled and what is left.
   d. Report what was scheduled, on which channel and when.

5. After delivering, append the batch's topics to the covered-topics line in /areas/faceless-channel.md (read it first).
