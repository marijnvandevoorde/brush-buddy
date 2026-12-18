# Seasonal buddies: a 2027 calendar

One buddy (sometimes two to choose from) per celebration, in date order, with
the Gemini still prompt for each. Same pipeline as every buddy: still in
Gemini with the two style references, video in Flow (the still as first
AND last frame), then "Making a new buddy" in `video_prompt.md`. Check
the video prompt against the still you picked: the props and pose may
differ a little.

**Ship by** is about two weeks before the day, so the NEW badge (14 days after
the release that ships a buddy) runs into the celebration. In the app a
seasonal buddy shows from two weeks before the day to a week after it
(`seasons.js`). Moon-based dates are in there for 2027 and 2028; its test
fails 9 months before they run out (CI runs monthly): add the next year's
dates, and that year's zodiac animal, then. Moon-based dates
(Ramadan, Eid, Holi) can move by a day: check a week before.

**On purpose, everywhere:** no religious figures praying, no deities, no
holy writing (Arabic and Hebrew script come out garbled and can be sacred
text), no letters or numbers at all. Celebrations are shown by what children
love about them: lanterns, sweets, colours, costumes. Every prompt keeps the
house rules: no pink or purple on the character, and a #00FF00
background (green buddies: magenta, below).

**Green buddies** are made on magenta #FF00FF instead of green, and keyed
with `KEY=magenta scripts/key-hero-clip.sh ...`. They are marked in the
table. Pink still never appears (the house rule, and it would key out).

**Gender balance** of this set: 7 girls, 3 boys, 2 men (Santa, Sinterklaas),
14 neither.

## The list

| Date 2027 | Celebration | Buddy | Gender | Ship by |
|---|---|---|---|---|
| Sat 6 Feb | Lunar New Year | Fire Goat kid (`goat`) | neither | 2 Feb (1.4) |
| Sat 6 Feb | Lunar New Year | Lion dance kid (`liondancer`) | boy | 2 Feb (1.4) |
| Sun 7 to Tue 9 Feb | Carnival | Carnival kid (`carnival`) | girl | 2 Feb (1.4) |
| about Mon 8 Feb to Tue 9 / Wed 10 Mar | Ramadan | Ramadan lantern (`fanous`) | neither | 2 Feb (1.4) |
| about Tue 9 / Wed 10 Mar | Eid al-Fitr, end of Ramadan | Eid kid (`eid`) | boy | late Feb |
| Wed 17 Mar | St Patrick's Day | Irish dancer (`irishdancer`) (magenta) | girl | 3 Mar |
| Sat 20 / Sun 21 Mar | Nowruz, Persian New Year | Nowruz goldfish (`goldfish`) | neither | 6 Mar |
| Mon 22 / Tue 23 Mar (sources differ by a day) | Holi, festival of colours | Holi kid (`holi`) (magenta) | girl | 8 Mar |
| Sun 28 Mar | Easter | Easter bell (`easterbell`) | neither | 14 Mar |
| Sun 28 Mar | Easter | Easter bunny (`easterbunny`) | neither | 14 Mar |
| Wed 5 May | Kodomo no Hi, Children's Day | Carp streamer (`koinobori`) | neither | 21 Apr |
| Wed 15 Sep | Mid-Autumn Festival | Mooncake (`mooncake`) | neither | 1 Sep |
| Fri 29 Oct | Diwali, festival of lights | Diwali kid (`diwali`) | girl | 15 Oct |
| Sun 31 Oct | Halloween | Pumpkin (`pumpkin`) (magenta) | neither | 15 Oct |
| Thu 11 Nov | Sint-Maarten, St Martin's lantern walk | St Martin's lantern kid (`lantern`) | girl | 28 Oct |
| Thu 25 Nov | Thanksgiving | Turkey (`turkey`) | neither | 11 Nov |
| Sun 5 / Mon 6 Dec | Sinterklaas | Sinterklaas (`sinterklaas`) | man | 22 Nov |
| Fri 24 Dec (sundown) to Sat 1 Jan | Hanukkah | Dreidel (`dreidel`) | neither | 10 Dec |
| Sat 25 Dec | Christmas | Santa (`santa`) | man | 10 Dec |
| Sat 25 Dec | Christmas | Reindeer (`reindeer`) | neither | 10 Dec |
| Fri 31 Dec | New Year's Eve | Firework (`firework`) | neither | 17 Dec |

