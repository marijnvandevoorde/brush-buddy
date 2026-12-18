# Seasonal buddies: a 2027 calendar

One buddy (sometimes two to choose from) per celebration, in date order, with
the Gemini still prompt for each. Same pipeline as every buddy: still in
Gemini, video in Flow (the still as first
AND last frame), then "Making a new buddy" in `video_prompt.md`. A video
prompt shows under a buddy once its still is done (`STILL_ONLY` in
`gen_seasonal_buddies.py`); a buddy with both still and video goes to `DONE`
and leaves this list.

**Style references:** start each Gemini chat by uploading the four on the
Desktop, `ref-explorer-girl.jpg`, `ref-firefighter-boy.jpg`, `ref-fox.jpg`
and `ref-star.jpg` (copies of `art/stills/explorer`, `firefighter`, `fox` and
`star`), with "These are style references for the images I'll ask for." Every
prompt then refers to them by name, so they are not attached again. A girl, a
boy, a gender-neutral animal and an object with a face: so the style doesn't
lean girly, as it did with the fairy alone.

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

## Redo these two stills first

Then replace `art/stills/<key>.jpg` and make the video from the new still (its prompt is in the list below).

### Sinterklaas (`sinterklaas`): the first one had a big gold cross on his mitre

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute, kindly Sinterklaas (Saint Nicholas) mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a cheerful grandfatherly man, drawn chibi like the other buddies (not a realistic adult). No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A long fluffy white beard, warm smiling face, a tall red mitre with gold edging and one plain round gold jewel on the front (NO cross, no religious symbols anywhere), a long red cape with gold trim over a white robe, white gloves, a gold ring, and a tall golden staff with a curl at the top (plain, no cross). He carries a small sack of gingerbread and a chocolate letter-shaped treat with no actual letter on it. Pose: standing, holding the staff in one hand and offering a piece of gingerbread toward the viewer with the other, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY red, gold, white, cream and warm brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

### Carp streamer (`koinobori`): the first one came out coral and salmon, too close to pink

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little carp streamer (koinobori) fish mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A soft fabric carp shaped like a windsock, with big round eyes, a round open mouth that is also its smile, a clear bright red head and back (a true fire-engine red, NOT coral, salmon or pink), scale patterns in red, royal blue and gold, a cream-white belly, and a flowing tail with gold and royal-blue fins. Tiny gold fabric fins used like little hands. No coral, salmon, peach or pink anywhere, also not on the fins or the face. Pose: swimming upright in the air as if in the wind, tail swishing, waving one fin, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY true red, royal blue, sky blue, gold, black and cream white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

## Still done: make the video, most urgent first

Ordered by the next time the celebration comes round. The still is `art/stills/<key>.jpg`; in Flow, image-to-video with that still as first AND last frame, then "Making a new buddy" in `video_prompt.md` (and `scripts/loop-hero-clip.sh` if it ends in another pose).

### 1. Carnival kid (`carnival`, girl): Sun 7 to Tue 9 Feb 2027 (window from 24 Jan)

**Carnival.** Still: `art/stills/carnival.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little carnival girl in a harlequin costume; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She jumps and tosses a handful of confetti up high; the confetti rains down around her and fades away before it reaches the bottom of the frame; she shakes her head so the bells on her jester hat jingle, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including her hat and the confetti at its highest point stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 2. Holi kid (`holi`, girl): Mon 22 / Tue 23 Mar 2027 (window from 8 Mar)

**Holi, festival of colours.** Still: `art/stills/holi.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little girl splashed with coloured powder; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She tosses the handful of yellow and orange powder up into the air; it pops into a few small, dense, opaque puffs and specks that fall and vanish quickly, with no see-through haze lingering in the air; she giggles, gives a little squirt of clear water from the squirter, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the powder cloud at its highest point stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 3. Passover frog (`frog`, neither): Wed 21 Apr 2027 (window from 7 Apr)

**Passover.** Still: `art/stills/frog.jpg` (magenta).

Video:

