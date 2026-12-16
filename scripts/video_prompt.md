# Buddy art: prompts

## To do

Two steps, as for the unicorn: a still first (attach TWO frames on #00FF00 as style reference, `hero-fairy.png` AND `hero-boy-super.png`: with the fairy alone everything came out girly), then image-to-video with that still as first AND last frame. Nothing green on the characters: the background gets keyed out.

Balance, 8 girls / 8 boys / 10 neither over all 26 buddies (girls and boys never more than 1 apart). Girls: fairy, unicorn, girl dentist, girl superhero, astronaut, princess, mermaid, soccer player. Boys: boy dentist, boy superhero, pirate, ninja, wizard, knight, dragon, skateboarder. Neither: puppy, dolphin, panda, dinosaur, robot, kitten, lion cub, penguin swimmer, gymnast monkey, planet. The fairy reference pulls everything pink and lash-heavy, so the boy prompts ask for bolder colours and no eyelashes, and the neither prompts say outright that they are neither boyish nor girly.

Then key it: `scripts/key-hero-clip.sh <raw.mp4> <name> 0.5 3.5 1.8 all` (leave `all` off for a mascot with mint), `scripts/make-hero-clips.sh hero-<name>.webm`, `scripts/hero-thumb.sh <name> [seconds]`, icons with `genheroes.py` (web) and `IOS=1 genheroes.py` (app icon set), and add the buddy to the HEROES lists (app.js, sw.js, scripts/sync-web-assets.sh). Raw clips go in `art/videos/<name>.mp4`.

### Only the video left (still in `art/stills/<name>`)

#### Kitten

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute kitten mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly baby-animal face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: big head, huge sparkly blue eyes, pointy ears with cream insides, natural cheeks, a sweet smile showing tiny shiny white teeth. Soft ginger-and-white fur with clean, not-too-fluffy edges, long curling tail, a blue bandana around its neck. Pose: sitting upright, tail curled around, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY ginger orange, white and bright blue. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style kitten; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It stretches, then does a playful pounce-hop, swats the air with a paw, and lands with a proud pose, tail up high, giving a big happy smile and a slow wink. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the ears and tail stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Lion cub

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute lion cub mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly baby-animal face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: big head, big sparkly brown eyes, natural cheeks, a big proud grin with rounded shiny white teeth (cute, not scary). Golden fur, a small soft orange mane with smooth, clean, chunky tufts (no fine wispy hair), a tuft at the end of the tail, a little gold crown. Pose: standing on all four paws, chest out proudly, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY golden yellow, orange, warm brown and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style lion cub; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It sits up, takes a deep breath and does a big proud but adorable roar showing its shiny clean teeth, mane bouncing, then giggles and swishes its tail happily. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the mane and tail stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Mermaid

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little mermaid girl mascot for a children's toothbrushing app (audience 6-9). GENDER: she is unmistakably a GIRL; a 6-year-old must see a girl at first glance. Clearly girlish face and hair, long eyelashes, feminine outfit. Never a boy, never ambiguous. Chibi proportions: big head, big sparkly brown eyes, rosy cheeks, a big happy smile with shiny white teeth. Long wavy auburn hair with a small pink shell clip, a pastel lavender shell top, a shimmering tail in pink #FF6FAE fading to lavender #B79CED with a big fin. She is out of the water. Pose: floating upright as if standing on the tip of her tail, arms open in a happy pose, body three-quarter toward the viewer, looking at the camera. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little mermaid girl; keep her design, colors and style identical. She stays unmistakably a girl the whole time. Fixed camera, no camera movement, no zoom. She twirls once in the air, her hair and tail flowing, flicks her tail fin playfully, then blows a kiss and gives a big sparkly smile. No water, no splashes, no bubbles. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the tail fin stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Panda (redo later: in the app now, but not loved)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute baby panda mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly baby-animal face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: very big round head, big sparkly eyes inside the black eye patches, natural cheeks, a big happy smile with shiny white teeth. Black and white fur with clean, not-too-fluffy edges, a red scarf. It holds a toothbrush instead of bamboo. No bamboo, no leaves. Pose: sitting upright, holding the toothbrush, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY black, white and red. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style baby panda; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It does one big forward somersault, exactly like a child doing a forward roll on a gym mat: it crouches, puts both front paws and the top of its head down on an invisible floor, tucks into a round ball and rolls forward head-over-heels over its back, its bottom and legs going up and over its head, one full 360° rotation around a horizontal axis, staying in place (no twisting, no spinning around, no turning sideways), and comes up sitting again, a bit dizzy and delighted. Then it waves the toothbrush in the air and gives a big toothy grin with a happy little wiggle. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the toothbrush stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Still and video both to make

#### Soccer player (girl, people)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little soccer player girl mascot for a children's toothbrushing app (audience 6-9). GENDER: she is unmistakably a GIRL; a 6-year-old must see a girl at first glance. Clearly girlish face and hair, long eyelashes, feminine outfit. Never a boy, never ambiguous. Chibi proportions: big head, big sparkly brown eyes, rosy cheeks, a big happy smile with shiny white teeth. Dark curly hair in two high puffs with orange hair ties, a bright orange jersey with a big white tooth emblem on the chest, navy shorts, orange-and-white striped socks, navy football boots. A classic white-and-black soccer ball. Pose: standing with one foot resting on the ball, hands on hips, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY bright orange, navy, white and black (hair). Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little soccer player girl; keep her design, colors and style identical. She stays unmistakably a girl the whole time. Fixed camera, no camera movement, no zoom. She bounces the ball on her foot twice (keepy-uppies), flicks it up, catches it in both hands, then cheers with a little jump and a big toothy smile, ball held high. The ball never leaves the frame. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the ball stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Skateboarder (boy, people)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little skateboarder boy mascot for a children's toothbrushing app (audience 6-9). GENDER: he is unmistakably a BOY; a 6-year-old must see a boy at first glance. Short boyish haircut (above the ears, nothing tied up), boyish face with thicker eyebrows, NO eyelashes drawn, no lipstick, no makeup, no blush, no earrings, no hair clips, ribbons, bows, hearts or flowers, boyish clothes. Never a girl, never androgynous. Chibi proportions: big head, big sparkly brown eyes, natural cheeks, a big cheeky grin with shiny white teeth. Short dark-brown hair peeking out under a bright blue round skate helmet with a white tooth sticker, a red T-shirt, navy shorts, blue knee pads, white sneakers. He stands on a yellow skateboard with blue wheels. Pose: standing on the board, knees slightly bent, one arm up, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY bright blue, red, yellow, navy and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little skateboarder boy; keep his design, colors and style identical, and do not add any pink. He stays unmistakably a boy the whole time. Fixed camera, no camera movement, no zoom. He bends his knees and does a small ollie straight up with the board stuck to his feet, spins one full turn in the air on the spot, lands back on the board, then pumps his fist with a big toothy grin. The board stays in place: it does not roll away or across the frame. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the skateboard and helmet stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

#### Penguin swimmer (neither, animals)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute baby penguin swimmer mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: very big round head, big sparkly brown eyes, a small orange beak with a big happy open smile showing shiny white teeth (cartoon). Black and white feathers with clean, smooth edges, a bright yellow swim cap, blue swim goggles pushed up on the forehead, orange feet. Pose: standing upright, flippers spread out happily, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY black, white, bright yellow, bright blue and orange. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style baby penguin swimmer; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It pulls the goggles down over its eyes, does three big front-crawl arm strokes in the air on the spot with its flippers, a little hop and a happy wiggle, then pushes the goggles back up and gives a big toothy grin. No water, no splashes, no bubbles. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the flippers stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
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

#### Planet (neither, magic)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little planet mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. A round planet with a face: big sparkly eyes, natural cheeks, a big happy smile with shiny white teeth. Deep-blue oceans with soft orange and golden-yellow swirly land patches (NO green land, NO trees), a big shiny golden ring around it like Saturn's (clearly visible, tilted, wrapping all the way round the planet), tiny stubby arms and legs, and a small white moon with a tiny smiling face floating next to it. Pose: standing on its tiny legs, arms open, ring tilted, looking at the camera. Colour palette for the character: ONLY deep blue, orange, golden yellow, gold and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little planet; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It hula-hoops with its own golden Saturn ring: the ring drops down to its middle and it swings its hips round and round, the ring circling it like a hula hoop three times without falling, the little moon bobbing along to the beat. Then the ring floats back up into its tilted Saturn position and the planet gives a big toothy grin with a sparkle on one tooth. The ring stays one single ring the whole time and never leaves the planet. No stars, no space background. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the ring and the moon stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```