Six more (the 2028 Monkey, Three Kings, Passover, Rosh Hashanah, Día de los
Muertos, Piet) are at the back, under "Also coming".

Left out, and why:
- **Dragon Boat Festival** (9 Jun) and **Vesak** (about 20 May): a dragon is already in the app; Vesak's lanterns repeat the fanous.
- **Eid al-Adha** (about 16-17 May): the Eid kid or the lantern again, not a sheep.

## February

### Sat 6 Feb: Fire Goat kid (`goat`, neither)

**Lunar New Year (Year of the Goat; Lantern Festival 20 Feb).** Chinese, Vietnamese (Tết), Korean (Seollal) families and many others.

2027 is the Year of the Goat. A baby goat in New Year red and gold, not a realistic farm goat. Vietnamese Tết and Korean Seollal fall on the same day.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little baby goat celebrating Lunar New Year mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Soft cream-white fluffy wool, two small rounded golden horns, little golden hooves. A bright red quilted festive jacket with gold frog-button fastenings and a small gold cloud pattern at the hem. NO zodiac symbols or characters on it. Pose: standing on its hind legs, holding up a small red envelope with a plain gold border in both front hooves toward the viewer, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY cream white, red, gold, orange and warm brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style baby goat in a red festive jacket; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It hops up and down twice on its hind legs, holds the red envelope out toward the camera with both hooves, does a happy little head-shake so its ears flop, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its horns at the top of each hop stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Sat 6 Feb: Lion dance kid (`liondancer`, boy)

**Lunar New Year.** as above.

Second option for the same day, a person instead of an animal. Keep the lion head friendly and round, not fierce.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little lion dance performer boy mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little boy (a boyish face). No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Short black hair. He wears loose red trousers and a gold sash, and holds a big round friendly lion-dance lion head with fluffy orange-and-gold fur trim, huge cartoon eyes and a wide happy mouth (NOT scary, no sharp teeth), pushed up on top of his own head like a giant hat so his own face is fully visible.  Pose: standing with one fist raised in a cheer and the other hand steadying the lion head on top of his head, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY red, gold, orange, white, black and sky blue. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little boy with a lion-dance lion head; keep his design, colors and style identical, and do not add any pink. He stays clearly the same little boy the whole time. Fixed camera, no camera movement, no zoom. He pulls the lion head down over himself; the lion head blinks its big eyes twice, shakes its fluffy fur and opens its mouth wide in a happy roar; he lifts it back up onto his head and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the whole lion head stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Sun 7 to Tue 9 Feb: Carnival kid (`carnival`, girl)

**Carnival (Mardi Gras 9 Feb).** Belgium (Aalst, Binche), the Netherlands, Germany, Brazil, Venice.

Generic carnival, deliberately not the Gilles of Binche (UNESCO heritage, with strict rules on who may wear the costume).

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little carnival girl in a harlequin costume mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Curly brown hair in two puffs. A harlequin costume of big diamonds in yellow, sky blue, orange and red, a ruffled white collar, a small jester hat with three bells, and a simple sky-blue eye mask pushed up on her forehead so her eyes are fully visible. Little paper confetti dots in yellow, blue and orange float around her. Pose: jumping with joy, one arm flung up tossing a handful of confetti, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY yellow, sky blue, orange, red, white and brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little carnival girl in a harlequin costume; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She jumps and tosses a handful of confetti up high; the confetti rains down around her and fades away before it reaches the bottom of the frame; she shakes her head so the bells on her jester hat jingle, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including her hat and the confetti at its highest point stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### about Mon 8 Feb to Tue 9 / Wed 10 Mar: Ramadan lantern (`fanous`, neither)

**Ramadan (dates follow the moon sighting; check a week before).** Muslim families everywhere.