```
Animate this exact cute 3D Pixar-style little green frog holding a flat cracker; keep its design, colors and style identical, and do not add any pink, magenta or purple: nothing on the character turns magenta. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It does two springy hops on the spot, holding the cracker up like a prize, takes a crunchy bite out of one corner, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its legs at the top of each hop stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-magenta #FF00FF the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no magenta reflections, no magenta rim light, no motion blur, crisp edges. No sound needed.
```

### 4. Carp streamer (`koinobori`, neither): Wed 5 May 2027 (window from 21 Apr)

**Kodomo no Hi, Children's Day.** Still: `art/stills/koinobori.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little fabric carp streamer fish; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It ripples and swishes in an invisible breeze from head to tail like a windsock, does one happy twirl in the air, waves a fin and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its whole flowing tail stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 5. Mooncake (`mooncake`, neither): Wed 15 Sep 2027 (window from 1 Sep)

**Mid-Autumn Festival.** Still: `art/stills/mooncake.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little mooncake character holding a lantern; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It swings the lantern gently on its stick so it glows, looks up at it with wonder, does a little happy hop and gives a big toothy grin. The lantern stays on the same side and never moves further out. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the lantern on its stick stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 6. Honey bee (`bee`, neither): Fri 1 Oct 2027 (window from 17 Sep)

**Rosh Hashanah, Jewish New Year.** Still: `art/stills/bee.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little honey bee holding an apple and a honey dipper; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It buzzes in a small happy circle, its wings a soft shimmer, dips the honey dipper and drizzles a golden drop of honey onto the apple slice, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its wings and antennae the whole time stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 7. Diwali kid (`diwali`, girl): Fri 29 Oct 2027 (window from 15 Oct)

**Diwali, festival of lights.** Still: `art/stills/diwali.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little girl in an orange-and-gold festive outfit holding a small clay oil light; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She holds the little light forward; its flame flickers and grows brighter, a few tiny golden sparkles rise from it and fade away; she does a little twirl that swirls her skirt and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the sparkles at their highest point stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 8. Pumpkin (`pumpkin`, neither): Sun 31 Oct 2027 (window from 15 Oct)

**Halloween.** Still: `art/stills/pumpkin.jpg` (magenta).

Video:

```
Animate this exact cute 3D Pixar-style little friendly jack-o'-lantern pumpkin; keep its design, colors and style identical, and do not add any pink, magenta or purple: nothing on the character turns magenta. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It holds the candy bucket up, shakes it so the sweets rattle, its carved smile glows brighter, it does a little hop and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its stem and leaf at the top of the hop stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-magenta #FF00FF the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no magenta reflections, no magenta rim light, no motion blur, crisp edges. No sound needed.
```

### 9. Día de los Muertos kid (`muertos`, girl): Mon 1 Nov 2027 (window from 18 Oct)

**Día de los Muertos.** Still: `art/stills/muertos.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little girl with a marigold flower crown and cute face paint; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She sways happily from side to side so her skirt swings gently (it never flares out wider than at the start), lifts the marigolds up to smell them, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including her skirt and the raised flowers stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 10. St Martin's lantern kid (`lantern`, girl): Thu 11 Nov 2027 (window from 28 Oct)

**Sint-Maarten, St Martin's lantern walk.** Still: `art/stills/lantern.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little girl with a glowing sun-shaped paper lantern; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She walks on the spot, swinging the lantern gently in time as if singing, the lantern glowing warmly; she lifts it high, gives it a little twirl and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the lantern at its highest point stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 11. Turkey (`turkey`, neither): Thu 25 Nov 2027 (window from 8 Nov)

