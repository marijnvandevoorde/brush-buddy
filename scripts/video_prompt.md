# Buddy art: prompts

## Todo

1 buddy still to make: the genie. Same steps as "Making a new buddy".

- [ ] Picker search: with this many buddies the picker needs one.
- [ ] Genie (neither, magic)

#### Genie (neither, magic)

Flow refuses `genie.png` (the lamp genie) whatever the prompt; Kling would do it but costs credits (and its free tier is non-commercial). So: animate the wish-maker `genie-wish-maker.jpg` in Flow, with it as first AND last frame.

Video:

```
Animate this exact cute 3D Pixar-style little character with the big teal turban and orange vest, floating on a soft puff of golden sparkle-cloud and holding a tiny glowing star; keep its design, colors and style identical, and do not add any pink. Fixed camera, no camera movement, no zoom. It bobs gently on its cloud, tosses the little star up into the air, does one happy loop-the-loop, catches the star, which bursts into a puff of golden sparkles, then waves hello with a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole character, the star at the top of its toss and the loop-the-loop stay fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

## Status

52 buddies are in the app. The last one, the genie, is under Todo.

Balance: 13 girls / 14 boys / 25 neither. With the genie: 13 / 14 / 26.

- Girls: fairy, unicorn, girl dentist, girl superhero, astronaut, princess, mermaid, skateboarder, police officer, explorer, chef, ballerina, doctor.
- Boys: boy dentist, boy superhero, pirate, ninja, wizard, knight, dragon, soccer player, firefighter, cowboy, builder (redone as a boy, same key), race car driver (`racer`), nurse, zookeeper.
- Neither: puppy, dolphin, panda, dinosaur, robot, kitten, lion cub, penguin, gymnast monkey, planet, capybara, axolotl, ghost, bunny, fox, koala, sloth, owl, bear cub (`bear`), elephant, giraffe, yeti, phoenix, rainbow cloud (`rainbow`), star.

## Making a new buddy

1. Still in Gemini. Attach `art/stills/ref-fairy.png` and `art/stills/ref-boy-super.png` as style reference (with the fairy alone everything came out girly). Spell out the gender (or that it has none) and the colours: without "no pink" every mascot gets pink accents. Solid #00FF00 background, nothing green on the character. Save it as `art/stills/<name>.jpg`.
2. Video in Flow: image-to-video with that still as first AND last frame (without the last frame the clip ends in another pose and jumps when it loops; the rainbow and star were saved by cross-fading the end into the start after keying). The whole body stays in frame the whole time. Save it as `art/videos/<name>.mp4`.
3. Key and process, from the repo root:
   - `scripts/key-hero-clip.sh art/videos/<name>.mp4 <name> 0 4.0 2.2` (the Flow clips are 4 s and loop back to the first frame, so the whole clip at 2.2x gives the usual 1.8 s; add `all` for a mascot that picks up green reflections) -> `heroes/<name>.webm`
   - `scripts/make-hero-clips.sh heroes/<name>.webm` -> the HEVC copy for WebKit
   - `scripts/hero-thumb.sh <name> [seconds]` -> `heroes/<name>.png` and `art/frames/<name>.png`
   - add a background to `BG` in `scripts/genheroes.py`, then `python3 scripts/genheroes.py <name> icons` (web) and `IOS=1 python3 scripts/genheroes.py <name> <dir>` (1024 iOS icon: strip alpha into `ios/BrushBuddy/Assets.xcassets/AppIcon-<name>.appiconset/icon-1024.png`, and a 180 px copy to `icons/app-<name>-180.png`)
   - `manifests/<name>.webmanifest` (copy another, change the icon names)
   - add the buddy to HEROES in `app.js` (plus its name in all five languages), `sw.js` and `scripts/sync-web-assets.sh`, and bump `CACHE` in `sw.js`.