A lantern (fanous), not a person: no figures praying and no Arabic writing, which image models garble and which can be sacred text. Ramadan is a good brushing moment to name in the store copy: after iftar and before suhoor. The crescent is a shape on the lantern, not a religious symbol worn by a person.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little Ramadan lantern (fanous) mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. The body is a round-bellied brass lantern with panels of warm amber and sky-blue glass, a little dome roof with a small brass crescent moon on top, and a soft warm candle glow inside its belly. Tiny brass arms and short legs. Its face is on the front glass panel. Pose: standing, waving hello with one hand and holding a tiny golden star up in the other, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY brass gold, amber, warm orange, sky blue, deep navy blue and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little brass lantern character with a warm glow inside; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It waves hello, its warm glow pulses brighter twice like a happy heartbeat, it holds the tiny golden star up so it twinkles, and it gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the crescent moon on its roof and the raised star stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

## March

### about Tue 9 / Wed 10 Mar: Eid kid (`eid`, boy)

**Eid al-Fitr, end of Ramadan.** Muslim families everywhere.

Festive clothes and sweets, nothing devotional. Eid al-Adha (about 16 May) can reuse him or the lantern; a sheep is a poor fit because of the sacrifice.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little boy dressed up for Eid mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little boy (a boyish face). No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Short dark hair. A long festive white tunic (kurta/thobe style) with gold embroidery at the collar and cuffs, a small round white embroidered cap, sandals. He carries a small gold-wrapped box of sweets with a sky-blue ribbon. Pose: standing, offering the box of sweets toward the viewer with both hands and a big grin, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY white, gold, sky blue, navy blue, warm brown and orange. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little boy in a festive white tunic; keep his design, colors and style identical, and do not add any pink. He stays clearly the same little boy the whole time. Fixed camera, no camera movement, no zoom. He opens the small gold box, takes out one sweet and pops it in his mouth, his cheeks puff up happily, then he holds the box out toward the camera to share and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the box held out stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Wed 17 Mar: Irish dancer (`irishdancer`, girl)

**St Patrick's Day.** Ireland and the Irish everywhere.

Green, so made on magenta (see the top). Not a leprechaun: that's a cliché many Irish people dislike.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little Irish dancer girl mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Bouncy ginger curls with a small gold headband. An emerald-green Irish dance dress with gold Celtic-knot embroidery and a short flared skirt, white ankle socks and black lace-up dance shoes, a small green shamrock brooch on the dress. Pose: mid-dance: up on her toes with one leg kicked forward, arms straight down by her sides as Irish dancers hold them, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY emerald green, gold, white, black and ginger orange. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-magenta #FF00FF background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is magenta or pink, and no magenta reflections or magenta rim light on the character. Green on the character is fine. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little Irish dancer girl; keep her design, colors and style identical, and do not add any pink, magenta or purple: nothing on the character turns magenta. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. With her arms held still by her sides, she does a quick, bouncy step dance: two kicks, a little hop and a toe tap, her curls bouncing; then she lands neatly and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including her feet at the top of each kick and hop stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-magenta #FF00FF the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no magenta reflections, no magenta rim light, no motion blur, crisp edges. No sound needed.
```

### Sat 20 / Sun 21 Mar: Nowruz goldfish (`goldfish`, neither)

**Nowruz, Persian New Year (spring equinox).** Iranian, Afghan, Kurdish, Central Asian, Azerbaijani families.

The goldfish of the haft-sin table. No sprouts (sabzeh): they're green.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little goldfish celebrating Nowruz mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round, shiny orange-gold goldfish with big flowing fins and a fan tail, tiny fins used like little hands. It floats inside a perfectly round clear glass bubble of water, like a fishbowl it carries around, with a few small air bubbles. Pose: floating upright in its bubble, waving with one fin and doing a happy tail flick, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, gold, white, sky blue and clear glass. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little goldfish in a round water bubble; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It swims a happy loop-the-loop inside its bubble, blows three little bubbles that float up and pop, waves a fin and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the whole round bubble stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Mon 22 / Tue 23 Mar (sources differ by a day): Holi kid (`holi`, girl)

**Holi, festival of colours.** Hindu families, India, Nepal and the diaspora.

Made on magenta so the green powder can stay. Pink stays out (the house rule, and it would key out against magenta).

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl celebrating Holi mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Black hair in a long plait. A plain white kurta and trousers playfully splashed with patches of bright yellow, orange, green and sky-blue colour powder, little puffs of the same coloured powder floating around her. Pose: laughing, throwing a handful of yellow and green powder up into the air with one hand, holding a small brass water squirter in the other, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY white, yellow, orange, green, sky blue, brass gold and black. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-magenta #FF00FF background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is magenta or pink, and no magenta reflections or magenta rim light on the character. Green on the character is fine. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little girl splashed with coloured powder; keep her design, colors and style identical, and do not add any pink, magenta or purple: nothing on the character turns magenta. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She throws the handful of yellow and green powder up into the air; it bursts into a soft cloud that drifts and fades away; she giggles, gives a little squirt of clear water from the squirter, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the powder cloud at its highest point stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-magenta #FF00FF the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no magenta reflections, no magenta rim light, no motion blur, crisp edges. No sound needed.
```