**Thanksgiving.** Still: `art/stills/turkey.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little turkey with a big fan of tail feathers; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. Its tail fan is already fully spread and stays exactly that size: it gives it a proud little shake, bobs its head, waves a wing and gives a big toothy grin. It stays on the spot, no steps to the sides. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the whole tail fan, which never gets wider stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 12. Sinterklaas (`sinterklaas`, man): Sun 5 Dec 2027 (window from 8 Nov)

**Sinterklaas.** Still: `art/stills/sinterklaas.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style kindly old man in a red mitre and cape with a white beard; keep his design, colors and style identical, and do not add any pink. He stays clearly the same kindly grandfatherly man, chibi like the other buddies, the whole time. Fixed camera, no camera movement, no zoom. He taps his tall staff on the floor once, strokes his long white beard with a twinkle in his eye, holds the gingerbread out toward the camera and gives a big warm toothy smile. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the top of his mitre and staff stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 13. Piet (`piet`, girl): Sun 5 Dec 2027 (window from 8 Nov)

**Sinterklaas.** Still: `art/stills/piet.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little girl in a blue-and-gold page costume with a feathered beret and a few soot smudges; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She dips into the sack and tosses one round gingerbread cookie straight up above her head, catches it and pops it in her mouth, her feather bobbing, and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the feather on her beret and the cookie at the top of its toss stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

### 14. Earth Monkey kid (`earthmonkey`, neither): Wed 26 Jan 2028 (window from 12 Jan)

**Lunar New Year 2028.** Still: `art/stills/earthmonkey.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style baby monkey in a red festive jacket; keep its design, colors and style identical, and do not add any pink. It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl. Fixed camera, no camera movement, no zoom. It hops from foot to foot, tosses the peach up and catches it with its curly tail, swings it back into its hands, holds it out toward the camera and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including its tail and the peach at the top of the toss stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

**In the app** (still and video in `art/`, prompts kept in `gen_seasonal_buddies.py`): Santa (`santa`), Reindeer (`reindeer`), Firework (`firework`), Three Kings kid (`threekings`), Fire Goat kid (`goat`), Lion dance kid (`liondancer`), Ramadan lantern (`fanous`), Eid kid (`eid`), Irish dancer (`irishdancer`), Nowruz goldfish (`goldfish`), Easter bell (`easterbell`), Easter bunny (`easterbunny`), Dreidel (`dreidel`).

## Not in the app yet: the calendar

| Date 2027 | Celebration | Buddy | Gender | Ship by |
|---|---|---|---|---|
| Sun 7 to Tue 9 Feb | Carnival | Carnival kid (`carnival`) | girl | 2 Feb (1.4) |
| Mon 22 / Tue 23 Mar (sources differ by a day) | Holi, festival of colours | Holi kid (`holi`) | girl | 8 Mar |
| Wed 5 May | Kodomo no Hi, Children's Day | Carp streamer (`koinobori`) | neither | 21 Apr |
| Wed 15 Sep | Mid-Autumn Festival | Mooncake (`mooncake`) | neither | 1 Sep |
| Fri 29 Oct | Diwali, festival of lights | Diwali kid (`diwali`) | girl | 15 Oct |
| Sun 31 Oct | Halloween | Pumpkin (`pumpkin`) (magenta) | neither | 15 Oct |
| Thu 11 Nov | Sint-Maarten, St Martin's lantern walk | St Martin's lantern kid (`lantern`) | girl | 28 Oct |
| Thu 25 Nov | Thanksgiving | Turkey (`turkey`) | neither | 11 Nov |
| Sun 5 / Mon 6 Dec | Sinterklaas | Sinterklaas (`sinterklaas`) | man | 22 Nov |

Five more (the 2028 Monkey, Passover, Rosh Hashanah, Día de los Muertos,
Piet) are at the back, under "Also coming".

Left out, and why:
- **Dragon Boat Festival** (9 Jun) and **Vesak** (about 20 May): a dragon is already in the app; Vesak's lanterns repeat the fanous.
- **Eid al-Adha** (about 16-17 May): the Eid kid or the lantern again, not a sheep.

## February

### Sun 7 to Tue 9 Feb: Carnival kid (`carnival`, girl)

**Carnival (Mardi Gras 9 Feb).** Belgium (Aalst, Binche), the Netherlands, Germany, Brazil, Venice.

