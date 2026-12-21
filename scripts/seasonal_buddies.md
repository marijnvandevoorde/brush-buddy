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

## Still to do: make the video, most urgent first

Ordered by the next time the celebration comes round. The still is `art/stills/<key>.jpg`; in Flow, image-to-video with that still as first AND last frame, then "Making a new buddy" in `video_prompt.md` (and `scripts/loop-hero-clip.sh` if it ends in another pose).

### 1. St Martin's lantern kid (`lantern`, girl): Thu 11 Nov 2027 (window from 28 Oct). Video redo: the first clip swung the lantern across her body and out of the frame

**Sint-Maarten, St Martin's lantern walk.** Still: `art/stills/lantern.jpg`.

Video:

```
Animate this exact cute 3D Pixar-style little girl with a glowing sun-shaped paper lantern; keep her design, colors and style identical, and do not add any pink. She stays clearly the same little girl the whole time. Fixed camera, no camera movement, no zoom. She walks on the spot as if singing, holding the lantern stick in her right hand; the lantern bobs gently up and down on the same side of her body, glowing warmly, and never swings across her or further out to the side. She lifts it a little higher and gives a big toothy grin. Settles back into exactly the starting pose. Bouncy, smooth, playful character animation for a children's app. The whole body including the lantern the whole time (it stays on her right side, well inside the frame) stays fully inside the frame at all times, never cropped. Background stays solid flat chroma-green #00FF00 the entire time: no scenery, no ground, no shadows on the background, no text. Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no green reflections, no green rim light, no motion blur, crisp edges. No sound needed.
```

**In the app** (still and video in `art/`, prompts kept in `gen_seasonal_buddies.py`): Santa (`santa`), Reindeer (`reindeer`), Firework (`firework`), Three Kings kid (`threekings`), Fire Goat kid (`goat`), Lion dance kid (`liondancer`), Ramadan lantern (`fanous`), Eid kid (`eid`), Irish dancer (`irishdancer`), Nowruz goldfish (`goldfish`), Easter bell (`easterbell`), Easter bunny (`easterbunny`), Dreidel (`dreidel`), Carnival kid (`carnival`), Holi kid (`holi`), Passover frog (`frog`), Carp streamer (`koinobori`), Mooncake (`mooncake`), Honey bee (`bee`), Diwali kid (`diwali`), Pumpkin (`pumpkin`), Día de los Muertos kid (`muertos`), Turkey (`turkey`), Sinterklaas (`sinterklaas`), Piet (`piet`), Earth Monkey kid (`earthmonkey`).

## Not in the app yet: the calendar

| Date 2027 | Celebration | Buddy | Gender | Ship by |
|---|---|---|---|---|
| Thu 11 Nov | Sint-Maarten, St Martin's lantern walk | St Martin's lantern kid (`lantern`) | girl | 28 Oct |

Five more (the 2028 Monkey, Passover, Rosh Hashanah, Día de los Muertos,
Piet) are at the back, under "Also coming".

Left out, and why:
- **Dragon Boat Festival** (9 Jun) and **Vesak** (about 20 May): a dragon is already in the app; Vesak's lanterns repeat the fanous.
- **Eid al-Adha** (about 16-17 May): the Eid kid or the lantern again, not a sheep.

## November

### Thu 11 Nov: St Martin's lantern kid (`lantern`, girl)

**Sint-Maarten, St Martin's lantern walk.** Flanders (west), the Netherlands, Germany.

Children walk the streets with paper lanterns and sing for sweets.

Still:

```
Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, the fox and the star) ONLY as a style reference: match exactly their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or colours. Create a new, completely original character: a cute little girl on a St Martin's lantern walk mascot for a children's toothbrushing app (audience 6-9). GENDER: clearly a little girl. No makeup, no blush. Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. Wavy blond hair under a knitted sky-blue beanie, a cosy orange coat with big buttons, a sky-blue scarf, brown boots. She holds a round glowing paper lantern shaped like a smiling orange sun on a short wooden stick. Pose: walking along cheerfully, holding the lantern up, mouth open as if singing, body three-quarter toward the viewer, looking at the camera. Colour palette for the character: ONLY orange, warm yellow, sky blue, brown and white. Absolutely no pink, magenta, rose, purple or lavender anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character moves in an animation later). Portrait 9:16. Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is green, and no green reflections or green rim light on the character. Keep the bottom-right corner empty.
```

Still done: `art/stills/lantern.jpg`; its video prompt is at the top.

## Also coming

Added later, same rules; dates and windows are in `seasons.js` too.

| Date | Celebration | Buddy | Gender |
|---|---|---|---|