### Sun 28 Mar: Easter bell (`easterbell`, neither)

**Easter (Orthodox Easter Sun 2 May).** Christian families; in Belgium and France the bells bring the eggs.

Belgian: the church bells fly to Rome and drop the eggs in the garden on the way back. The Easter bunny is the other choice for Easter.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little flying Easter bell mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. The body is a shiny round golden church bell with a small clapper peeking out underneath like little feet, a pair of fluffy white wings on its back and a sky-blue ribbon bow tied at its top. It carries a small woven basket of chocolate eggs wrapped in shiny gold, sky-blue and orange foil. Pose: flying, wings spread, holding the basket out toward the viewer as if about to drop an egg, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY gold, white, sky blue, orange and chocolate brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little flying golden bell with white wings; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It flaps its wings and flies a small figure-eight, swings from side to side like a ringing bell with a happy ding-dong wobble, drops one egg that it catches again in the basket, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its wings and the basket the whole time stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Sun 28 Mar: Easter bunny (`easterbunny`, neither)

**Easter.** Germany, the Netherlands, the UK, the US, Australia and many more; the bell is the Belgian and French one.

Where the eggs come from in most countries. It must not look like the bunny already in the app (`bunny`: white, sky-blue bandana): caramel fur, a basket of painted eggs on its back, a paintbrush.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little Easter bunny mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Soft warm caramel-brown fur with a cream tummy, muzzle and fluffy cotton tail, long upright ears that are cream inside (NOT pink), a small brown nose. A little sunny-yellow waistcoat with two round buttons. On its back it wears a small woven basket like a backpack, full of painted eggs in yellow, orange, sky blue and red with simple dots and zigzag stripes. It holds one sky-blue painted egg in one paw and a small paintbrush in the other. Pose: standing, holding the painted egg up toward the viewer and the paintbrush in the other paw, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY caramel brown, cream, sunny yellow, orange, sky blue and red. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style caramel Easter bunny with a basket of painted eggs on its back; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It adds a last dot of paint to the egg with its paintbrush, holds the egg up to admire it, does two bouncy hops so the eggs in its basket bob, and gives a big toothy grin with its two big front teeth. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its ears at the top of each hop and the basket on its back stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

## May

### Wed 5 May: Carp streamer (`koinobori`, neither)

**Kodomo no Hi, Children's Day.** Japan.

Japan's day for children: carp streamers fly for every child in the house.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little carp streamer (koinobori) fish mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A soft fabric carp shaped like a windsock, with big round eyes, a round open mouth that is also its smile, scale patterns in red, blue and gold, and a flowing tail. Tiny fabric fins used like little hands. Pose: swimming upright in the air as if in the wind, tail swishing, waving one fin, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY red, royal blue, sky blue, gold, black and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little fabric carp streamer fish; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It ripples and swishes in an invisible breeze from head to tail like a windsock, does one happy twirl in the air, waves a fin and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its whole flowing tail stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

## September

### Wed 15 Sep: Mooncake (`mooncake`, neither)

