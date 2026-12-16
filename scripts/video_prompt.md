# Buddy art: prompts

## Status

All 26 buddies are done and in the app. Nothing left to make.

Balance: 8 girls / 8 boys / 10 neither (girls and boys never more than 1 apart).

- Girls: fairy, unicorn, girl dentist, girl superhero, astronaut, princess, mermaid, skateboarder.
- Boys: boy dentist, boy superhero, pirate, ninja, wizard, knight, dragon, soccer player.
- Neither: puppy, dolphin, panda, dinosaur, robot, kitten, lion cub, penguin, gymnast monkey, planet.

## Making a new buddy

1. Still in Gemini. Attach `art/stills/ref-fairy.png` and `art/stills/ref-boy-super.png` as style reference (with the fairy alone everything came out girly). Spell out the gender (or that it has none) and the colours: without "no pink" every mascot gets pink accents. Solid #00FF00 background, nothing green on the character. Save it as `art/stills/<name>.jpg`.
2. Video in Flow: image-to-video with that still as first AND last frame. The whole body stays in frame the whole time. Save it as `art/videos/<name>.mp4`.
3. Key and process, from the repo root:
   - `scripts/key-hero-clip.sh art/videos/<name>.mp4 <name> 0.5 3.5 1.8 all` (pick the cut from a contact sheet; leave `all` off for a mascot with mint) -> `heroes/<name>.webm`
   - `scripts/make-hero-clips.sh heroes/<name>.webm` -> the HEVC copy for WebKit
   - `scripts/hero-thumb.sh <name> [seconds]` -> `heroes/<name>.png` and `art/frames/<name>.png`
   - add a background to `BG` in `scripts/genheroes.py`, then `python3 scripts/genheroes.py <name> icons` (web) and `IOS=1 python3 scripts/genheroes.py <name> <dir>` (1024 iOS icon: strip alpha into `ios/BrushBuddy/Assets.xcassets/AppIcon-<name>.appiconset/icon-1024.png`, and a 180 px copy to `icons/app-<name>-180.png`)
   - `manifests/<name>.webmanifest` (copy another, change the icon names)
   - add the buddy to HEROES in `app.js` (plus its name in all four languages), `sw.js` and `scripts/sync-web-assets.sh`, and bump `CACHE` in `sw.js`.

## Templates

Two worked prompts to adapt: a genderless one (planet) and an animal with a tricky move (monkey).

#### Planet (neither, magic)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little planet mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. A round planet with a face: big sparkly eyes, natural cheeks, a big happy smile with shiny white teeth. Deep-blue oceans with soft orange and golden-yellow swirly land patches (NO green land, NO trees), a big shiny golden ring around it like Saturn's (clearly visible, tilted, wrapping all the way round the planet), tiny stubby arms and legs, and a small white moon with a tiny smiling face floating next to it. Pose: standing on its tiny legs, arms open, ring tilted, looking at the camera. Colour palette for the character: ONLY deep blue, orange, golden yellow, gold and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little planet; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It hula-hoops with its own golden Saturn ring: the ring drops down to its middle and it swings its hips round and round, the ring circling it like a hula hoop three times without falling, the little moon bobbing along to the beat. Then the ring floats back up into its tilted Saturn position and the planet gives a big toothy grin with a sparkle on one tooth. The ring stays one single ring the whole time and never leaves the planet. No stars, no space background. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the ring and the moon stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Gymnast monkey (neither, animals)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute baby monkey gymnast mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: big round head, big sparkly brown eyes, a cream face, round ears, a big happy smile with shiny white teeth. Soft warm-brown fur with clean, not-too-fluffy edges, a long curly tail, a red sports tank top with a gold star, white wristbands. Pose: standing, arms up in a gymnast's 'ta-da', body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY warm brown, cream, red, gold and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style baby monkey gymnast; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It does one cartwheel on the spot, hands down, legs going over the top in a full circle sideways, facing the camera the whole way round, lands on its feet, then raises both arms in a proud 'ta-da' with a big toothy grin and a tail curl. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the legs and tail during the cartwheel stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```
