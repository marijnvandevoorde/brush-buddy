# Buddy art: prompts

## Todo

All buddies from the list are in. New ones: write a prompt here and follow "Making a new buddy".

- [ ] Picker search: with this many buddies the picker needs one.

## Status

79 buddies are in the app: 53 all year and 26 seasonal ones that show only around their celebration (`seasons.js`; calendar and prompts in `seasonal_buddies.md`).

Balance: 19 girls / 17 boys / 41 neither / 2 men (Santa, Sinterklaas).

- Girls: fairy, unicorn, girl dentist, girl superhero, astronaut, princess, mermaid, skateboarder, police officer, explorer, chef, ballerina, doctor.
- Boys: boy dentist, boy superhero, pirate, ninja, wizard, knight, dragon, soccer player, firefighter, cowboy, builder (redone as a boy, same key), race car driver (`racer`), nurse, zookeeper.
- Neither: puppy, dolphin, panda, dinosaur, robot, kitten, lion cub, penguin, gymnast monkey, planet, capybara, axolotl, ghost, bunny, fox, koala, sloth, owl, bear cub (`bear`), elephant, giraffe, yeti, phoenix, rainbow cloud (`rainbow`), star, genie (the turban wish-maker on a cloud; Flow refuses a genie with a lamp, the lamp still is `art/stills/genie-lamp.png`).

- Seasonal: Santa (man), reindeer, firework, Three Kings (boy), goat, lion dancer (boy), Ramadan lantern (`fanous`), Eid kid (boy), Irish dancer (girl), goldfish, Easter bell, Easter bunny, dreidel, Carnival kid (girl), Holi kid (girl), Passover frog, carp streamer (`koinobori`), mooncake, honey bee, Diwali kid (girl), pumpkin, Día de los Muertos kid (girl), turkey, Sinterklaas (man), Piet (girl), Earth Monkey (2028 only). The St Martin's lantern kid waits for a video redo.

## Making a new buddy

1. Still in Gemini. Start the chat by uploading the four style references once (`art/stills/explorer`, `firefighter`, `fox` and `star`; copies named `ref-explorer-girl`, `ref-firefighter-boy`, `ref-fox`, `ref-star` on the Desktop) and refer to them by name in each prompt, as `seasonal_buddies.md` does (with the fairy alone everything came out girly). Spell out the gender (or that it has none) and the colours: without "no pink" every mascot gets pink accents. Solid #00FF00 background, nothing green on the character. Save it as `art/stills/<name>.jpg`.
2. Video in Flow: image-to-video with that still as first AND last frame (without the last frame the clip ends in another pose and jumps when it loops; if it ends in another pose anyway, cross-fade it after keying: `scripts/loop-hero-clip.sh <name>`). The whole body stays in frame the whole time. Save it as `art/videos/<name>.mp4`.
3. Key and process, from the repo root:
   - `scripts/key-hero-clip.sh art/videos/<name>.mp4 <name> 0 4.0 2.2` (the Flow clips are 4 s and loop back to the first frame, so the whole clip at 2.2x gives the usual 1.8 s; add `all` for a mascot that picks up green reflections) -> `heroes/<name>.webm`
   - `scripts/make-hero-clips.sh heroes/<name>.webm` -> the HEVC copy for WebKit
   - `scripts/hero-thumb.sh <name> [seconds]` -> `heroes/<name>.png` and `art/frames/<name>.png`
   - add a background to `BG` in `scripts/genheroes.py`, then `python3 scripts/genheroes.py <name> icons` (web) and `IOS=1 python3 scripts/genheroes.py <name> <dir>` (1024 iOS icon: strip alpha into `ios/BrushBuddy/Assets.xcassets/AppIcon-<name>.appiconset/icon-1024.png`, and a 180 px copy to `icons/app-<name>-180.png`)
   - `manifests/<name>.webmanifest` (copy another, change the icon names)
   - add the buddy to HEROES in `app.js` (plus its name in all five languages), `sw.js` and `scripts/sync-web-assets.sh`, and bump `CACHE` in `sw.js`.
   - a seasonal buddy also gets its window in `seasons.js` (otherwise it shows all year); the calendar and prompts are in `scripts/seasonal_buddies.md`.
4. A buddy that is green itself goes on magenta #FF00FF instead (still and video), keyed with `KEY=magenta scripts/key-hero-clip.sh ...`. Nothing see-through on magenta (powder clouds, smoke, mist): it mixes with the background into a pink haze that no key removes.
