# Buddy art: prompts

## To do

Two steps, as for the unicorn: a still first (attach TWO frames on #00FF00 as style reference, `hero-fairy.png` AND `hero-boy-super.png`: with the fairy alone everything came out girly), then image-to-video with that still as first AND last frame. Nothing green on the characters: the background gets keyed out.

Balance, 7 / 7 / 7 over all 21 buddies. Girls: fairy, unicorn, girl dentist, girl superhero, astronaut, mermaid, princess. Boys: boy dentist, boy superhero, pirate, ninja, wizard, knight, dragon. Neither: puppy, dolphin, kitten, panda, lion cub, dinosaur, robot. The fairy reference pulls everything pink and lash-heavy, so the boy prompts ask for bolder colours and no eyelashes, and the animals say outright that they are neither boyish nor girly.

Stills for all of these are in `art/stills/<name>`: only the videos are left (raw clips go in `art/videos/<name>.mp4`). Boys first, so the app balances out soonest. The puppy in the app is still the old pink-collar one; its new neutral video replaces it. Then key it: `scripts/key-hero-clip.sh <raw.mp4> <name> 0 4.03 2` (add `all` for a mascot without mint that picks up green), `scripts/make-hero-clips.sh hero-<name>.webm`, and add the buddy to the HEROES lists (app.js, sw.js, scripts/sync-web-assets.sh).

### Wizard

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little wizard boy mascot for a children's toothbrushing app (audience 6-9). GENDER: he is unmistakably a BOY; a 6-year-old must see a boy at first glance. Short boyish haircut (above the ears, nothing tied up), boyish face with thicker eyebrows, NO eyelashes drawn, no lipstick, no makeup, no blush, no earrings, no hair clips, ribbons, bows, hearts or flowers, boyish clothes. Never a girl, never androgynous. Chibi proportions: big head, big sparkly brown eyes, round glasses, natural cheeks, a big happy smile with shiny white teeth. Messy short red hair, a tall floppy deep-blue wizard hat with gold stars and a tooth emblem, an orange robe with gold trim, a small wooden wand with a glowing gold star tip. Pose: standing, wand raised, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY deep blue, orange, gold and warm brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little wizard boy; keep his design, colors and style identical, and do not add any pink. He stays unmistakably a boy the whole time. Fixed camera, no camera movement, no zoom. He swishes his wand in a big circle; a small swirl of golden sparkles forms a sparkling tooth shape in the air next to his that pops and vanishes quickly; he cheers with a hop and a big smile, hat flopping. No smoke. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the tall hat stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Knight

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little knight mascot for a children's toothbrushing app (audience 6-9). GENDER: he is unmistakably a BOY; a 6-year-old must see a boy at first glance. Short boyish haircut (above the ears, nothing tied up), boyish face with thicker eyebrows, NO eyelashes drawn, no lipstick, no makeup, no blush, no earrings, no hair clips, ribbons, bows, hearts or flowers, boyish clothes. Never a girl, never androgynous. Chibi proportions: big head, big sparkly brown eyes, natural cheeks, a brave big smile with shiny white teeth (open-face helmet, face fully visible). Rounded shiny silver armor with matte finish, a small red plume on the helmet, a royal-blue cape, a round shield with a white tooth emblem, and a giant toothbrush held like a sword. No real weapons. Pose: standing heroically, shield in front, toothbrush raised, body three-quarter toward the viewer. Colour palette for the character: ONLY silver, red, royal blue and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little knight; keep his design, colors and style identical, and do not add any pink. He stays unmistakably a boy the whole time. Fixed camera, no camera movement, no zoom. He marches proudly on the spot, raises the toothbrush high in victory, spins it once, then strikes a heroic pose behind his shield with a big grin and a twinkle on one tooth; his cape and plume swish. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the plume and toothbrush stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Dragon

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute baby dragon mascot for a children's toothbrushing app (audience 6-9). GENDER: he is unmistakably a BOY; a 6-year-old must see a boy at first glance. Boyish face with thick brows, NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hearts, flowers or jewellery. Never a girl, never androgynous. Chibi proportions: very big head, big sparkly brown eyes, natural cheeks, a huge friendly grin with rounded shiny white teeth (cute, not scary). Soft orange scales with a cream belly, little rounded blue horns and back spikes, small bat-like wings in deep blue, chubby legs, short curled tail. Pose: standing on his hind legs, wings slightly open, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, deep blue, cream and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style baby dragon; keep his design, colors and style identical, and do not add any pink. He stays unmistakably a boy the whole time. Fixed camera, no camera movement, no zoom. He flaps his little wings and hops up a bit, then takes a deep breath and puffs out a small, short burst of golden sparkles (no fire, no smoke) that disappears quickly, giggles with a big toothy grin and wiggles his tail. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the wings and tail stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Puppy

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute puppy mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly baby-animal face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: big head, big sparkly brown eyes, floppy ears, natural cheeks, a big happy open-mouth smile with shiny white teeth and a little red tongue. Soft cream and light-brown fur with clean, not-too-fluffy edges, a bright yellow collar with a gold tooth-shaped tag. Pose: sitting upright, front paws together, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY cream, light brown, bright yellow and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style puppy; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It wags its tail, springs up, does one happy spin chasing its tail, then sits back down, tilts its head and gives a big sparkly grin with a little paw wave. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the ears and tail stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Kitten

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute kitten mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly baby-animal face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: big head, huge sparkly blue eyes, pointy ears with cream insides, natural cheeks, a sweet smile showing tiny shiny white teeth. Soft ginger-and-white fur with clean, not-too-fluffy edges, long curling tail, a blue bandana around its neck. Pose: sitting upright, tail curled around, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY ginger orange, white and bright blue. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style kitten; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It stretches, then does a playful pounce-hop, swats the air with a paw, and lands with a proud pose, tail up high, giving a big happy smile and a slow wink. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the ears and tail stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Lion cub

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute lion cub mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly baby-animal face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: big head, big sparkly brown eyes, natural cheeks, a big proud grin with rounded shiny white teeth (cute, not scary). Golden fur, a small soft orange mane with smooth, clean, chunky tufts (no fine wispy hair), a tuft at the end of the tail, a little gold crown. Pose: standing on all four paws, chest out proudly, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY golden yellow, orange, warm brown and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style lion cub; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It sits up, takes a deep breath and does a big proud but adorable roar showing its shiny clean teeth, mane bouncing, then giggles and swishes its tail happily. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the mane and tail stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Mermaid

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute little mermaid girl mascot for a children's toothbrushing app (audience 6-9). GENDER: she is unmistakably a GIRL; a 6-year-old must see a girl at first glance. Clearly girlish face and hair, long eyelashes, feminine outfit. Never a boy, never ambiguous. Chibi proportions: big head, big sparkly brown eyes, rosy cheeks, a big happy smile with shiny white teeth. Long wavy auburn hair with a small pink shell clip, a pastel lavender shell top, a shimmering tail in pink #FF6FAE fading to lavender #B79CED with a big fin. She is out of the water. Pose: floating upright as if standing on the tip of her tail, arms open in a happy pose, body three-quarter toward the viewer, looking at the camera. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little mermaid girl; keep her design, colors and style identical. She stays unmistakably a girl the whole time. Fixed camera, no camera movement, no zoom. She twirls once in the air, her hair and tail flowing, flicks her tail fin playfully, then blows a kiss and gives a big sparkly smile. No water, no splashes, no bubbles. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the tail fin stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Panda (redo later: in the app now, but not loved)

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new character: a cute baby panda mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly baby-animal face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Do not make it look like a boy or like a girl. Chibi proportions: very big round head, big sparkly eyes inside the black eye patches, natural cheeks, a big happy smile with shiny white teeth. Black and white fur with clean, not-too-fluffy edges, a red scarf. It holds a toothbrush instead of bamboo. No bamboo, no leaves. Pose: sitting upright, holding the toothbrush, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY black, white and red. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character: not on the clothes, accessories, cheeks, ears, nose, belly, paws or tongue, and no blush. Ignore the colours of the reference images. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style baby panda; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It does one big forward somersault, exactly like a child doing a forward roll on a gym mat: it crouches, puts both front paws and the top of its head down on an invisible floor, tucks into a round ball and rolls forward head-over-heels over its back, its bottom and legs going up and over its head, one full 360° rotation around a horizontal axis, staying in place (no twisting, no spinning around, no turning sideways), and comes up sitting again, a bit dizzy and delighted. Then it waves the toothbrush in the air and gives a big toothy grin with a happy little wiggle. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the toothbrush stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```