Generic carnival, deliberately not the Gilles of Binche (UNESCO heritage, with strict rules on who may wear the costume).

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little carnival girl in a harlequin costume mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Curly brown hair in two puffs. A harlequin costume of big diamonds in yellow, sky blue, orange and red, a ruffled white collar, a small jester hat with three bells, and a simple sky-blue eye mask pushed up on her forehead so her eyes are fully visible. Little paper confetti dots in yellow, blue and orange float around her. Pose: jumping with joy, one arm flung up tossing a handful of confetti, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY yellow, sky blue, orange, red, white and brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/carnival.jpg`; its video prompt is at the top.

## March

### Mon 22 / Tue 23 Mar (sources differ by a day): Holi kid (`holi`, girl)

**Holi, festival of colours.** Hindu families, India, Nepal and the diaspora.

Redo (Dec 2026): the first one was on magenta, and its see-through powder cloud mixed with the background into a pink haze no key removes. Now on green, with no green powder, and the thrown powder in yellow and orange only (the keyer cleans green out of warm colours, not out of blue).

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl celebrating Holi mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Black hair in a long plait. A plain white kurta and trousers playfully splashed with patches of bright yellow, orange, red and sky-blue colour powder. Her hand is dusted yellow. NO green powder anywhere. Pose: laughing, tossing a small handful of yellow and orange powder up into the air with one hand, the powder as a few small, dense, opaque puffs and specks (no big see-through cloud), holding a small brass water squirter in the other, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY white, yellow, orange, red, sky blue, brass gold and black. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/holi.jpg`; its video prompt is at the top.

## May

### Wed 5 May: Carp streamer (`koinobori`, neither)

**Kodomo no Hi, Children's Day.** Japan.

Japan's day for children: carp streamers fly for every child in the house.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little carp streamer (koinobori) fish mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A soft fabric carp shaped like a windsock, with big round eyes, a round open mouth that is also its smile, a clear bright red head and back (a true fire-engine red, NOT coral, salmon or pink), scale patterns in red, royal blue and gold, a cream-white belly, and a flowing tail with gold and royal-blue fins. Tiny gold fabric fins used like little hands. No coral, salmon, peach or pink anywhere, also not on the fins or the face. Pose: swimming upright in the air as if in the wind, tail swishing, waving one fin, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY true red, royal blue, sky blue, gold, black and cream white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/koinobori.jpg`; its video prompt is at the top.

## September

### Wed 15 Sep: Mooncake (`mooncake`, neither)

