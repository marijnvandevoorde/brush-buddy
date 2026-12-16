# Buddy art: prompts

## To do

Two steps, as for the unicorn: a still first (attach TWO frames on #00FF00 as style reference, `art/stills/ref-fairy.png` AND `art/stills/ref-boy-super.png` (the old fairy and boy superhero, kept as reference even once the fairy is redone): with the fairy alone everything came out girly), then image-to-video with that still as first AND last frame. Nothing green on the characters: the background gets keyed out.

Balance, 8 girls / 8 boys / 10 neither over all 26 buddies (girls and boys never more than 1 apart). Girls: fairy, unicorn, girl dentist, girl superhero, astronaut, princess, mermaid, skateboarder. Boys: boy dentist, boy superhero, pirate, ninja, wizard, knight, dragon, soccer player. Neither: puppy, dolphin, panda, dinosaur, robot, kitten, lion cub, penguin swimmer, gymnast monkey, planet. The fairy reference pulls everything pink and lash-heavy, so the boy prompts ask for bolder colours and no eyelashes, and the neither prompts say outright that they are neither boyish nor girly.

Then key it: `scripts/key-hero-clip.sh <raw.mp4> <name> 0.5 3.5 1.8 all` (leave `all` off for a mascot with mint), `scripts/make-hero-clips.sh hero-<name>.webm`, `scripts/hero-thumb.sh <name> [seconds]`, icons with `genheroes.py` (web) and `IOS=1 genheroes.py` (app icon set), and add the buddy to the HEROES lists (app.js, sw.js, scripts/sync-web-assets.sh). Raw clips go in `art/videos/<name>.mp4`.

Done and in the app (21): fairy (old, redo below), unicorn, girl and boy dentist (old, redo below), girl and boy superhero, astronaut, pirate, ninja, princess, robot, wizard, knight, dragon, puppy, panda, dinosaur, dolphin, kitten, lion cub, mermaid. Checked and fine as they are: the unicorn, and both superheroes (their fly-in entrance is on purpose).

### Only the video left (still made: put it in `art/stills/<name>`)

#### Soccer player (boy, people)

Video:

```
Animate this exact cute 3D Pixar-style little soccer player boy; keep his design, colors and style identical, and do not add any pink. He stays unmistakably a boy the whole time. Fixed camera, no camera movement, no zoom. He bounces the ball on his foot twice (keepy-uppies), flicks it up, catches it in both hands, then cheers with a little jump and a big toothy smile, ball held high. The ball never leaves the frame. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the ball stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Skateboarder (girl, people)

Video:

```
Animate this exact cute 3D Pixar-style little skateboarder girl; keep her design, colors and style identical. She stays unmistakably a girl the whole time. Fixed camera, no camera movement, no zoom. She bends her knees and does a small ollie straight up with the board stuck to her feet, spins one full turn in the air on the spot, lands back on the board, then pumps her fist with a big toothy grin, braid swinging. The board stays in place: it does not roll away or across the frame. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the skateboard, helmet and braid stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Penguin swimmer (neither, animals)

Video:

```
Animate this exact cute 3D Pixar-style baby penguin swimmer; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It pulls the goggles down over its eyes, does three big front-crawl arm strokes in the air on the spot with its flippers, a little hop and a happy wiggle, then pushes the goggles back up and gives a big toothy grin. No water, no splashes, no bubbles. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the flippers stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Still and video both to make

#### Gymnast monkey (neither, animals)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute baby monkey gymnast mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: big round head, big sparkly brown eyes, a cream face, round ears, a big happy smile with shiny white teeth. Soft warm-brown fur with clean, not-too-fluffy edges, a long curly tail, a red sports tank top with a gold star, white wristbands. Pose: standing, arms up in a gymnast's 'ta-da', body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY warm brown, cream, red, gold and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style baby monkey gymnast; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It does one cartwheel on the spot, hands down, legs going over the top in a full circle sideways, facing the camera the whole way round, lands on its feet, then raises both arms in a proud 'ta-da' with a big toothy grin and a tail curl. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the legs and tail during the cartwheel stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Planet (neither, magic)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little planet mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. A round planet with a face: big sparkly eyes, natural cheeks, a big happy smile with shiny white teeth. Deep-blue oceans with soft orange and golden-yellow swirly land patches (NO green land, NO trees), a big shiny golden ring around it like Saturn's (clearly visible, tilted, wrapping all the way round the planet), tiny stubby arms and legs, and a small white moon with a tiny smiling face floating next to it. Pose: standing on its tiny legs, arms open, ring tilted, looking at the camera. Colour palette for the character: ONLY deep blue, orange, golden yellow, gold and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little planet; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It hula-hoops with its own golden Saturn ring: the ring drops down to its middle and it swings its hips round and round, the ring circling it like a hula hoop three times without falling, the little moon bobbing along to the beat. Then the ring floats back up into its tilted Saturn position and the planet gives a big toothy grin with a sparkle on one tooth. The ring stays one single ring the whole time and never leaves the planet. No stars, no space background. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the ring and the moon stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Girl dentist (girl, people, redo: cut off at the legs)

Still (attach `art/stills/ref-fairy.png`, `art/stills/ref-boy-super.png` and, third, `art/frames/hero-girl-dentist.png`):

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. The THIRD attached image is the character to redraw: keep exactly its face, hair, outfit and colours, but draw it complete, head to feet, standing, not cropped anywhere. A cute little dentist girl mascot for a children's toothbrushing app (audience 6-9). GENDER: she is unmistakably a GIRL; a 6-year-old must see a girl at first glance. Clearly girlish face and hair, long eyelashes, feminine outfit. Never a boy, never ambiguous. Chibi proportions: big head, big sparkly grey-blue eyes, rosy cheeks, a big happy open smile with shiny white teeth. Blonde hair in a high ponytail, a white doctor's coat over a light-blue top, dark-blue trousers, white sneakers, a small pen in the coat pocket. She holds a giant blue-and-white toothpaste tube with a tooth on it. Pose: standing, one fist raised in a cheer, the tube in the other arm, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY white, light blue, dark blue and blonde. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little dentist girl; keep her design, colors and style identical. She stays unmistakably a girl the whole time. Fixed camera, no camera movement, no zoom. She hugs the giant toothpaste tube, gives it a squeeze so a small swirl of white-and-blue toothpaste pops out of the top with a sparkle, then cheers with a hop, ponytail bouncing, and a big shiny smile. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the toothpaste tube and ponytail stays fully inside the frame at all times, never cropped: no entering from or leaving the frame. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Boy dentist (boy, people, redo: cut off at the legs)

Still (attach `art/stills/ref-fairy.png`, `art/stills/ref-boy-super.png` and, third, `art/frames/hero-boy-dentist.png`):

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. The THIRD attached image is the character to redraw: keep exactly its face, hair, outfit and colours, but draw it complete, head to feet, standing, not cropped anywhere. A cute little dentist boy mascot for a children's toothbrushing app (audience 6-9). GENDER: he is unmistakably a BOY; a 6-year-old must see a boy at first glance. Short boyish haircut (above the ears, nothing tied up), boyish face with thicker eyebrows, NO eyelashes drawn, no lipstick, no makeup, no blush, no earrings, no hair clips, ribbons, bows, hearts or flowers, boyish clothes. Never a girl, never androgynous. Chibi proportions: big head, big sparkly brown eyes, natural cheeks, a big happy open smile with shiny white teeth. Short brown hair with a little quiff, a white doctor's coat over a light-blue shirt, dark-blue trousers, white sneakers, a small pen in the coat pocket. He holds a giant blue-and-white toothbrush upright beside him. Pose: standing, thumbs up with the free hand, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY white, light blue, dark blue and brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little dentist boy; keep his design, colors and style identical, and do not add any pink. He stays unmistakably a boy the whole time. Fixed camera, no camera movement, no zoom. He twirls the giant toothbrush once like a baton, plants it next to him, gives a big thumbs up and a wide grin with a twinkle on one tooth. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the giant toothbrush stays fully inside the frame at all times, never cropped: no entering from or leaving the frame. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Fairy (girl, magic, redo: wings cut off, flies in from the side)

Still (attach `art/stills/ref-fairy.png`, `art/stills/ref-boy-super.png` and, third, `art/frames/hero-fairy.png`):

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. The THIRD attached image is the character to redraw: keep exactly its face, hair, outfit and colours, but draw it complete, head to feet, standing, not cropped anywhere. A cute little tooth fairy girl mascot for a children's toothbrushing app (audience 6-9). GENDER: she is unmistakably a GIRL; a 6-year-old must see a girl at first glance. Clearly girlish face and hair, long eyelashes, feminine outfit. Never a boy, never ambiguous. Chibi proportions: big head, big sparkly brown eyes, rosy cheeks, a big happy smile with shiny white teeth. Auburn hair in a bun with tiny pink flowers, a pink tutu dress with puffy sleeves, pink ballet shoes, translucent iridescent wings, a small gold star wand. Pose: hovering just above the ground, wand raised, body three-quarter toward the viewer, looking at the camera, both wings completely visible. Colour palette for the character: ONLY pink, auburn, gold and pale iridescent wings. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little tooth fairy girl; keep her design, colors and style identical. She stays unmistakably a girl the whole time. Fixed camera, no camera movement, no zoom. She hovers in place, wings fluttering, twirls once on the spot, then swirls her wand so golden sparkles form a little tooth shape in the air that pops and vanishes quickly, and she gives a big sparkly smile. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including both wings and the wand stays fully inside the frame at all times, never cropped: no entering from or leaving the frame. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```