**Mid-Autumn Festival.** Chinese, Vietnamese (Tết Trung Thu, a children's festival), Korean (Chuseok, 14-16 Sep) families.

Not the moon rabbit: a bunny is already in the app.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little mooncake mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. The body is a round golden-brown baked mooncake with a pretty embossed flower-and-swirl pattern on its face-side rim (NO characters or writing), a soft yellow egg-yolk centre showing where a small bite is missing at the top. Tiny arms and legs. It carries a small round red paper lantern on a stick. Pose: standing, holding the lantern up high, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY golden brown, yellow, red, orange and cream. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little mooncake character holding a lantern; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It swings the lantern gently so it glows, looks up at it with wonder, then holds it up high, does a little happy hop and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the lantern held up high stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

## October

### Fri 29 Oct: Diwali kid (`diwali`, girl)

**Diwali, festival of lights.** Hindu, Sikh and Jain families.

Lights and sweets, no deities. Lehengas are often pink: say no.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl celebrating Diwali mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Black hair in a neat bun with a small gold hair ornament (allowed: it's part of the outfit). A festive orange-and-gold lehenga (long skirt and short top) with a sky-blue sash and gold embroidery. She carries a small clay oil lamp (diya) in her cupped hands with a warm glowing flame. Pose: standing, holding the glowing diya forward toward the viewer with both hands, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, gold, saffron, sky blue, terracotta and black. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little girl in an orange-and-gold festive outfit holding a small clay oil light; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She holds the little light forward; its flame flickers and grows brighter, a few tiny golden sparkles rise from it and fade away; she does a little twirl that swirls her skirt and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the sparkles at their highest point stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Sun 31 Oct: Pumpkin (`pumpkin`, neither)

**Halloween.** Belgium, the Netherlands, the US, UK, Ireland (its birthplace).

Friendly, not spooky. A ghost is already in the app. Made on magenta for the green stem.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little friendly jack-o'-lantern pumpkin mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round, shiny orange pumpkin body with a curly green stem and one small green leaf on top, a carved friendly smiling face with a warm candle glow inside, tiny arms and legs. It holds a small round candy bucket. Pose: standing, holding the candy bucket up toward the viewer as if saying trick or treat, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, warm yellow, green, brown and black. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-magenta #FF00FF background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is magenta or pink, and no magenta reflections or magenta rim light on the character. Green on the character is fine. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little friendly jack-o'-lantern pumpkin; keep its design, colors and style identical, and do not add any pink, magenta or purple: nothing on the character turns magenta. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It holds the candy bucket up, shakes it so the sweets rattle, its carved smile glows brighter, it does a little hop and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its stem and leaf at the top of the hop stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-magenta #FF00FF the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no magenta reflections, no magenta rim light, no motion blur, crisp edges. No sound needed.
```

## November

### Thu 11 Nov: St Martin's lantern kid (`lantern`, girl)

**Sint-Maarten, St Martin's lantern walk.** Flanders (west), the Netherlands, Germany.

Children walk the streets with paper lanterns and sing for sweets.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl on a St Martin's lantern walk mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Wavy blond hair under a knitted sky-blue beanie, a cosy orange coat with big buttons, a sky-blue scarf, brown boots. She holds a round glowing paper lantern shaped like a smiling orange sun on a short wooden stick. Pose: walking along cheerfully, holding the lantern up, mouth open as if singing, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, warm yellow, sky blue, brown and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little girl with a glowing sun-shaped paper lantern; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She walks on the spot, swinging the lantern gently in time as if singing, the lantern glowing warmly; she lifts it high, gives it a little twirl and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the lantern at its highest point stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Thu 25 Nov: Turkey (`turkey`, neither)

**Thanksgiving.** United States.

Brush Buddy sells in the US; a Thanksgiving buddy lands there.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little turkey mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round, fluffy brown turkey with a big fan of tail feathers in orange, gold, red and brown, a small orange beak and a little red wattle, orange feet. It wears a tiny brown pilgrim-style hat with a gold buckle. Pose: standing, tail fanned out wide, one wing raised in a wave, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY brown, orange, gold, red and cream. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little turkey with a big fan of tail feathers; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It fluffs up and spreads its tail fan wide with a proud wiggle, waddles a little side step to each side, waves a wing and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the whole spread tail fan stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

## December

### Sun 5 / Mon 6 Dec: Sinterklaas (`sinterklaas`, man)

**Sinterklaas.** Belgium and the Netherlands.

Sinterklaas alone: no Piet. A chibi saint, kindly, not a realistic bishop.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute, kindly Sinterklaas (Saint Nicholas) mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a cheerful grandfatherly man, drawn chibi like the other buddies (not a realistic adult). No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A long fluffy white beard, warm smiling face, a tall red mitre with a gold cross-shaped trim and gold edging, a long red cape with gold trim over a white robe, white gloves, a gold ring, and a tall golden crozier staff with a curl at the top. He carries a small sack of gingerbread and a chocolate letter-shaped treat with no actual letter on it. Pose: standing, holding the staff in one hand and offering a piece of gingerbread toward the viewer with the other, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY red, gold, white, cream and warm brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style kindly old man in a red mitre and cape with a white beard; keep his design, colors and style identical, and do not add any pink. He stays clearly the same kindly grandfatherly man, chibi like the other buddies, the whole time. Fixed camera, no camera movement, no zoom. He taps his tall staff on the floor once, strokes his long white beard with a twinkle in his eye, holds the gingerbread out toward the camera and gives a big warm toothy smile. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the top of his mitre and staff stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Fri 24 Dec (sundown) to Sat 1 Jan: Dreidel (`dreidel`, neither)

**Hanukkah.** Jewish families.

The spinning top of the holiday. NO Hebrew letters on its sides: models garble them. Plain shapes instead.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little dreidel (spinning top) mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. The body is a shiny blue-and-silver four-sided spinning top with a little handle on top like a tuft of hair and a pointed tip it balances on. Its sides have simple silver star-and-swirl shapes (NO letters). Tiny arms. A few small gold coins float around it. Pose: balancing on its tip mid-spin, arms out wide with joy, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY royal blue, sky blue, silver, white and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little spinning-top character; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It spins round on its tip twice, wobbles playfully, catches its balance with its arms out wide, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its handle and tip the whole time stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Sat 25 Dec: Santa (`santa`, man)

**Christmas.** Christian families and almost everyone in Europe and the US.

A generic Santa. No green on him: no holly.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute, jolly Santa Claus mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a cheerful grandfatherly man, drawn chibi like the other buddies (not a realistic adult). No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round belly, a long fluffy white beard, a red suit and hat with white fur trim and a white pompom, a wide black belt with a gold buckle, black boots, white gloves. He carries a big brown sack of wrapped presents in red, gold and sky-blue paper over one shoulder. Pose: standing, waving hello with his free hand and a big laugh, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY red, white, black, gold, sky blue and brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style jolly round man in a red suit with a white beard; keep his design, colors and style identical, and do not add any pink. He stays clearly the same kindly grandfatherly man, chibi like the other buddies, the whole time. Fixed camera, no camera movement, no zoom. He waves, laughs a big belly laugh so his belly jiggles, swings the sack off his shoulder, pulls out one small wrapped present and holds it toward the camera, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including his hat's pompom and the sack stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Sat 25 Dec: Reindeer (`reindeer`, neither)

**Christmas.** as above.

Not Rudolph: he is a 1939 character (Robert L. May), not just a song, and his name and look are licensed out by Character Arts. A generic reindeer with a plain dark nose, called Reindeer.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little reindeer mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Soft warm-brown fur with a cream belly and muzzle, a plain dark-brown nose (NOT red, NOT glowing), small rounded antlers, a red knitted scarf, and a red collar with one small gold jingle bell. Pose: prancing on its hind legs, front hooves raised happily, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY warm brown, cream, dark brown, red and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little reindeer with a red scarf; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It prances on the spot, kicking its front hooves happily, shakes its head so the little bell jingles and its scarf flaps, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its antlers and raised hooves stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### Fri 31 Dec: Firework (`firework`, neither)

**New Year's Eve.** everyone.

A rocket that's already popped into a happy burst; no fuse, no fire, nothing a child could copy.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little firework mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. The body is a round, shiny sky-blue rocket shape with gold stripes, and around its head a big burst of sparkles in gold, orange, sky blue and white like a starry crown. Tiny arms and legs. Pose: jumping up with both arms in the air as the sparkle burst crowns its head, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY sky blue, gold, orange, white and navy blue. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little firework rocket character; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It crouches, jumps up and the sparkle burst around its head blooms bigger and twinkles, a few sparkles drift away and fade; it lands softly and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the sparkle burst at its biggest stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

## Also coming

Added later, same rules; dates and windows are in `seasons.js` too.

| Date | Celebration | Buddy | Gender |
|---|---|---|---|
| Wed 26 Jan 2028 (ship by 29 Dec 2027) | Lunar New Year 2028 | Earth Monkey kid (`earthmonkey`) | neither |
| Wed 6 Jan 2027 (ship by 23 Dec) or 2028 | Three Kings: Driekoningen, Reyes, Epiphany | Three Kings kid (`threekings`) | boy |
| Wed 21 Apr (sundown) to Thu 29 Apr | Passover | Passover frog (`frog`) (magenta) | neither |
| Fri 1 Oct (sundown) to Sun 3 Oct | Rosh Hashanah, Jewish New Year | Honey bee (`bee`) | neither |
| Mon 1 to Tue 2 Nov | Día de los Muertos | Día de los Muertos kid (`muertos`) | girl |
| Sun 5 / Mon 6 Dec | Sinterklaas | Piet (`piet`) | girl |

### January 2028, Wed 26 Jan 2028 (ship by 29 Dec 2027): Earth Monkey kid (`earthmonkey`, neither)

**Lunar New Year 2028 (Year of the Monkey; Lantern Festival 9 Feb).** Chinese, Vietnamese (Tết), Korean (Seollal) families and many others.

The goat's successor: 2028 is the Year of the (Earth) Monkey. It shows only around Lunar New Year 2028, like the goat in 2027. It must not look like the gymnast monkey already in the app (`monkey`): festive red and gold, a peach, no leotard.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little baby monkey celebrating Lunar New Year mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Soft warm golden-brown fur with a light cream face, ears and tummy, a long curly tail. A bright red quilted festive jacket with gold frog-button fastenings and a small gold cloud pattern at the hem, and a little round red-and-gold cap. It holds a big round peach (orange-gold with a green leaf). NO zodiac symbols or characters on it. Pose: sitting up with its tail curled into a spiral, offering the peach toward the viewer with both hands, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY golden brown, cream, red, gold, orange and a little leaf green. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style baby monkey in a red festive jacket; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It hops from foot to foot, tosses the peach up and catches it with its curly tail, swings it back into its hands, holds it out toward the camera and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its tail and the peach at the top of the toss stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### January, Wed 6 Jan 2027 (ship by 23 Dec) or 2028: Three Kings kid (`threekings`, boy)

**Three Kings: Driekoningen, Reyes, Epiphany.** Belgium, the Netherlands, Spain, Latin America.

In Flanders children go door to door singing in paper crowns with a star on a stick; in Spain the Kings bring the presents. One kid, not the three kings: no king of a particular skin colour to get wrong.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little boy dressed up as one of the Three Kings for Driekoningen mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little boy (a boyish face). No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Short brown hair under a big golden paper crown with points and coloured paper jewels, a royal-blue cape with gold trim over a red tunic, brown boots. He holds a big golden paper star on a stick, with a few gold streamers. Pose: standing, holding the star up high on its stick, mouth open as if singing, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY gold, royal blue, red, white and brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little boy in a golden paper crown holding a paper star on a stick; keep his design, colors and style identical, and do not add any pink. He stays clearly the same little boy the whole time. Fixed camera, no camera movement, no zoom. He turns the star round on its stick so it twinkles, sings a few happy notes with his mouth open, adjusts his crown that slips a little, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the star at the top of its stick stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### April, Wed 21 Apr (sundown) to Thu 29 Apr: Passover frog (`frog`, neither)

**Passover (Pesach).** Jewish families. Not New Year: that's Rosh Hashanah, below.

The frogs from the Passover story are the children's favourite ("frogs here, frogs there"). A frog is green, so it's made on magenta.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little frog for Passover mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round, shiny bright-green frog with a pale yellow belly, big round eyes on top of its head, long springy legs. It holds a square piece of matzah (a flat, pale-golden cracker with neat rows of little dots and browned stripes). Pose: mid-hop, legs springing, holding the matzah up in both hands like a prize, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY bright green, pale yellow, golden beige, brown and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-magenta #FF00FF background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is magenta or pink, and no magenta reflections or magenta rim light on the character. Green on the character is fine. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little green frog holding a flat cracker; keep its design, colors and style identical, and do not add any pink, magenta or purple: nothing on the character turns magenta. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It does two springy hops on the spot, holding the cracker up like a prize, takes a crunchy bite out of one corner, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its legs at the top of each hop stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-magenta #FF00FF the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no magenta reflections, no magenta rim light, no motion blur, crisp edges. No sound needed.
```

### October, Fri 1 Oct (sundown) to Sun 3 Oct: Honey bee (`bee`, neither)

**Rosh Hashanah, Jewish New Year.** Jewish families.

Apples dipped in honey for a sweet year. Hebcal gives 1-3 October 2027.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little honey bee for Rosh Hashanah mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round fuzzy bee with soft yellow and dark-brown stripes, small shiny see-through wings, two little antennae with round tips. It carries a round red apple (NO leaf) with one slice cut out and a little drip of golden honey from a small wooden honey dipper. Pose: hovering, holding the apple up toward the viewer with the honey dipper in its other hand, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY honey yellow, dark brown, red, gold and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little honey bee holding an apple and a honey dipper; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It buzzes in a small happy circle, its wings a soft shimmer, dips the honey dipper and drizzles a golden drop of honey onto the apple slice, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its wings and antennae the whole time stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### November, Mon 1 to Tue 2 Nov: Día de los Muertos kid (`muertos`, girl)

**Día de los Muertos.** Mexico and Mexican families everywhere.

A day of remembering family with flowers, music and sweets, not Halloween. Cute and warm: marigolds and a soft face paint, no skulls or skeletons.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl celebrating Día de los Muertos mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Long black hair in two braids, a crown of bright orange marigold flowers. Soft, cute face paint (not scary): white around her eyes with little orange flowers and sky-blue swirls on her cheeks and forehead, her smile and teeth unpainted. A white embroidered blouse with orange and blue flowers and a wide flowing skirt in orange, yellow and sky blue. She holds a small bouquet of marigolds. Pose: twirling so her skirt swirls out, holding the marigolds up, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY marigold orange, yellow, white, sky blue, black and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little girl with a marigold flower crown and cute face paint; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She twirls round once so her skirt swirls out wide, lifts the marigolds up, sways happily side to side and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including her swirling skirt and the raised flowers stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### December, Sun 5 / Mon 6 Dec: Piet (`piet`, girl)

**Sinterklaas.** Belgium and the Netherlands.

A sooty Piet (roetveegpiet): her own natural face with a few smudges from the chimney. Nothing of the old caricature.

Still:

```
Generate an image. Use the two attached characters (a tooth fairy and a boy superhero) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little Piet, the helper of Sinterklaas, after climbing down a chimney mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Light-brown hair in a ponytail. Her own natural light skin with just two or three small grey soot smudges, one on a cheek and one on the tip of her nose, like she just came down a chimney. NO black or dark face paint, NO red painted lips, NO earrings, NO curly black wig. A colourful velvet page costume: puffed sleeves and short puffed breeches in royal blue and gold, a white ruffled collar, a matching beret with a big orange feather, tights and little black shoes. She carries a small jute sack of round gingerbread cookies. Pose: standing, tossing a few cookies from the sack toward the viewer with a big grin, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY royal blue, gold, orange, white, black and warm brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Video:

```
Animate this exact cute 3D Pixar-style little girl in a blue-and-gold page costume with a feathered beret and a few soot smudges; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She dips into the sack and tosses a few round gingerbread cookies up toward the camera, catches one and pops it in her mouth, her feather bobbing, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the feather on her beret and the tossed cookies stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