**Mid-Autumn Festival.** Chinese, Vietnamese (Tết Trung Thu, a children's festival), Korean (Chuseok, 14-16 Sep) families.

Not the moon rabbit: a bunny is already in the app.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little mooncake mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. The body is a round golden-brown baked mooncake with a pretty embossed flower-and-swirl pattern on its face-side rim (NO characters or writing), a soft yellow egg-yolk centre showing where a small bite is missing at the top. Tiny arms and legs. It carries a small round red paper lantern on a stick. Pose: standing, holding the lantern up high, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY golden brown, yellow, red, orange and cream. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/mooncake.jpg`; its video prompt is at the top.

## October

### Fri 29 Oct: Diwali kid (`diwali`, girl)

**Diwali, festival of lights.** Hindu, Sikh and Jain families.

Lights and sweets, no deities. Lehengas are often pink: say no.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl celebrating Diwali mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Black hair in a neat bun with a small gold hair ornament (allowed: it's part of the outfit). A festive orange-and-gold lehenga (long skirt and short top) with a sky-blue sash and gold embroidery. She carries a small clay oil lamp (diya) in her cupped hands with a warm glowing flame. Pose: standing, holding the glowing diya forward toward the viewer with both hands, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, gold, saffron, sky blue, terracotta and black. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/diwali.jpg`; its video prompt is at the top.

### Sun 31 Oct: Pumpkin (`pumpkin`, neither)

**Halloween.** Belgium, the Netherlands, the US, UK, Ireland (its birthplace).

Friendly, not spooky. A ghost is already in the app. Made on magenta for the green stem.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little friendly jack-o'-lantern pumpkin mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round, shiny orange pumpkin body with a curly green stem and one small green leaf on top, a carved friendly smiling face with a warm candle glow inside, tiny arms and legs. It holds a small round candy bucket. Pose: standing, holding the candy bucket up toward the viewer as if saying trick or treat, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, warm yellow, green, brown and black. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-magenta #FF00FF background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is magenta or pink, and no magenta reflections or magenta rim light on the character. Green on the character is fine. Keep the bottom-right corner empty.
```

Still done: `art/stills/pumpkin.jpg`; its video prompt is at the top.

## November

### Thu 11 Nov: St Martin's lantern kid (`lantern`, girl)

**Sint-Maarten, St Martin's lantern walk.** Flanders (west), the Netherlands, Germany.

Children walk the streets with paper lanterns and sing for sweets.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl on a St Martin's lantern walk mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Wavy blond hair under a knitted sky-blue beanie, a cosy orange coat with big buttons, a sky-blue scarf, brown boots. She holds a round glowing paper lantern shaped like a smiling orange sun on a short wooden stick. Pose: walking along cheerfully, holding the lantern up, mouth open as if singing, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, warm yellow, sky blue, brown and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/lantern.jpg`; its video prompt is at the top.

### Thu 25 Nov: Turkey (`turkey`, neither)

**Thanksgiving.** United States.

Brush Buddy sells in the US; a Thanksgiving buddy lands there.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little turkey mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round, fluffy brown turkey with a big fan of tail feathers in orange, gold, red and brown, a small orange beak and a little red wattle, orange feet. It wears a tiny brown pilgrim-style hat with a gold buckle. Pose: standing, tail fanned out wide, one wing raised in a wave, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY brown, orange, gold, red and cream. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/turkey.jpg`; its video prompt is at the top.

## December

### Sun 5 / Mon 6 Dec: Sinterklaas (`sinterklaas`, man)

**Sinterklaas.** Belgium and the Netherlands.

Sinterklaas alone: no Piet. A chibi saint, kindly, not a realistic bishop.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute, kindly Sinterklaas (Saint Nicholas) mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a cheerful grandfatherly man, drawn chibi like the other buddies (not a realistic adult). No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A long fluffy white beard, warm smiling face, a tall red mitre with gold edging and one plain round gold jewel on the front (NO cross, no religious symbols anywhere), a long red cape with gold trim over a white robe, white gloves, a gold ring, and a tall golden staff with a curl at the top (plain, no cross). He carries a small sack of gingerbread and a chocolate letter-shaped treat with no actual letter on it. Pose: standing, holding the staff in one hand and offering a piece of gingerbread toward the viewer with the other, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY red, gold, white, cream and warm brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/sinterklaas.jpg`; its video prompt is at the top.

## Also coming

Added later, same rules; dates and windows are in `seasons.js` too.

| Date | Celebration | Buddy | Gender |
|---|---|---|---|
| Wed 26 Jan 2028 (ship by 29 Dec 2027) | Lunar New Year 2028 | Earth Monkey kid (`earthmonkey`) | neither |
| Wed 21 Apr (sundown) to Thu 29 Apr | Passover | Passover frog (`frog`) (magenta) | neither |
| Fri 1 Oct (sundown) to Sun 3 Oct | Rosh Hashanah, Jewish New Year | Honey bee (`bee`) | neither |
| Mon 1 to Tue 2 Nov | Día de los Muertos | Día de los Muertos kid (`muertos`) | girl |
| Sun 5 / Mon 6 Dec | Sinterklaas | Piet (`piet`) | girl |

### January 2028, Wed 26 Jan 2028 (ship by 29 Dec 2027): Earth Monkey kid (`earthmonkey`, neither)

**Lunar New Year 2028 (Year of the Monkey; Lantern Festival 9 Feb).** Chinese, Vietnamese (Tết), Korean (Seollal) families and many others.

The goat's successor: 2028 is the Year of the (Earth) Monkey. It shows only around Lunar New Year 2028, like the goat in 2027. It must not look like the gymnast monkey already in the app (`monkey`): festive red and gold, a peach, no leotard.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little baby monkey celebrating Lunar New Year mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Soft warm golden-brown fur with a light cream face, ears and tummy, a long curly tail. A bright red quilted festive jacket with gold frog-button fastenings and a small gold cloud pattern at the hem, and a little round red-and-gold cap. It holds a big round peach (orange-gold with a green leaf). NO zodiac symbols or characters on it. Pose: sitting up with its tail curled into a spiral, offering the peach toward the viewer with both hands, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY golden brown, cream, red, gold, orange and a little leaf green. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/earthmonkey.jpg`; its video prompt is at the top.

### April, Wed 21 Apr (sundown) to Thu 29 Apr: Passover frog (`frog`, neither)

**Passover (Pesach).** Jewish families. Not New Year: that's Rosh Hashanah, below.

The frogs from the Passover story are the children's favourite ("frogs here, frogs there"). A frog is green, so it's made on magenta.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little frog for Passover mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round, shiny bright-green frog with a pale yellow belly, big round eyes on top of its head, long springy legs. It holds a square piece of matzah (a flat, pale-golden cracker with neat rows of little dots and browned stripes). Pose: mid-hop, legs springing, holding the matzah up in both hands like a prize, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY bright green, pale yellow, golden beige, brown and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-magenta #FF00FF background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is magenta or pink, and no magenta reflections or magenta rim light on the character. Green on the character is fine. Keep the bottom-right corner empty.
```

Still done: `art/stills/frog.jpg`; its video prompt is at the top.

### October, Fri 1 Oct (sundown) to Sun 3 Oct: Honey bee (`bee`, neither)

**Rosh Hashanah, Jewish New Year.** Jewish families.

Apples dipped in honey for a sweet year. Hebcal gives 1-3 October 2027.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little honey bee for Rosh Hashanah mascot for a children's toothbrushing app (audience 6-9). GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. A round fuzzy bee with soft yellow and dark-brown stripes, small shiny see-through wings, two little antennae with round tips. It carries a round red apple (NO leaf) with one slice cut out and a little drip of golden honey from a small wooden honey dipper. Pose: hovering, holding the apple up toward the viewer with the honey dipper in its other hand, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY honey yellow, dark brown, red, gold and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/bee.jpg`; its video prompt is at the top.

### November, Mon 1 to Tue 2 Nov: Día de los Muertos kid (`muertos`, girl)

**Día de los Muertos.** Mexico and Mexican families everywhere.

A day of remembering family with flowers, music and sweets, not Halloween. Cute and warm: marigolds and a soft face paint, no skulls or skeletons.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl celebrating Día de los Muertos mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Long black hair in two braids, a crown of bright orange marigold flowers. Soft, cute face paint (not scary): white around her eyes with little orange flowers and sky-blue swirls on her cheeks and forehead, her smile and teeth unpainted. A white embroidered blouse with orange and blue flowers and a wide flowing skirt in orange, yellow and sky blue. She holds a small bouquet of marigolds. Pose: twirling so her skirt swirls out, holding the marigolds up, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY marigold orange, yellow, white, sky blue, black and gold. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/muertos.jpg`; its video prompt is at the top.

### December, Sun 5 / Mon 6 Dec: Piet (`piet`, girl)

**Sinterklaas.** Belgium and the Netherlands.

A sooty Piet (roetveegpiet): her own natural face with a few smudges from the chimney. Nothing of the old caricature.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little Piet, the helper of Sinterklaas, after climbing down a chimney mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Light-brown hair in a ponytail. Her own natural light skin with just two or three small grey soot smudges, one on a cheek and one on the tip of her nose, like she just came down a chimney. NO black or dark face paint, NO red painted lips, NO earrings, NO curly black wig. A colourful velvet page costume: puffed sleeves and short puffed breeches in royal blue and gold, a white ruffled collar, a matching beret with a big orange feather, tights and little black shoes. She carries a small jute sack of round gingerbread cookies. Pose: standing, tossing a few cookies from the sack toward the viewer with a big grin, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY royal blue, gold, orange, white, black and warm brown. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/piet.jpg`; its video prompt is at the top.

