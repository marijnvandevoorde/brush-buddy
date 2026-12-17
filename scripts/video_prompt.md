# Buddy art: prompts

## Todo

3 buddies still to make. Their stills are done (in `~/Downloads/brush-buddy`), so each only needs its video. Same steps as "Making a new buddy". Leave `all` off the key step for blue/mint characters if they turn grey.

- [ ] Picker search: with this many buddies the picker needs one.
- [ ] Rainbow cloud (neither, magic)
- [ ] Star (neither, magic)
- [ ] Genie (neither, magic)

#### Rainbow cloud (neither, magic)

Video:

```
Animate this exact cute 3D Pixar-style little rainbow cloud; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. Three tiny light-blue raindrops fall from its bottom; it shakes itself like a wet puppy, the rainbow sparkles brighter, and it gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the whole rainbow arch stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Star (neither, magic)

Video:

```
Animate this exact cute 3D Pixar-style little star; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It spins once like a pinwheel, flashes a burst of golden sparkles, winks and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including all five points during the spin stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Genie (neither, magic)

Still: `genie.png` (made in ChatGPT; Gemini refuses genies). Flow blocked the video prompt that says "genie of the lamp", also in Flow's own rewrite. Try A (no genie, no lamp), then B (movement only). If B is blocked too, Flow refuses the image itself: use Kling (klingai.com, start and end frame both `genie.png`).

Video A:

```
Cute 3D animated little character with a big teal turban and an orange vest, floating on a swirl of orange-gold smoke that rises from a small shiny brass teapot-shaped vessel below it. Keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time. Fixed camera, no camera movement, no zoom. The little brass vessel gives a happy wobble, the character bobs up on its smoke swirl in a whoosh of golden sparkles, spreads its arms wide, a burst of sparkles pops above its open palms, and it gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. Everything stays fully inside the frame at all times. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no shadows, no text. Keep the bottom-right corner empty. Matte, even lighting, no green reflections, no motion blur, crisp edges. No sound.
```

Video B (short):

```
Animate this exact character, keeping its design and colors identical. Fixed camera. It bobs gently up and down, spreads its arms wide, golden sparkles pop above its open palms, and it gives a big happy grin, then settles back into exactly the starting pose. Playful, smooth animation for a children's app. Everything stays fully inside the frame. Solid flat chroma-green #00FF00 background the whole time, no shadows, no text. No sound.
```

## Status

50 buddies are in the app. The last 3 are under Todo.

Balance: 13 girls / 14 boys / 23 neither. Once Todo is done: 13 / 14 / 26.

- Girls: fairy, unicorn, girl dentist, girl superhero, astronaut, princess, mermaid, skateboarder, police officer, explorer, chef, ballerina, doctor.
- Boys: boy dentist, boy superhero, pirate, ninja, wizard, knight, dragon, soccer player, firefighter, cowboy, builder (redone as a boy, same key), race car driver (`racer`), nurse, zookeeper.
- Neither: puppy, dolphin, panda, dinosaur, robot, kitten, lion cub, penguin, gymnast monkey, planet, capybara, axolotl, ghost, bunny, fox, koala, sloth, owl, bear cub (`bear`), elephant, giraffe, yeti, phoenix.

## Making a new buddy

1. Still in Gemini. Attach `art/stills/ref-fairy.png` and `art/stills/ref-boy-super.png` as style reference (with the fairy alone everything came out girly). Spell out the gender (or that it has none) and the colours: without "no pink" every mascot gets pink accents. Solid #00FF00 background, nothing green on the character. Save it as `art/stills/<name>.jpg`.
2. Video in Flow: image-to-video with that still as first AND last frame. The whole body stays in frame the whole time. Save it as `art/videos/<name>.mp4`.
3. Key and process, from the repo root:
   - `scripts/key-hero-clip.sh art/videos/<name>.mp4 <name> 0 4.0 2.2` (the Flow clips are 4 s and loop back to the first frame, so the whole clip at 2.2x gives the usual 1.8 s; add `all` for a mascot that picks up green reflections) -> `heroes/<name>.webm`
   - `scripts/make-hero-clips.sh heroes/<name>.webm` -> the HEVC copy for WebKit
   - `scripts/hero-thumb.sh <name> [seconds]` -> `heroes/<name>.png` and `art/frames/<name>.png`
   - add a background to `BG` in `scripts/genheroes.py`, then `python3 scripts/genheroes.py <name> icons` (web) and `IOS=1 python3 scripts/genheroes.py <name> <dir>` (1024 iOS icon: strip alpha into `ios/BrushBuddy/Assets.xcassets/AppIcon-<name>.appiconset/icon-1024.png`, and a 180 px copy to `icons/app-<name>-180.png`)
   - `manifests/<name>.webmanifest` (copy another, change the icon names)
   - add the buddy to HEROES in `app.js` (plus its name in all five languages), `sw.js` and `scripts/sync-web-assets.sh`, and bump `CACHE` in `sw.js`.
